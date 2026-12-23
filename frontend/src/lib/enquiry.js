import { api } from './api'

/**
 * Saves enquiry in admin. Backend SMTP emails Pest Cure®
 * (career → hrhead@ + CC info@, others → info@).
 */
export async function saveEnquiry(payload) {
  return api('/submissions', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

/**
 * Orders already email via backend SMTP on create.
 * Kept as a no-op so checkout callers stay stable.
 */
export async function notifyOrderEmail() {
  return null
}
