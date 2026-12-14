import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

const empty = {
  name: '',
  role: 'Customer',
  rating: 5,
  comment: '',
  location: '',
  isPublished: true,
  reply: '',
}

export default function AdminReviews() {
  const [reviews, setReviews] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const load = () =>
    api('/reviews?all=1').then((d) => setReviews(d.reviews || []))

  useEffect(() => {
    load().catch((e) => setError(e.message))
  }, [])

  const save = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const payload = {
        ...form,
        rating: Number(form.rating),
        reply: Number(form.rating) <= 2 ? form.reply : '',
      }
      if (editingId) {
        await api(`/reviews/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await api('/reviews', { method: 'POST', body: JSON.stringify(payload) })
      }
      setForm(empty)
      setEditingId(null)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-pc-forest-text">Reviews</h1>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <form
        onSubmit={save}
        className="grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-2"
      >
        {['name', 'role', 'location'].map((key) => (
          <label key={key} className="text-sm capitalize">
            <span className="font-semibold">{key}</span>
            <input
              value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
              required={key === 'name'}
            />
          </label>
        ))}
        <label className="text-sm">
          <span className="font-semibold">Rating</span>
          <select
            value={form.rating}
            onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="font-semibold">Comment</span>
          <textarea
            required
            rows={3}
            value={form.comment}
            onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
          />
        </label>
        {Number(form.rating) <= 2 ? (
          <label className="text-sm sm:col-span-2">
            <span className="font-semibold">Reply to customer</span>
            <textarea
              rows={3}
              value={form.reply}
              onChange={(e) => setForm((f) => ({ ...f, reply: e.target.value }))}
              placeholder="Shown on the reviews page for ratings of 2 and below"
              className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
            />
          </label>
        ) : null}
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={form.isPublished}
            onChange={(e) =>
              setForm((f) => ({ ...f, isPublished: e.target.checked }))
            }
          />
          Published
        </label>
        <button
          type="submit"
          className="rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white sm:col-span-2 sm:w-fit"
        >
          {editingId ? 'Update review' : 'Add review'}
        </button>
      </form>

      <div className="space-y-3">
        {reviews.map((r) => (
          <div
            key={r._id}
            className="rounded-2xl border border-black/5 bg-white p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold text-pc-forest-text">
                  {r.name} · {r.rating}★
                </p>
                <p className="text-sm text-pc-body">{r.comment}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="text-sm font-semibold text-pc-green"
                  onClick={() => {
                    setEditingId(r._id)
                    setForm({
                      name: r.name,
                      role: r.role,
                      rating: r.rating,
                      comment: r.comment,
                      location: r.location || '',
                      isPublished: r.isPublished,
                      reply: r.reply || '',
                    })
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="text-sm font-semibold text-red-600"
                  onClick={async () => {
                    if (!confirm('Delete review?')) return
                    await api(`/reviews/${r._id}`, { method: 'DELETE' })
                    await load()
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
