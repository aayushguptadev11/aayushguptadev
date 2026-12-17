import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Contact reads import.meta.env at module scope, so each case stubs the env and
// re-imports the real component. EmailJS is the only external call we replace.
vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn() } }))

const ENV = {
  VITE_SHEETDB_URL: 'https://sheetdb.test/api/v1/abc123',
  VITE_EMAILJS_SERVICE_ID: 'service_test',
  VITE_EMAILJS_TEMPLATE_ID: 'template_test',
  VITE_EMAILJS_PUBLIC_KEY: 'public_test',
}

const fetchMock = vi.fn()

const loadContact = async (env = ENV) => {
  vi.resetModules()
  for (const [key, value] of Object.entries({
    VITE_SHEETDB_URL: '',
    VITE_EMAILJS_SERVICE_ID: '',
    VITE_EMAILJS_TEMPLATE_ID: '',
    VITE_EMAILJS_PUBLIC_KEY: '',
    ...env,
  })) {
    vi.stubEnv(key, value)
  }
  const { default: Contact } = await import('./Contact')
  return Contact
}

async function fillValidForm(user) {
  await user.type(screen.getByLabelText('First Name'), 'Ayush')
  await user.type(screen.getByLabelText('Last Name'), 'Gupta')
  await user.type(screen.getByLabelText('Email Address'), 'ayush@example.com')
  await user.type(screen.getByLabelText('Your Message'), 'I would like to work with you.')
}

beforeEach(() => {
  // Cooldown lives in sessionStorage, which jsdom shares across tests in a file.
  sessionStorage.clear()
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.resetModules()
  vi.restoreAllMocks()
})

describe('contact form', () => {
  it('shows required-field errors and never calls the network on an empty submit', async () => {
    const user = userEvent.setup()
    const Contact = await loadContact()
    render(<Contact darkMode />)

    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(screen.getByText('First name is required')).toBeInTheDocument()
    expect(screen.getByText('Last name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Message is required')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects a short message and a malformed email before any network call', async () => {
    const user = userEvent.setup()
    const Contact = await loadContact()
    render(<Contact darkMode />)

    await user.type(screen.getByLabelText('First Name'), 'Ayush')
    await user.type(screen.getByLabelText('Last Name'), 'Gupta')
    await user.type(screen.getByLabelText('Email Address'), 'not-an-email')
    await user.type(screen.getByLabelText('Your Message'), 'short')
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument()
    expect(screen.getByText('Message must be at least 10 characters')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('explains that the form is not configured instead of calling a blank endpoint', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact({ VITE_SHEETDB_URL: '', VITE_EMAILJS_SERVICE_ID: '' })
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(
      screen.getByText('Contact form is not configured. Please check environment variables.')
    ).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('saves the message and sends the email, then shows the success dialog', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact()
    const emailjs = (await import('@emailjs/browser')).default
    emailjs.send.mockReset().mockResolvedValue({ status: 200 })
    fetchMock.mockResolvedValue({ ok: true })
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Message Received!')).toBeInTheDocument()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe(ENV.VITE_SHEETDB_URL)
    expect(init.method).toBe('POST')
    expect(JSON.parse(init.body).data).toMatchObject({
      firstName: 'Ayush',
      lastName: 'Gupta',
      email: 'ayush@example.com',
      message: 'I would like to work with you.',
    })

    expect(emailjs.send).toHaveBeenCalledWith(
      ENV.VITE_EMAILJS_SERVICE_ID,
      ENV.VITE_EMAILJS_TEMPLATE_ID,
      expect.objectContaining({ email: 'ayush@example.com' }),
      ENV.VITE_EMAILJS_PUBLIC_KEY
    )

    expect(screen.getByLabelText('First Name')).toHaveValue('')
    expect(screen.getByRole('button', { name: /Wait \d+s/ })).toBeDisabled()
  })

  it('tells the visitor the message was saved when only the email fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact()
    const emailjs = (await import('@emailjs/browser')).default
    emailjs.send.mockReset().mockRejectedValue(new Error('email down'))
    fetchMock.mockResolvedValue({ ok: true })
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(
      await screen.findByText(
        'Your message was saved, but the confirmation email could not be sent.'
      )
    ).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('tells the visitor the email was sent when only the sheet save fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact()
    const emailjs = (await import('@emailjs/browser')).default
    emailjs.send.mockReset().mockResolvedValue({ status: 200 })
    fetchMock.mockRejectedValue(new Error('sheetdb down'))
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(
      await screen.findByText(
        'Your message was emailed, but it could not be saved to the contact list.'
      )
    ).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps the typed message when both channels fail so the visitor can retry', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact()
    const emailjs = (await import('@emailjs/browser')).default
    emailjs.send.mockReset().mockRejectedValue(new Error('email down'))
    fetchMock.mockRejectedValue(new Error('sheetdb down'))
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeInTheDocument()
    expect(screen.getByLabelText('First Name')).toHaveValue('Ayush')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('clears the submit error when the visitor edits a field', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact()
    const emailjs = (await import('@emailjs/browser')).default
    emailjs.send.mockReset().mockRejectedValue(new Error('email down'))
    fetchMock.mockRejectedValue(new Error('sheetdb down'))
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))
    expect(await screen.findByText('Something went wrong. Please try again.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('Your Message'), '!')

    expect(screen.queryByText('Something went wrong. Please try again.')).not.toBeInTheDocument()
  })

  it('silently accepts the honeypot without calling the network', async () => {
    const user = userEvent.setup()
    const Contact = await loadContact()
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.type(screen.getByLabelText('Leave this empty'), 'https://spam.example')
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
