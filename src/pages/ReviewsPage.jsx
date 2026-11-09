import { useEffect, useMemo, useState } from 'react'
import { Search, Star } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { api } from '../lib/api'

const filters = [
  { id: 'all', label: 'All' },
  { id: '5', label: '5 stars' },
  { id: '4', label: '4 stars' },
  { id: '3', label: '3 stars' },
  { id: 'low', label: '2 & below' },
]

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    api('/reviews')
      .then((data) => setReviews(data.reviews || []))
      .catch((err) => setError(err.message))
  }, [])

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    const filtered = reviews.filter((r) => {
      if (filter === 'low') return r.rating <= 2
      if (filter !== 'all') return String(r.rating) === filter
      return true
    })
    if (!query) return filtered
    const hits = []
    const miss = []
    filtered.forEach((r) => {
      const blob = `${r.name} ${r.comment} ${r.location || ''} ${r.reply || ''}`.toLowerCase()
      if (blob.includes(query)) hits.push(r)
      else miss.push(r)
    })
    return [...hits, ...miss.filter(() => false)]
  }, [reviews, q, filter])

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="pc-eyebrow-light">Testimonials</p>
          <h1 className="pc-heading-light mt-2 text-[28px] sm:text-[40px] lg:text-[52px]">Customer Reviews</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Real feedback from homes and businesses who trust Pestcure.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pc-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search reviews…"
              className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-pc-green"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  filter === item.id
                    ? 'bg-pc-green text-white'
                    : 'bg-white text-pc-forest-text'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {error ? <p className="text-red-600">{error}</p> : null}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r, index) => (
            <ScrollReveal key={r._id} delay={(index % 6) * 50}>
              <article className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <div className="flex gap-1 text-pc-green">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < r.rating ? 'fill-pc-green' : 'opacity-25'}`}
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-pc-body">“{r.comment}”</p>
                <p className="mt-5 font-extrabold text-pc-forest-text">{r.name}</p>
                <p className="text-xs text-pc-muted">
                  {r.role}
                  {r.location ? ` · ${r.location}` : ''}
                </p>
                {r.rating <= 2 && r.reply ? (
                  <div className="mt-4 rounded-xl bg-[#F3F1EC] px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
                      Pestcure reply
                    </p>
                    <p className="mt-1 text-sm text-pc-body">{r.reply}</p>
                  </div>
                ) : null}
              </article>
            </ScrollReveal>
          ))}
        </div>
        {!error && !list.length ? (
          <p className="text-center text-pc-muted">No reviews match this search.</p>
        ) : null}
      </section>
    </div>
  )
}
