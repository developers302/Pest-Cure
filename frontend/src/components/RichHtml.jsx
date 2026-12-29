import { sanitizeHtml } from '../lib/richText'

export default function RichHtml({ html, className = '' }) {
  const safe = sanitizeHtml(html)
  if (!safe) return null
  return (
    <div
      className={`blog-rich [&_a]:font-semibold [&_a]:text-pc-green [&_a]:underline ${className}`}
      dangerouslySetInnerHTML={{ __html: safe }}
    />
  )
}
