import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { allSubServices } from '../data/subServices'

export default function ServiceSearch({
  className = '',
  onNavigate,
  compact = false,
}) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q.length < 2) return []
    return allSubServices
      .filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.groupTitle?.toLowerCase().includes(q) ||
          s.badge?.toLowerCase().includes(q) ||
          s.desc?.toLowerCase().includes(q),
      )
      .slice(0, 8)
  }, [query])

  useEffect(() => {
    const onDoc = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const goTo = (id) => {
    setQuery('')
    setOpen(false)
    onNavigate?.()
    navigate(`/services/detail/${id}`)
  }

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div
        className={`flex items-center gap-2 rounded-full border border-black/10 bg-[#F4F8F4] px-3 transition focus-within:border-pc-green focus-within:bg-white focus-within:ring-2 focus-within:ring-pc-green/20 ${
          compact ? 'py-2' : 'py-2.5'
        }`}
      >
        <Search className="h-4 w-4 shrink-0 text-pc-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search services…"
          className="min-w-0 flex-1 bg-transparent text-sm text-pc-forest-text outline-none placeholder:text-pc-muted"
          aria-label="Search services"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setOpen(false)
            }}
            className="rounded-full p-0.5 text-pc-muted hover:text-pc-forest-text"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>

      {open && query.trim().length >= 2 ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[60] max-h-80 overflow-auto rounded-2xl border border-black/8 bg-white py-2 shadow-[0_16px_40px_rgba(6,54,29,0.16)]">
          {results.length ? (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(item.id)}
                className="flex w-full flex-col gap-0.5 px-4 py-2.5 text-left transition hover:bg-pc-mint"
              >
                <span className="text-sm font-semibold text-pc-forest-text">
                  {item.title}
                </span>
                <span className="text-xs text-pc-muted">
                  {item.groupTitle}
                  {item.badge ? ` · ${item.badge}` : ''}
                </span>
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-pc-muted">
              No services match “{query.trim()}”.
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}
