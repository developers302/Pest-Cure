import { useEffect, useRef, useState } from 'react'
import { api } from '../../lib/api'
import { joinFaqAnswer, splitFaqAnswer } from '../../lib/faqAnswer'

const emptyFaq = {
  question: '',
  paragraphs: [''],
  category: '',
  subcategory: '',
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
  const [catParent, setCatParent] = useState('')
  const [editingCatId, setEditingCatId] = useState(null)
  const [error, setError] = useState('')
  const catNameRef = useRef(null)

  const load = async () => {
    const [faqData, catData] = await Promise.all([
      api('/faqs?all=1'),
      api('/faqs/categories'),
    ])
    setFaqs(faqData.faqs || [])
    setCategories(catData.categories || [])
    return faqData.faqs || []
  }

  useEffect(() => {
    load().catch((err) => setError(err.message))
  }, [])

  const mainCategories = categories.filter((c) => !c.parent)
  const childrenOf = (id) => categories.filter((c) => c.parent === id)
  const selectedCategory = mainCategories.find((c) => c.slug === form.category)
  const availableSubcategories = selectedCategory ? childrenOf(selectedCategory._id) : []
  const editingCategoryHasChildren = editingCatId
    ? childrenOf(editingCatId).length > 0
    : false

  const categoryName = (slug) =>
    categories.find((c) => c.slug === slug)?.name || slug || 'Uncategorized'

  const resetCategoryForm = () => {
    setEditingCatId(null)
    setCatName('')
    setCatOrder(0)
    setCatParent('')
  }

  const syncFaqForm = (latestFaqs) => {
    const current = latestFaqs.find((f) => f._id === editingId)
    if (current) {
      setForm((f) => ({
        ...f,
        category: current.category || '',
        subcategory: current.subcategory || '',
      }))
    }
  }

  const saveFaq = async (e) => {
    e.preventDefault()
    setError('')
    const answer = joinFaqAnswer(form.paragraphs)
    if (!answer) {
      setError('Add at least one answer paragraph')
      return
    }
    const payload = {
      question: form.question,
      answer,
      order: Number(form.order) || 0,
      category: form.category || '',
      subcategory: form.subcategory || '',
      isPublished: form.isPublished,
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
      const body = JSON.stringify({
        name,
        order: Number(catOrder) || 0,
        parent: catParent || null,
      })
      if (editingCatId) {
        await api(`/faqs/categories/${editingCatId}`, { method: 'PUT', body })
      } else {
        await api('/faqs/categories', { method: 'POST', body })
      }
      resetCategoryForm()
      const latestFaqs = await load()
      if (editingCatId && editingId) syncFaqForm(latestFaqs)
    } catch (err) {
      setError(err.message)
    }
  }

  const deleteCategory = async (cat) => {
    setError('')
    const children = childrenOf(cat._id)
    const message = cat.parent
      ? `Delete subcategory “${cat.name}”? Its FAQs will remain in the main category.`
      : children.length
        ? `Delete category “${cat.name}” and its ${children.length} ${children.length === 1 ? 'subcategory' : 'subcategories'}? Its FAQs will become uncategorized.`
        : `Delete category “${cat.name}”?`
    if (!confirm(message)) return
    try {
      await api(`/faqs/categories/${cat._id}`, { method: 'DELETE' })
      const removedSlugs = [cat.slug, ...children.map((c) => c.slug)]
      const removedIds = [cat._id, ...children.map((c) => c._id)]
      if (removedIds.includes(editingCatId) || removedIds.includes(catParent)) {
        resetCategoryForm()
      }
      const latestFaqs = await load()
      if (editingId) {
        syncFaqForm(latestFaqs)
      } else {
        setForm((f) => {
          if (removedSlugs.includes(f.category)) {
            return { ...f, category: '', subcategory: '' }
          }
          if (removedSlugs.includes(f.subcategory)) {
            return { ...f, subcategory: '' }
          }
          return f
        })
      }
    } catch (err) {
      setError(err.message)
    }
  }

  const renderCategory = (cat) => (
    <div
      key={cat._id}
      className="flex flex-wrap items-center gap-2 rounded-full border border-black/10 bg-pc-mint px-3 py-1.5 text-sm"
    >
      <span className="font-semibold text-pc-forest-text">{cat.name}</span>
      <button
        type="button"
        className="text-pc-green"
        onClick={() => {
          setEditingCatId(cat._id)
          setCatName(cat.name)
          setCatOrder(cat.order || 0)
          setCatParent(cat.parent || '')
          catNameRef.current?.focus()
        }}
      >
        Edit
      </button>
      {!cat.parent ? (
        <button
          type="button"
          className="text-pc-green"
          onClick={() => {
            setEditingCatId(null)
            setCatName('')
            setCatOrder(0)
            setCatParent(cat._id)
            catNameRef.current?.focus()
          }}
        >
          + Add Subcategory
        </button>
      ) : null}
      <button
        type="button"
        className="text-red-600"
        onClick={() => deleteCategory(cat)}
      >
        Delete
      </button>
    </div>
  )

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-pc-forest-text">FAQs</h1>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <section className="space-y-3 rounded-2xl border border-black/5 bg-white p-5">
        <h2 className="text-lg font-bold text-pc-forest-text">Categories</h2>
        <p className="text-sm text-pc-muted">
          Create categories, then assign each FAQ to one. Select a parent category only
          when you want to create a subcategory. Public FAQ tabs use these.
        </p>
        <form onSubmit={saveCategory} className="flex flex-wrap items-end gap-3">
          <label className="text-sm">
            <span className="font-semibold text-pc-forest-text">Name</span>
            <input
              ref={catNameRef}
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder={catParent ? 'e.g. Termite Control' : 'e.g. Products'}
              className="mt-1 block w-48 rounded-xl border border-black/10 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold text-pc-forest-text">
              Parent Category (optional)
            </span>
            <select
              value={catParent}
              disabled={editingCategoryHasChildren}
              onChange={(e) => setCatParent(e.target.value)}
              className="mt-1 block w-56 max-w-full rounded-xl border border-black/10 px-3 py-2 disabled:bg-gray-100"
            >
              <option value="">None — main category</option>
              {mainCategories
                .filter((cat) => cat._id !== editingCatId)
                .map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
            </select>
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
            {editingCatId ? 'Update' : 'Add'} {catParent ? 'Subcategory' : 'Category'}
          </button>
          {editingCatId || catParent ? (
            <button
              type="button"
              className="text-sm font-semibold text-pc-muted"
              onClick={resetCategoryForm}
            >
              Cancel
            </button>
          ) : null}
        </form>

        <div className="space-y-3 pt-2">
          {mainCategories.map((cat) => {
            const children = childrenOf(cat._id)
            return (
              <div key={cat._id} className="space-y-2">
                <div className="flex flex-wrap gap-2">{renderCategory(cat)}</div>
                {children.length ? (
                  <div className="ml-4 flex flex-wrap gap-2 border-l-2 border-pc-green/30 pl-4">
                    {children.map(renderCategory)}
                  </div>
                ) : null}
              </div>
            )
          })}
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
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-pc-forest-text">Answer paragraphs</p>
            <button
              type="button"
              className="text-sm font-semibold text-pc-green"
              onClick={() =>
                setForm((f) => ({ ...f, paragraphs: [...f.paragraphs, ''] }))
              }
            >
              Add paragraph
            </button>
          </div>
          {form.paragraphs.map((paragraph, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-pc-muted">
                  Paragraph {index + 1}
                </span>
                {form.paragraphs.length > 1 ? (
                  <button
                    type="button"
                    className="text-xs font-semibold text-red-600"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        paragraphs: f.paragraphs.filter((_, i) => i !== index),
                      }))
                    }
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <textarea
                required={index === 0}
                rows={3}
                placeholder="Write this paragraph"
                value={paragraph}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    paragraphs: f.paragraphs.map((item, i) =>
                      i === index ? e.target.value : item,
                    ),
                  }))
                }
                className="w-full rounded-xl border border-black/10 px-3 py-2"
              />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="text-sm">
            <span className="font-semibold text-pc-forest-text">Category</span>
            <select
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value, subcategory: '' }))
              }
              className="mt-1 block min-w-[180px] rounded-xl border border-black/10 px-3 py-2"
            >
              <option value="">Uncategorized</option>
              {mainCategories.map((cat) => (
                <option key={cat._id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>
          {availableSubcategories.length > 0 ? (
            <label className="text-sm">
              <span className="font-semibold text-pc-forest-text">
                Subcategory (optional)
              </span>
              <select
                value={form.subcategory || ''}
                onChange={(e) =>
                  setForm((f) => ({ ...f, subcategory: e.target.value }))
                }
                className="mt-1 block min-w-[180px] rounded-xl border border-black/10 px-3 py-2"
              >
                <option value="">No subcategory</option>
                {availableSubcategories.map((sub) => (
                  <option key={sub._id} value={sub.slug}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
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
                {f.subcategory ? ` › ${categoryName(f.subcategory)}` : ''}
              </span>
            </div>
            <div className="mt-2 space-y-2">
              {splitFaqAnswer(f.answer).map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="whitespace-pre-line text-sm text-pc-body">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                className="text-sm font-semibold text-pc-green"
                onClick={() => {
                  setEditingId(f._id)
                  setForm({
                    question: f.question,
                    paragraphs: splitFaqAnswer(f.answer).length
                      ? splitFaqAnswer(f.answer)
                      : [''],
                    category: f.category || '',
                    subcategory: f.subcategory || '',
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
