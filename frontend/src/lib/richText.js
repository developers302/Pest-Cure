const ALLOWED = new Set(['p', 'br', 'strong', 'b', 'em', 'i', 'a', 'ul', 'ol', 'li'])

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function sanitizeHref(href = '') {
  const value = String(href).trim()
  if (!value) return ''
  if (value.startsWith('/') || value.startsWith('#')) return value
  if (/^https?:\/\//i.test(value) || /^mailto:/i.test(value) || /^tel:/i.test(value)) {
    return value
  }
  return ''
}

export function sanitizeHtml(input = '') {
  const raw = String(input || '')
  if (!raw.trim()) return ''
  if (!/<[a-z][\s\S]*>/i.test(raw)) {
    return escapeHtml(raw).replace(/\n/g, '<br>')
  }

  return raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/on\w+='[^']*'/gi, '')
    .replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (match, tag, attrs) => {
      const name = tag.toLowerCase()
      if (!ALLOWED.has(name)) return ''
      if (name === 'br') return '<br>'
      if (match.startsWith('</')) return `</${name}>`
      if (name !== 'a') return `<${name}>`
      const hrefMatch = attrs.match(/href\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i)
      const href = sanitizeHref(hrefMatch?.[2] || hrefMatch?.[3] || hrefMatch?.[4] || '')
      if (!href) return ''
      const external = /^https?:\/\//i.test(href)
      return external
        ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">`
        : `<a href="${escapeHtml(href)}">`
    })
}

export function plainText(html = '') {
  return String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim()
}
