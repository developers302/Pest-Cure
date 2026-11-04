import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { api } from '../lib/api'

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api('/reviews')
      .then((data) => setReviews(data.reviews || []))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <p className="pc-eyebrow-light">Testimonials</p>
          <h1 className="pc-heading-light mt-2">Customer Reviews</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Real feedback from homes and businesses who trust Pestcure.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <article
                key={r._id}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
              >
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
              </article>
            ))}
          </div>
        )}
        {!error && !reviews.length ? (
          <p className="text-center text-pc-muted">Reviews coming soon.</p>
        ) : null}
      </section>
    </div>
  )
}
