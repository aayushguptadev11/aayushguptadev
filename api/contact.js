// Vercel Function: contact form proxy.
// SheetDB and EmailJS endpoints and keys stay on the server only.
const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'

const getEnv = (key) => process.env[key] || ''

const parseBody = (body) => {
  if (typeof body !== 'string') return body
  try {
    return JSON.parse(body)
  } catch {
    return null
  }
}

const isValidBody = (body) => {
  if (!body || typeof body !== 'object') return false
  const { firstName, lastName, email, phone, message } = body
  if (![firstName, lastName, email, message].every((value) => typeof value === 'string' && value.trim())) {
    return false
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return false
  if (message.trim().length < 10) return false
  if (phone && !/^\d{10}$/.test(String(phone).trim())) return false
  return true
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const body = parseBody(req.body)
  if (!isValidBody(body)) return res.status(400).json({ error: 'Invalid form data' })

  // Honeypot: silently accept bot submissions without calling providers.
  if (body.website) return res.status(200).json({ sheetSaved: true, emailSent: true })

  const sheetdbUrl = getEnv('SHEETDB_URL')
  const serviceId = getEnv('EMAILJS_SERVICE_ID')
  const templateId = getEnv('EMAILJS_TEMPLATE_ID')
  const publicKey = getEnv('EMAILJS_PUBLIC_KEY')
  const privateKey = getEnv('EMAILJS_PRIVATE_KEY')

  if (!sheetdbUrl || !serviceId || !templateId || !publicKey) {
    return res.status(503).json({ error: 'not_configured' })
  }

  const payload = {
    firstName: body.firstName.trim(),
    lastName: body.lastName.trim(),
    email: body.email.trim(),
    phone: String(body.phone || '').trim(),
    message: body.message.trim(),
  }

  const emailBody = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: payload,
  }
  if (privateKey) emailBody.accessToken = privateKey

  const sheetPromise = fetch(sheetdbUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: { ...payload, date: new Date().toLocaleString('en-IN') },
    }),
  }).then((response) => {
    if (!response.ok) throw new Error(`SheetDB request failed with status ${response.status}`)
    return response
  })

  const emailPromise = fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(emailBody),
  }).then((response) => {
    if (!response.ok) throw new Error(`EmailJS request failed with status ${response.status}`)
    return response
  })

  const [sheetResult, emailResult] = await Promise.allSettled([sheetPromise, emailPromise])
  const sheetSaved = sheetResult.status === 'fulfilled'
  const emailSent = emailResult.status === 'fulfilled'

  if (!sheetSaved) console.error('SheetDB save failed:', sheetResult.reason)
  if (!emailSent) console.error('EmailJS send failed:', emailResult.reason)

  if (!sheetSaved && !emailSent) {
    return res.status(502).json({ sheetSaved: false, emailSent: false })
  }
  return res.status(200).json({ sheetSaved, emailSent })
}
