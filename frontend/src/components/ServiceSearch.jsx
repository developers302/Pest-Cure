import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { allSubServices } from '../data/subServices'
import { api } from '../lib/api'

export default function ServiceSearch({
  className = '',
  onNavigate,
  compact = false,
}) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [products, setProducts] = useState([])
  const wrapRef = useRef(null)
  const navigate = useNavigate()

  const serviceResults = useMemo(() => {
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
      .slice(0, 5)
  }, [query])

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      setProducts([])
      return
    }
    let alive = true
    const t = setTimeout(() => {
      api(`/products?q=${encodeURIComponent(q)}`)
        .then((d) => {
          if (alive) setProducts((d.products || []).slice(0, 5))
        })
        .catch(() => {
          if (alive) setProducts([])
        })
    }, 250)
    return () => {
      alive = false
      clearTimeout(t)
    }
  }, [query])

  useEffect(() => {
    const onDoc = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const goService = (id) => {
    setQuery('')
    setOpen(false)
    onNavigate?.()
    navigate(`/services/detail/${id}`)
  }

  const goProduct = (slug) => {
    setQuery('')
    setOpen(false)
    onNavigate?.()
    navigate(`/products/${slug}`)
  }

  const hasQuery = query.trim().length >= 2
  const empty = hasQuery && !serviceResults.length && !products.length

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div
        className={`pc-search-shell flex items-center gap-2 rounded-full border-[1.5px] border-pc-green-mid bg-[#F4F8F4] px-3 transition focus-within:border-pc-green focus-within:bg-white focus-within:shadow-[0_0_0_2px_rgba(201,168,75,0.28)] ${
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
          placeholder="Search services & products…"
          className="min-w-0 flex-1 border-0 bg-transparent text-sm text-pc-forest-text outline-none shadow-none placeholder:text-pc-muted focus:border-0 focus:shadow-none"
          aria-label="Search services and products"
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

      {open && hasQuery ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[60] max-h-96 overflow-auto rounded-2xl border border-black/8 bg-white py-2 shadow-[0_16px_40px_rgba(6,54,29,0.16)]">
          {serviceResults.length ? (
            <>
              <p className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-pc-muted">
                Services
              </p>
              {serviceResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goService(item.id)}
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
              ))}
            </>
          ) : null}

          {products.length ? (
            <>
              <p className="mt-1 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-pc-muted">
                Products
              </p>
              {products.map((p) => (
                <button
                  key={p._id}
                  type="button"
                  onClick={() => goProduct(p.slug)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-pc-mint"
                >
                  <span className="text-sm font-semibold text-pc-forest-text">
                    {p.name}
                  </span>
                  <span className="text-xs font-bold text-pc-green">
                    ₹{p.price}
                  </span>
                </button>
              ))}
            </>
          ) : null}

          {empty ? (
            <p className="px-4 py-3 text-sm text-pc-muted">
              No matches for “{query.trim()}”.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
