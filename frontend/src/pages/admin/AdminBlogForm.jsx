import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../../lib/api'

const categories = [
  { id: 'cockroach', label: 'Cockroaches' },
  { id: 'termite', label: 'Termite Control' },
  { id: 'rat', label: 'Rat Control' },
  { id: 'bedbug', label: 'Bed Bugs' },
  { id: 'mosquito', label: 'Mosquito' },
  { id: 'general', label: 'Prevention' },
]

const emptySection = () => ({
  heading: '',
  paragraphs: '',
  bullets: '',
  pullQuote: '',
})

const empty = {
  title: '',
  slug: '',
  excerpt: '',
  category: 'general',
  date: '',
  readTime: '5 min read',
  author: 'Pest Cure® Technical Team',
  image: '',
  heroImage: '',
  featured: false,
  isPublished: true,
  metaTitle: '',
  metaDescription: '',
  sections: [emptySection()],
}

const field =
  'mt-1 w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:border-pc-green'

export default function AdminBlogForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!id) return
    api(`/blogs/${id}`)
      .then((d) => {
        const b = d.blog
        setForm({
          title: b.title || '',
          slug: b.slug || '',
          excerpt: b.excerpt || '',
          category: b.category || 'general',
          date: b.date || '',
          readTime: b.readTime || '5 min read',
          author: b.author || '',
          image: b.image || '',
          heroImage: b.heroImage || '',
          featured: Boolean(b.featured),
          isPublished: b.isPublished !== false,
          metaTitle: b.metaTitle || '',
          metaDescription: b.metaDescription || '',
          sections: (b.sections || []).length
            ? b.sections.map((s) => ({
                heading: s.heading || '',
                paragraphs: (s.paragraphs || []).join('\n\n'),
                bullets: (s.bullets || []).join('\n'),
                pullQuote: s.pullQuote || '',
              }))
            : [emptySection()],
        })
      })
      .catch((e) => setError(e.message))
  }, [id])

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const setSection = (index, key, value) => {
    setForm((f) => {
      const sections = f.sections.map((s, i) =>
        i === index ? { ...s, [key]: value } : s,
      )
      return { ...f, sections }
    })
  }

  const save = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const payload = {
        ...form,
        sections: form.sections.map((s) => ({
          heading: s.heading,
          paragraphs: s.paragraphs.split(/\n\s*\n/).map((p) => p.trim()),
          bullets: s.bullets.split('\n').map((p) => p.trim()),
          pullQuote: s.pullQuote,
        })),
      }
      if (id) {
        await api(`/blogs/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
      } else {
        await api('/blogs', { method: 'POST', body: JSON.stringify(payload) })
      }
      navigate('/admin/blogs')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-pc-forest-text">
          {id ? 'Edit Blog' : 'Add Blog'}
        </h1>
        <Link
          to="/admin/blogs"
          className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold"
        >
          All blogs
        </Link>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <form onSubmit={save} className="space-y-5">
        <div className="grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-2">
          <label className="text-sm sm:col-span-2">
            <span className="font-semibold">Title</span>
            <input
              required
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Slug (optional)</span>
            <input
              value={form.slug}
              onChange={(e) => set('slug', e.target.value)}
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Category</span>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className={field}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="font-semibold">Excerpt</span>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={(e) => set('excerpt', e.target.value)}
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Meta title</span>
            <input
              value={form.metaTitle}
              onChange={(e) => set('metaTitle', e.target.value)}
              placeholder="SEO title (defaults to blog title)"
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Meta description</span>
            <input
              value={form.metaDescription}
              onChange={(e) => set('metaDescription', e.target.value)}
              placeholder="SEO description (defaults to excerpt)"
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Card image URL</span>
            <input
              value={form.image}
              onChange={(e) => set('image', e.target.value)}
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Hero image URL</span>
            <input
              value={form.heroImage}
              onChange={(e) => set('heroImage', e.target.value)}
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Author</span>
            <input
              value={form.author}
              onChange={(e) => set('author', e.target.value)}
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Date</span>
            <input
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
              placeholder="July 04, 2026"
              className={field}
            />
          </label>
          <label className="text-sm">
            <span className="font-semibold">Read time</span>
            <input
              value={form.readTime}
              onChange={(e) => set('readTime', e.target.value)}
              className={field}
            />
          </label>
          <div className="flex flex-wrap items-center gap-5 pt-6 text-sm font-semibold">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => set('featured', e.target.checked)}
              />
              Featured
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => set('isPublished', e.target.checked)}
              />
              Published
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-pc-forest-text">Sections</h2>
            <button
              type="button"
              onClick={() =>
                setForm((f) => ({ ...f, sections: [...f.sections, emptySection()] }))
              }
              className="rounded-full border border-pc-green px-4 py-1.5 text-sm font-semibold text-pc-green"
            >
              Add section
            </button>
          </div>
          {form.sections.map((section, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-2xl border border-black/5 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-pc-forest-text">
                  Section {index + 1}
                </p>
                {form.sections.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        sections: f.sections.filter((_, i) => i !== index),
                      }))
                    }
                    className="text-xs font-semibold text-red-600"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <label className="text-sm">
                <span className="font-semibold">Heading</span>
                <input
                  value={section.heading}
                  onChange={(e) => setSection(index, 'heading', e.target.value)}
                  className={field}
                />
              </label>
              <label className="text-sm">
                <span className="font-semibold">Paragraphs (blank line between)</span>
                <textarea
                  rows={4}
                  value={section.paragraphs}
                  onChange={(e) => setSection(index, 'paragraphs', e.target.value)}
                  className={field}
                />
              </label>
              <label className="text-sm">
                <span className="font-semibold">Bullets (one per line)</span>
                <textarea
                  rows={3}
                  value={section.bullets}
                  onChange={(e) => setSection(index, 'bullets', e.target.value)}
                  className={field}
                />
              </label>
              <label className="text-sm">
                <span className="font-semibold">Pull quote (optional)</span>
                <input
                  value={section.pullQuote}
                  onChange={(e) => setSection(index, 'pullQuote', e.target.value)}
                  className={field}
                />
              </label>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {busy ? 'Saving…' : id ? 'Update blog' : 'Publish blog'}
        </button>
      </form>
    </div>
  )
}
