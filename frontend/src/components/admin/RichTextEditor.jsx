import { useEffect, useRef, useState } from 'react'
import { sanitizeHref, sanitizeHtml } from '../../lib/richText'

export default function RichTextEditor({ value, onChange, placeholder = 'Write a paragraph' }) {
  const ref = useRef(null)
  const [linkOpen, setLinkOpen] = useState(false)
  const [linkText, setLinkText] = useState('')
  const [linkUrl, setLinkUrl] = useState('')

  useEffect(() => {
    if (!ref.current) return
    if (ref.current.innerHTML !== (value || '')) {
      ref.current.innerHTML = value || ''
    }
  }, [value])

  const emit = () => {
    onChange(sanitizeHtml(ref.current?.innerHTML || ''))
  }

  const command = (cmd) => {
    ref.current?.focus()
    document.execCommand(cmd, false)
    emit()
  }

  const insertLink = () => {
    const href = sanitizeHref(linkUrl)
    const text = (linkText || window.getSelection()?.toString() || href).trim()
    if (!href || !text) return
    ref.current?.focus()
    const html = `<a href="${href}">${text}</a>`
    document.execCommand('insertHTML', false, html)
    emit()
    setLinkOpen(false)
    setLinkText('')
    setLinkUrl('')
  }

  return (
    <div className="rounded-xl border border-black/10 bg-white">
      <div className="flex flex-wrap gap-2 border-b border-black/5 px-3 py-2">
        <button type="button" className="rounded-lg px-2 py-1 text-xs font-bold" onClick={() => command('bold')}>
          Bold
        </button>
        <button type="button" className="rounded-lg px-2 py-1 text-xs italic" onClick={() => command('italic')}>
          Italic
        </button>
        <button
          type="button"
          className="rounded-lg px-2 py-1 text-xs font-semibold text-pc-green"
          onClick={() => {
            setLinkText(window.getSelection()?.toString() || '')
            setLinkOpen((open) => !open)
          }}
        >
          Add link
        </button>
      </div>
      {linkOpen ? (
        <div className="grid gap-2 border-b border-black/5 px-3 py-2 sm:grid-cols-[1fr_1fr_auto]">
          <input
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
            placeholder="Link text"
            className="rounded-lg border border-black/10 px-2 py-1.5 text-sm"
          />
          <input
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="/services or https://..."
            className="rounded-lg border border-black/10 px-2 py-1.5 text-sm"
          />
          <button
            type="button"
            onClick={insertLink}
            className="rounded-full bg-pc-green px-3 py-1.5 text-xs font-semibold text-white"
          >
            Insert
          </button>
        </div>
      ) : null}
      <div
        ref={ref}
        contentEditable
        role="textbox"
        aria-label={placeholder}
        data-placeholder={placeholder}
        onInput={emit}
        onBlur={emit}
        className="min-h-[110px] px-3 py-2 text-sm leading-relaxed text-pc-body outline-none empty:before:text-pc-muted empty:before:content-[attr(data-placeholder)] [&_a]:font-semibold [&_a]:text-pc-green [&_a]:underline"
      />
    </div>
  )
}
