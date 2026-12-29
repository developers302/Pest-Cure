const rawBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
/** No trailing slash — paths always start with `/` (e.g. /products) */
const API_BASE = String(rawBase).replace(/\/+$/, '')

function getToken() {
  return localStorage.getItem('pc_token') || ''
}

export async function api(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const res = await fetch(`${API_BASE}${normalizedPath}`, {
    ...options,
    headers,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`)
  }
  return data
}

export async function uploadFile(file) {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const body = new FormData()
  body.append('file', file)

  const res = await fetch(`${API_BASE}/uploads`, {
    method: 'POST',
    headers,
    body,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.message || `Upload failed (${res.status})`)
  }
  return data.url
}

export { API_BASE }
