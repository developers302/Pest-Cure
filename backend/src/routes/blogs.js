import { Router } from 'express'
import { Blog } from '../models/Blog.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

const CATEGORIES = {
  termite: 'Termite Control',
  rat: 'Rat Control',
  bedbug: 'Bed Bugs',
  cockroach: 'Cockroaches',
  mosquito: 'Mosquito',
  general: 'Prevention',
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function cleanSections(sections) {
  if (!Array.isArray(sections)) return []
  return sections
    .map((s, i) => ({
      id: s.id || slugify(s.heading) || `section-${i + 1}`,
      heading: String(s.heading || '').trim(),
      paragraphs: (s.paragraphs || []).map((p) => String(p).trim()).filter(Boolean),
      bullets: (s.bullets || []).map((p) => String(p).trim()).filter(Boolean),
      pullQuote: String(s.pullQuote || '').trim(),
    }))
    .filter((s) => s.heading || s.paragraphs.length)
}

function normalize(body) {
  const category = CATEGORIES[body.category] ? body.category : 'general'
  return {
    title: String(body.title || '').trim(),
    slug: slugify(body.slug || body.title),
    excerpt: String(body.excerpt || '').trim(),
    category,
    categoryLabel: CATEGORIES[category],
    date:
      String(body.date || '').trim() ||
      new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      }),
    readTime: String(body.readTime || '5 min read').trim(),
    author: String(body.author || 'Pest Cure Technical Team').trim(),
    image: String(body.image || '').trim(),
    heroImage: String(body.heroImage || body.image || '').trim(),
    featured: Boolean(body.featured),
    isPublished: body.isPublished !== false,
    metaTitle: String(body.metaTitle || body.title || '').trim(),
    metaDescription: String(body.metaDescription || body.excerpt || '').trim(),
    sections: cleanSections(body.sections),
  }
}

router.get('/', async (req, res) => {
  try {
    const filter = req.query.all === '1' ? {} : { isPublished: true }
    if (req.query.all === '1') {
      return protect(req, res, () =>
        adminOnly(req, res, async () => {
          const blogs = await Blog.find(filter).sort({ createdAt: -1 })
          res.json({ blogs })
        }),
      )
    }
    const blogs = await Blog.find(filter).sort({ createdAt: -1 })
    res.json({ blogs })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:idOrSlug', async (req, res) => {
  const { idOrSlug } = req.params
  const blog = await Blog.findOne(
    /^[0-9a-fA-F]{24}$/.test(idOrSlug) ? { _id: idOrSlug } : { slug: idOrSlug },
  )
  if (!blog) return res.status(404).json({ message: 'Blog not found' })
  if (!blog.isPublished) {
    return protect(req, res, () =>
      adminOnly(req, res, () => res.json({ blog })),
    )
  }
  res.json({ blog })
})

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const data = normalize(req.body)
    if (!data.title) return res.status(400).json({ message: 'Title is required' })
    if (data.featured) await Blog.updateMany({}, { featured: false })
    const blog = await Blog.create(data)
    res.status(201).json({ blog })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const data = normalize(req.body)
    if (!data.title) return res.status(400).json({ message: 'Title is required' })
    if (data.featured) {
      await Blog.updateMany({ _id: { $ne: req.params.id } }, { featured: false })
    }
    const blog = await Blog.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    })
    if (!blog) return res.status(404).json({ message: 'Blog not found' })
    res.json({ blog })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.delete('/:id', protect, adminOnly, async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id)
  if (!blog) return res.status(404).json({ message: 'Blog not found' })
  res.json({ message: 'Blog deleted' })
})

export default router
