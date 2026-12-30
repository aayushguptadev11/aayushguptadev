import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ENV = {
  SHEETDB_URL: 'https://sheetdb.test/api/v1/abc123',
  EMAILJS_SERVICE_ID: 'service_test',
  EMAILJS_TEMPLATE_ID: 'template_test',
  EMAILJS_PUBLIC_KEY: 'public_test',
  EMAILJS_PRIVATE_KEY: 'private_test',
}

const VALID_BODY = {
  firstName: 'Ayush',
  lastName: 'Gupta',
  email: 'ayush@example.com',
  phone: '9876543210',
  message: 'I would like to work with you.',
  website: '',
}

const payload = {
  firstName: 'Ayush',
  lastName: 'Gupta',
  email: 'ayush@example.com',
  phone: '9876543210',
  message: 'I would like to work with you.',
}

const fetchMock = vi.fn()

const createRes = () => {
  const res = {
    statusCode: 200,
    body: undefined,
    status(code) {
      res.statusCode = code
      return res
    },
    json(data) {
      res.body = data
      return res
    },
    setHeader() {
      return res
    },
    end() {
      return res
    },
  }
  return res
}

const loadHandler = async (env = ENV) => {
  vi.resetModules()
  for (const key of Object.keys(ENV)) vi.stubEnv(key, '')
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value)
  const { default: handler } = await import('../../api/contact.js')
  return handler
}

const callHandler = async (handler, body = VALID_BODY, method = 'POST') => {
  const req = { method, body }
  const res = createRes()
  await handler(req, res)
  return res
}

const okResponse = () => Promise.resolve({ ok: true, status: 200 })
const failedResponse = () => Promise.resolve({ ok: false, status: 500 })

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.resetModules()
})

describe('contact proxy function', () => {
  it('rejects non-POST requests without calling providers', async () => {
    const handler = await loadHandler()
    const res = await callHandler(handler, undefined, 'GET')

    expect(res.statusCode).toBe(405)
    expect(res.body).toEqual({ error: 'Method not allowed' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects missing required fields without calling providers', async () => {
    const handler = await loadHandler()
    const res = await callHandler(handler, { ...VALID_BODY, firstName: ' ', email: '' })

    expect(res.statusCode).toBe(400)
    expect(res.body).toEqual({ error: 'Invalid form data' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects a malformed email and a short message without calling providers', async () => {
    const handler = await loadHandler()
    const badEmail = await callHandler(handler, { ...VALID_BODY, email: 'not-an-email' })
    const shortMessage = await callHandler(handler, { ...VALID_BODY, message: 'short' })

    expect(badEmail.statusCode).toBe(400)
    expect(shortMessage.statusCode).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('returns 503 when server env is missing', async () => {
    const handler = await loadHandler({ ...ENV, SHEETDB_URL: '' })
    const res = await callHandler(handler)

    expect(res.statusCode).toBe(503)
    expect(res.body).toEqual({ error: 'not_configured' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('saves to SheetDB and sends the email, then reports both succeeded', async () => {
    fetchMock.mockImplementation(okResponse)
    const handler = await loadHandler()

    const res = await callHandler(handler)

    expect(res.statusCode).toBe(200)
    expect(res.body).toEqual({ sheetSaved: true, emailSent: true })
    expect(fetchMock).toHaveBeenCalledTimes(2)

    const [sheetUrl, sheetInit] = fetchMock.mock.calls[0]
    expect(sheetUrl).toBe(ENV.SHEETDB_URL)
    expect(sheetInit.method).toBe('POST')
    expect(JSON.parse(sheetInit.body)).toEqual({
      data: { ...payload, date: expect.any(String) },
    })

    const [emailUrl, emailInit] = fetchMock.mock.calls[1]
    expect(emailUrl).toBe('https://api.emailjs.com/api/v1.0/email/send')
    expect(emailInit.method).toBe('POST')
    expect(JSON.parse(emailInit.body)).toMatchObject({
      service_id: ENV.EMAILJS_SERVICE_ID,
      template_id: ENV.EMAILJS_TEMPLATE_ID,
      user_id: ENV.EMAILJS_PUBLIC_KEY,
      accessToken: ENV.EMAILJS_PRIVATE_KEY,
      template_params: payload,
    })
  })

  it('omits accessToken when no private key is set', async () => {
    fetchMock.mockImplementation(okResponse)
    const handler = await loadHandler({ ...ENV, EMAILJS_PRIVATE_KEY: '' })

    await callHandler(handler)

    const emailBody = JSON.parse(fetchMock.mock.calls[1][1].body)
    expect(emailBody).not.toHaveProperty('accessToken')
  })

  it('reports a saved message when only the email fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockImplementation((url) => (url === ENV.SHEETDB_URL ? okResponse() : failedResponse()))
    const handler = await loadHandler()

    const res = await callHandler(handler)

    expect(res.statusCode).toBe(200)
    expect(res.body).toEqual({ sheetSaved: true, emailSent: false })
  })

  it('reports an emailed message when only SheetDB fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockImplementation((url) => (url === ENV.SHEETDB_URL ? failedResponse() : okResponse()))
    const handler = await loadHandler()

    const res = await callHandler(handler)

    expect(res.statusCode).toBe(200)
    expect(res.body).toEqual({ sheetSaved: false, emailSent: true })
  })

  it('returns 502 when both providers fail', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockImplementation(failedResponse)
    const handler = await loadHandler()

    const res = await callHandler(handler)

    expect(res.statusCode).toBe(502)
    expect(res.body).toEqual({ sheetSaved: false, emailSent: false })
  })

  it('silently accepts a honeypot submission without calling providers', async () => {
    const handler = await loadHandler()

    const res = await callHandler(handler, { ...VALID_BODY, website: 'https://spam.example' })

    expect(res.statusCode).toBe(200)
    expect(res.body).toEqual({ sheetSaved: true, emailSent: true })
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
