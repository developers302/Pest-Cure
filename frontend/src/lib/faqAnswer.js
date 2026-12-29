export function splitFaqAnswer(answer = '') {
  return String(answer || '')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
}

export function joinFaqAnswer(paragraphs = []) {
  return paragraphs
    .map((part) => String(part || '').trim())
    .filter(Boolean)
    .join('\n\n')
}
