import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Search, Star, X } from 'lucide-react'
import BannerHeading, { BannerSub } from '../components/BannerHeading'
import ScrollReveal from '../components/ScrollReveal'
import { reviewPlatforms } from '../data/content'
import { testimonialCategories, testimonialLetters } from '../data/testimonials'
import { api } from '../lib/api'

const ratingFilters = [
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
  const [cat, setCat] = useState('all')
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    api('/reviews')
      .then((data) => setReviews(data.reviews || []))
      .catch((err) => setError(err.message))
  }, [])

  const filteredLetters = useMemo(() => {
    if (cat === 'all') return testimonialLetters
    return testimonialLetters.filter((item) => item.category === cat)
  }, [cat])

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

  const activeLetter =
    activeIndex !== null ? filteredLetters[activeIndex] || null : null

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="pc-eyebrow-light">Testimonials</p>
          <BannerHeading text="Customer Reviews" align="center" className="mt-2" />
          <BannerSub align="center">
            Explore verified client appreciation letters by category, visit our public profiles, or read customer feedback
          </BannerSub>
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
            Visit Google My Business, Justdial and BNI before exploring on-site
            reviews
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

      {/* 2. Category-wise Testimonial Letters */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="pc-eyebrow">Client Appreciation</p>
            <h2 className="pc-heading-dark mt-2">
              Verified Testimonial Letters
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-pc-muted sm:text-base">
              Filter by category and tap any letter to read it full screen
            </p>
          </ScrollReveal>

          <div className="mt-6 flex flex-wrap gap-2">
            {testimonialCategories.map((c) => {
              const count =
                c.id === 'all'
                  ? testimonialLetters.length
                  : testimonialLetters.filter((t) => t.category === c.id).length
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCat(c.id)
                    setActiveIndex(null)
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    cat === c.id
                      ? 'bg-pc-green text-white shadow-sm'
                      : 'border border-black/10 bg-[#F7F9F7] text-pc-forest-text hover:border-pc-green/40'
                  }`}
                >
                  {c.label} ({count})
                </button>
              )
            })}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredLetters.map((item, index) => (
              <ScrollReveal key={item.id} delay={(index % 8) * 35} direction="scale">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#F7F9F7] text-left shadow-sm transition hover:-translate-y-1 hover:border-pc-green/50 hover:shadow-lg"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-white p-2">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-t border-black/5 bg-white px-3.5 py-3">
                    <p className="line-clamp-1 text-sm font-bold text-pc-forest-text">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-pc-green">
                      View letter
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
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

      {/* 3. Reviews list */}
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
            {ratingFilters.map((item) => (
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
                        Pest Cure® Reply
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

      {/* Lightbox modal */}
      {activeLetter ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
              <p className="text-sm font-bold text-pc-forest-text">
                {activeLetter.title} ({activeIndex + 1} / {filteredLetters.length})
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) =>
                      i > 0 ? i - 1 : filteredLetters.length - 1,
                    )
                  }
                  className="rounded-full p-1.5 text-pc-forest-text transition hover:bg-black/5"
                  aria-label="Previous letter"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) =>
                      i < filteredLetters.length - 1 ? i + 1 : 0,
                    )
                  }
                  className="rounded-full p-1.5 text-pc-forest-text transition hover:bg-black/5"
                  aria-label="Next letter"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="rounded-full p-1.5 text-pc-muted transition hover:bg-black/5 hover:text-pc-forest-text"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#F7F9F7] p-3">
              <img
                src={activeLetter.src}
                alt={activeLetter.title}
                className="mx-auto max-h-[78vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
