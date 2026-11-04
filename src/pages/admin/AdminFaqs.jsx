import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

const empty = { question: '', answer: '', order: 0, isPublished: true }

export default function AdminFaqs() {
  const [faqs, setFaqs] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)

  const load = () => api('/faqs?all=1').then((d) => setFaqs(d.faqs || []))
  useEffect(() => {
    load()
  }, [])

  const save = async (e) => {
    e.preventDefault()
    const payload = { ...form, order: Number(form.order) || 0 }
    if (editingId) {
      await api(`/faqs/${editingId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      })
    } else {
      await api('/faqs', { method: 'POST', body: JSON.stringify(payload) })
    }
    setForm(empty)
    setEditingId(null)
    await load()
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-pc-forest-text">FAQs</h1>
      <form
        onSubmit={save}
        className="space-y-3 rounded-2xl border border-black/5 bg-white p-5"
      >
        <input
          required
          placeholder="Question"
          value={form.question}
          onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))}
          className="w-full rounded-xl border border-black/10 px-3 py-2"
        />
        <textarea
          required
          rows={3}
          placeholder="Answer"
          value={form.answer}
          onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))}
          className="w-full rounded-xl border border-black/10 px-3 py-2"
        />
        <input
          type="number"
          placeholder="Order"
          value={form.order}
          onChange={(e) => setForm((f) => ({ ...f, order: e.target.value }))}
          className="w-32 rounded-xl border border-black/10 px-3 py-2"
        />
        <button
          type="submit"
          className="rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white"
        >
          {editingId ? 'Update FAQ' : 'Add FAQ'}
        </button>
      </form>

      <div className="space-y-3">
        {faqs.map((f) => (
          <div
            key={f._id}
            className="rounded-2xl border border-black/5 bg-white p-4"
          >
            <p className="font-bold text-pc-forest-text">{f.question}</p>
            <p className="mt-1 text-sm text-pc-body">{f.answer}</p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                className="text-sm font-semibold text-pc-green"
                onClick={() => {
                  setEditingId(f._id)
                  setForm({
                    question: f.question,
                    answer: f.answer,
                    order: f.order,
                    isPublished: f.isPublished,
                  })
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="text-sm font-semibold text-red-600"
                onClick={async () => {
                  if (!confirm('Delete FAQ?')) return
                  await api(`/faqs/${f._id}`, { method: 'DELETE' })
                  await load()
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
