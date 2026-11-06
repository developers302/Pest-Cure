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

/** Sends to NOTIFY_EMAIL. Skips quietly until SMTP details are set in .env. */
export async function sendNotification({ subject, text }) {
  const to = process.env.NOTIFY_EMAIL || process.env.SMTP_USER
  const mailer = transport()
  if (!mailer || !to) {
    console.log('Mail skipped (SMTP not configured):', subject)
    return
  }
  try {
    await mailer.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to,
      subject,
      text,
    })
  } catch (err) {
    console.error('Mail failed:', err.message)
  }
}
