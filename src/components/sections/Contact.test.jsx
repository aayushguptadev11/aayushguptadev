import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Contact calls only the site's /api/contact function. The network is mocked
// at fetch so the real component and real validation run.
const fetchMock = vi.fn()

const loadContact = async () => {
  vi.resetModules()
  const { default: Contact } = await import('./Contact')
  return Contact
}

const proxyResponse = (body, { ok = true, status = 200 } = {}) => ({
  ok,
  status,
  json: async () => body,
})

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

  it('explains that the form is not configured when the proxy returns 503', async () => {
    const user = userEvent.setup()
    const Contact = await loadContact()
    fetchMock.mockResolvedValue(proxyResponse({ error: 'not_configured' }, { ok: false, status: 503 }))
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(
      await screen.findByText('Contact form is not configured. Please check environment variables.')
    ).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][0]).toBe('/api/contact')
  })

  it('sends the message to the site proxy only, then shows the success dialog', async () => {
    const user = userEvent.setup()
    const Contact = await loadContact()
    fetchMock.mockResolvedValue(proxyResponse({ sheetSaved: true, emailSent: true }))
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Message Received!')).toBeInTheDocument()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('/api/contact')
    expect(init.method).toBe('POST')
    expect(init.headers['Content-Type']).toBe('application/json')
    expect(JSON.parse(init.body)).toEqual({
      firstName: 'Ayush',
      lastName: 'Gupta',
      email: 'ayush@example.com',
      phone: '',
      message: 'I would like to work with you.',
    })

    expect(screen.getByLabelText('First Name')).toHaveValue('')
    expect(screen.getByRole('button', { name: /Wait \d+s/ })).toBeDisabled()
  })

  it('tells the visitor the message was saved when only the email fails', async () => {
    const user = userEvent.setup()
    const Contact = await loadContact()
    fetchMock.mockResolvedValue(proxyResponse({ sheetSaved: true, emailSent: false }))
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
    const user = userEvent.setup()
    const Contact = await loadContact()
    fetchMock.mockResolvedValue(proxyResponse({ sheetSaved: false, emailSent: true }))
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
    const user = userEvent.setup()
    const Contact = await loadContact()
    fetchMock.mockResolvedValue(
      proxyResponse({ sheetSaved: false, emailSent: false }, { ok: false, status: 502 })
    )
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeInTheDocument()
    expect(screen.getByLabelText('First Name')).toHaveValue('Ayush')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows the retry message when the proxy request itself fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact()
    fetchMock.mockRejectedValue(new Error('network down'))
    render(<Contact darkMode />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeInTheDocument()
    expect(screen.getByLabelText('First Name')).toHaveValue('Ayush')
  })

  it('clears the submit error when the visitor edits a field', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    const Contact = await loadContact()
    fetchMock.mockRejectedValue(new Error('network down'))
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
