import { api } from './api'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ''
const NOTIFY_EMAIL = 'info@pest-cure.com'

function detailLines(payload) {
  const lines = [
    `Type: ${payload.type || 'enquiry'}`,
    `Page: ${payload.source || ''}`,
    `Name: ${payload.name || ''}`,
    `Email: ${payload.email || ''}`,
    `Phone: ${payload.phone || ''}`,
    `Message: ${payload.message || ''}`,
  ]
  const meta = payload.meta || {}
  for (const [key, value] of Object.entries(meta)) {
    if (value) lines.push(`${key}: ${value}`)
  }
  return lines.filter((line) => !line.endsWith(': ')).join('\n')
}

/** Sends the same enquiry to info@pest-cure.com through Web3Forms. */
export async function sendToWeb3Forms(payload) {
  if (!ACCESS_KEY) {
    throw new Error(
      'Web3Forms is not set up yet. Add VITE_WEB3FORMS_ACCESS_KEY for info@pest-cure.com.',
    )
  }

  const replyEmail = payload.email || NOTIFY_EMAIL
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: `Pestcure form: ${payload.type || 'enquiry'}`,
      from_name: 'Pestcure Website',
      name: payload.name || 'Website visitor',
      email: replyEmail,
      phone: payload.phone || '',
      message: payload.message || detailLines(payload),
      form_type: payload.type || 'enquiry',
      page: payload.source || '',
      ...(payload.meta || {}),
      botcheck: '',
    }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success === false) {
    throw new Error(data.message || 'Could not email this enquiry')
  }
  return data
}

/**
 * Saves the enquiry in the admin panel and emails info@pest-cure.com.
 * The admin record is kept even if the email step fails.
 */
export async function saveEnquiry(payload) {
  const saved = await api('/submissions', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  try {
    await sendToWeb3Forms(payload)
  } catch (err) {
    console.error('Web3Forms email failed:', err.message)
  }

  return saved
}
