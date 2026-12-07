import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, Search, Star } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { reviewGallery, reviewPlatforms } from '../data/content'
import { api } from '../lib/api'

const filters = [
  { id: 'all', label: 'All' },
  { id: '5', label: '5 Stars' },
  { id: '4', label: '4 Stars' },
  { id: '3', label: '3 Stars' },
  { id: 'low', label: '2 & Below' },
]

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [showReviews, setShowReviews] = useState(false)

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
    return filtered.filter((r) => {
      const blob = `${r.name} ${r.comment} ${r.location || ''} ${r.reply || ''}`.toLowerCase()
      return blob.includes(query)
    })
  }, [reviews, q, filter])

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="pc-eyebrow-light">Testimonials</p>
          <h1 className="pc-heading-light mt-2 text-[28px] sm:text-[40px] lg:text-[52px]">
            Customer Reviews
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Start With Our Public Profiles, Browse Review Moments, Then Read
            Customer Feedback.
          </p>
        </div>
      </section>

      {/* 1. Platform links */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="pc-eyebrow">Review Platforms</p>
          <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
            Find Us On Trusted Platforms
          </h2>
          <p className="mt-2 max-w-2xl text-pc-muted">
            Visit Google My Business, Justdial And More Before Exploring On-Site
            Reviews.
          </p>
        </ScrollReveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviewPlatforms.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 60}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-pc-green/40 hover:shadow-md"
              >
                <div>
                  <p className="text-lg font-extrabold text-pc-forest-text group-hover:text-pc-green">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-pc-muted">{item.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-pc-green">
                    Open Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 2. Review images */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="pc-eyebrow">Review Moments</p>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
              Snapshots From Happy Customers
            </h2>
          </ScrollReveal>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {reviewGallery.map((src, index) => (
              <ScrollReveal key={src} delay={(index % 6) * 40} direction="scale">
                <div className="overflow-hidden rounded-2xl border border-black/5 bg-pc-mint shadow-sm">
                  <img
                    src={src}
                    alt={`Review moment ${index + 1}`}
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowReviews(true)}
              className="rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
            >
              {showReviews ? 'Reviews Below' : 'Read Customer Reviews'}
            </button>
          </div>
        </div>
      </section>

      {/* 3. Reviews list — after links + images */}
      {showReviews ? (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="pc-eyebrow">On-Site Feedback</p>
              <h2 className="mt-2 text-[28px] font-extrabold text-pc-forest-text sm:text-[36px]">
                Customer Reviews
              </h2>
            </div>
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pc-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search Reviews…"
                className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-pc-green"
              />
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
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
                  <p className="mt-4 text-sm leading-relaxed text-pc-body">
                    “{r.comment}”
                  </p>
                  <p className="mt-5 font-extrabold text-pc-forest-text">{r.name}</p>
                  <p className="text-xs text-pc-muted">
                    {r.role}
                    {r.location ? ` · ${r.location}` : ''}
                  </p>
                  {r.rating <= 2 && r.reply ? (
                    <div className="mt-4 rounded-xl bg-[#F3F1EC] px-4 py-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
                        Pestcure Reply
                      </p>
                      <p className="mt-1 text-sm text-pc-body">{r.reply}</p>
                    </div>
                  ) : null}
                </article>
              </ScrollReveal>
            ))}
          </div>
          {!error && !list.length ? (
            <p className="text-center text-pc-muted">No Reviews Match This Search.</p>
          ) : null}
        </section>
      ) : null}
    </div>
  )
}
