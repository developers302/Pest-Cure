import { API_BASE } from './api'

const ORIGIN = API_BASE.replace(/\/api\/?$/, '')

export function mediaUrl(src = '') {
  const value = String(src || '').trim()
  if (!value) return ''
  if (
    /^https?:\/\//i.test(value) ||
    value.startsWith('data:') ||
    value.startsWith('blob:')
  ) {
    return value
  }
  if (value.startsWith('/uploads/')) return `${ORIGIN}${value}`
  return value
}
