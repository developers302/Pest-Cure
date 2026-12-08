import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

const emptyFaq = {
  question: '',
  answer: '',
  category: '',
  order: 0,
  isPublished: true,
}

export default function AdminFaqs() {
  const [faqs, setFaqs] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyFaq)
  const [editingId, setEditingId] = useState(null)
  const [catName, setCatName] = useState('')
  const [catOrder, setCatOrder] = useState(0)
  const [editingCatId, setEditingCatId] = useState(null)
  const [error, setError] = useState('')

  const load = async () => {
    const [faqData, catData] = await Promise.all([
      api('/faqs?all=1'),
      api('/faqs/categories'),
    ])
    setFaqs(faqData.faqs || [])
    setCategories(catData.categories || [])
  }

  useEffect(() => {
    load().catch((err) => setError(err.message))
  }, [])

  const categoryName = (slug) =>
    categories.find((c) => c.slug === slug)?.name || slug || 'Uncategorized'

  const saveFaq = async (e) => {
    e.preventDefault()
    setError('')
    const payload = {
      ...form,
      order: Number(form.order) || 0,
      category: form.category || '',
    }
    try {
      if (editingId) {
        await api(`/faqs/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await api('/faqs', { method: 'POST', body: JSON.stringify(payload) })
      }
      setForm(emptyFaq)
      setEditingId(null)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  const saveCategory = async (e) => {
    e.preventDefault()
    setError('')
    const name = catName.trim()
    if (!name) return
    try {
      if (editingCatId) {
        await api(`/faqs/categories/${editingCatId}`, {
          method: 'PUT',
          body: JSON.stringify({ name, order: Number(catOrder) || 0 }),
        })
      } else {
        await api('/faqs/categories', {
          method: 'POST',
          body: JSON.stringify({ name, order: Number(catOrder) || 0 }),
        })
      }
      setCatName('')
      setCatOrder(0)
      setEditingCatId(null)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-pc-forest-text">FAQs</h1>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <section className="space-y-3 rounded-2xl border border-black/5 bg-white p-5">
        <h2 className="text-lg font-bold text-pc-forest-text">Categories</h2>
        <p className="text-sm text-pc-muted">
          Create categories, then assign each FAQ to one. Public FAQ tabs use these.
        </p>
        <form onSubmit={saveCategory} className="flex flex-wrap items-end gap-3">
          <label className="text-sm">
            <span className="font-semibold text-pc-forest-text">Name</span>
            <input
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="e.g. Products"
              className="mt-1 block w-48 rounded-xl border border-black/10 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold text-pc-forest-text">Order</span>
            <input
              type="number"
              value={catOrder}
              onChange={(e) => setCatOrder(e.target.value)}
              className="mt-1 block w-24 rounded-xl border border-black/10 px-3 py-2"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white"
          >
            {editingCatId ? 'Update Category' : 'Add Category'}
          </button>
          {editingCatId ? (
            <button
              type="button"
              className="text-sm font-semibold text-pc-muted"
              onClick={() => {
                setEditingCatId(null)
                setCatName('')
                setCatOrder(0)
              }}
            >
              Cancel
            </button>
          ) : null}
        </form>

        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="flex items-center gap-2 rounded-full border border-black/10 bg-pc-mint px-3 py-1.5 text-sm"
            >
              <span className="font-semibold text-pc-forest-text">{cat.name}</span>
              <button
                type="button"
                className="text-pc-green"
                onClick={() => {
                  setEditingCatId(cat._id)
                  setCatName(cat.name)
                  setCatOrder(cat.order || 0)
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="text-red-600"
                onClick={async () => {
                  if (!confirm(`Delete category “${cat.name}”?`)) return
                  await api(`/faqs/categories/${cat._id}`, { method: 'DELETE' })
                  await load()
                }}
              >
                Delete
              </button>
            </div>
          ))}
          {!categories.length ? (
            <p className="text-sm text-pc-muted">No categories yet.</p>
          ) : null}
        </div>
      </section>

      <form
        onSubmit={saveFaq}
        className="space-y-3 rounded-2xl border border-black/5 bg-white p-5"
      >
        <h2 className="text-lg font-bold text-pc-forest-text">
          {editingId ? 'Edit FAQ' : 'Add FAQ'}
        </h2>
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
        <div className="flex flex-wrap gap-3">
          <label className="text-sm">
            <span className="font-semibold text-pc-forest-text">Category</span>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="mt-1 block min-w-[180px] rounded-xl border border-black/10 px-3 py-2"
            >
              <option value="">Uncategorized</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="font-semibold text-pc-forest-text">Order</span>
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm((f) => ({ ...f, order: e.target.value }))}
              className="mt-1 block w-28 rounded-xl border border-black/10 px-3 py-2"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white"
          >
            {editingId ? 'Update FAQ' : 'Add FAQ'}
          </button>
          {editingId ? (
            <button
              type="button"
              className="text-sm font-semibold text-pc-muted"
              onClick={() => {
                setEditingId(null)
                setForm(emptyFaq)
              }}
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="space-y-3">
        {faqs.map((f) => (
          <div
            key={f._id}
            className="rounded-2xl border border-black/5 bg-white p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-bold text-pc-forest-text">{f.question}</p>
              <span className="rounded-full bg-pc-mint px-2.5 py-0.5 text-xs font-semibold text-pc-green">
                {categoryName(f.category)}
              </span>
            </div>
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
                    category: f.category || '',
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
