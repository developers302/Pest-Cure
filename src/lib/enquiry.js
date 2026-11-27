import { api } from './api'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ''
const NOTIFY_EMAIL = 'info@pest-cure.com'
const CAREER_EMAIL = 'hrhead@pest-cure.com'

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
    if (key === 'resumeData') continue
    if (value) lines.push(`${key}: ${value}`)
  }
  return lines.filter((line) => !line.endsWith(': ')).join('\n')
}

/** Sends the same enquiry through Web3Forms (admin inbox + career CC). */
export async function sendToWeb3Forms(payload) {
  if (!ACCESS_KEY) {
    throw new Error(
      'Web3Forms is not set up yet. Add VITE_WEB3FORMS_ACCESS_KEY for info@pest-cure.com.',
    )
  }

  const isCareer = payload.type === 'career'
  const replyEmail = payload.email || NOTIFY_EMAIL
  const meta = { ...(payload.meta || {}) }
  const resumeName = meta.resumeName
  delete meta.resumeData

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: isCareer
        ? `Pestcure career application: ${meta.role || payload.name || 'Applicant'}`
        : `Pestcure form: ${payload.type || 'enquiry'}`,
      from_name: 'Pestcure Website',
      name: payload.name || 'Website visitor',
      email: replyEmail,
      phone: payload.phone || '',
      message: [
        payload.message || '',
        detailLines(payload),
        resumeName ? `Resume attached in admin panel: ${resumeName}` : '',
      ]
        .filter(Boolean)
        .join('\n\n'),
      form_type: payload.type || 'enquiry',
      page: payload.source || '',
      ...meta,
      ...(isCareer
        ? {
            to: CAREER_EMAIL,
            cc: NOTIFY_EMAIL,
            ccemail: NOTIFY_EMAIL,
          }
        : {}),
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
 * Saves the enquiry in the admin panel and emails the right inbox.
 * Career applications go to hrhead@pest-cure.com (admin CC).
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
