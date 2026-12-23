import nodemailer from 'nodemailer'

function transport() {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!host || !user || !pass) return null
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || '') === 'true',
    auth: { user, pass },
  })
}

function parseDataUrl(dataUrl = '') {
  const match = String(dataUrl).match(/^data:([^;]+);base64,(.+)$/)
  if (!match) return null
  return {
    contentType: match[1],
    content: Buffer.from(match[2], 'base64'),
  }
}

/**
 * Sends email. Skips quietly until SMTP details are set in .env.
 * @param {{ subject: string, text: string, to?: string, cc?: string|string[], attachments?: Array }} opts
 */
export async function sendNotification({
  subject,
  text,
  to: toOverride,
  cc,
  attachments,
}) {
  // Always fall back to info@ so forms/orders still target Pest Cure mail
  const adminTo =
    process.env.NOTIFY_EMAIL || process.env.SMTP_USER || 'info@pest-cure.com'
  const to = toOverride || adminTo
  const mailer = transport()
  if (!mailer) {
    console.log('Mail skipped (SMTP not configured):', subject, '→', to)
    return
  }
  try {
    await mailer.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to,
      ...(cc ? { cc } : {}),
      subject,
      text,
      ...(attachments?.length ? { attachments } : {}),
    })
  } catch (err) {
    console.error('Mail failed:', err.message)
  }
}

export function buildCareerAttachments(meta = {}) {
  if (!meta.resumeData) return []
  const parsed = parseDataUrl(meta.resumeData)
  if (!parsed) return []
  return [
    {
      filename: meta.resumeName || 'resume.pdf',
      content: parsed.content,
      contentType: parsed.contentType,
    },
  ]
}
