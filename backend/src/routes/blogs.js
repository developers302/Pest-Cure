import { Router } from 'express'
import { Blog } from '../models/Blog.js'
import { protect, adminOnly } from '../middleware/auth.js'
import { plainText, sanitizeHtml } from '../utils/richText.js'

const router = Router()

const CATEGORIES = {
  termite: 'Termite Control',
  rat: 'Rat Control',
  bedbug: 'Bed Bugs',
  cockroach: 'Cockroaches',
  mosquito: 'Mosquito',
  general: 'Prevention',
}

export const DUMMY_BLOG_SLUGS = [
  'why-the-roaches-you-see-are-never-the-real-problem',
  'termite-signs-homeowners-miss',
  'rat-proofing-your-kitchen',
  'bed-bugs-travel-myths',
]

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function cleanImage(value) {
  const src = String(value || '').trim()
  if (!src) return ''
  if (src.startsWith('/uploads/') || src.startsWith('/home/') || /^https?:\/\//i.test(src)) {
    return src
  }
  return ''
}

function blocksFromLegacy(section) {
  const blocks = []
  for (const paragraph of section.paragraphs || []) {
    const html = sanitizeHtml(paragraph)
    if (plainText(html)) blocks.push({ type: 'paragraph', html, image: '', caption: '', items: [] })
  }
  const items = (section.bullets || []).map((item) => String(item).trim()).filter(Boolean)
  if (items.length) {
    blocks.push({ type: 'bullets', html: '', image: '', caption: '', items })
  }
  if (section.pullQuote) {
    blocks.push({
      type: 'quote',
      html: sanitizeHtml(section.pullQuote),
      image: '',
      caption: '',
      items: [],
    })
  }
  return blocks
}

function cleanBlocks(section) {
  const source = Array.isArray(section.blocks) && section.blocks.length
    ? section.blocks
    : blocksFromLegacy(section)

  return source
    .map((block) => {
      const type = ['paragraph', 'image', 'bullets', 'quote'].includes(block.type)
        ? block.type
        : 'paragraph'
      if (type === 'image') {
        const image = cleanImage(block.image)
        if (!image) return null
        return {
          type,
          html: '',
          image,
          caption: String(block.caption || '').trim(),
          items: [],
        }
      }
      if (type === 'bullets') {
        const items = (block.items || [])
          .map((item) => sanitizeHtml(item))
          .filter((item) => plainText(item))
        if (!items.length) return null
        return { type, html: '', image: '', caption: '', items }
      }
      const html = sanitizeHtml(block.html || block.text || '')
      if (!plainText(html)) return null
      return { type, html, image: '', caption: '', items: [] }
    })
    .filter(Boolean)
}

function cleanSections(sections) {
  if (!Array.isArray(sections)) return []
  return sections
    .map((s, i) => {
      const blocks = cleanBlocks(s)
      return {
        id: s.id || slugify(s.heading) || `section-${i + 1}`,
        heading: String(s.heading || '').trim(),
        paragraphs: blocks
          .filter((b) => b.type === 'paragraph' || b.type === 'quote')
          .map((b) => plainText(b.html)),
        bullets: blocks.filter((b) => b.type === 'bullets').flatMap((b) => b.items.map(plainText)),
        pullQuote: plainText(blocks.find((b) => b.type === 'quote')?.html || ''),
        blocks,
      }
    })
    .filter((s) => s.heading || s.blocks.length)
}

function normalize(body) {
  const category = CATEGORIES[body.category] ? body.category : 'general'
  const image = cleanImage(body.image)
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
    image,
    heroImage: cleanImage(body.heroImage) || image,
    featured: Boolean(body.featured),
    isPublished: body.isPublished !== false,
    metaTitle: String(body.metaTitle || body.title || '').trim(),
    metaDescription: String(body.metaDescription || body.excerpt || '').trim(),
    sections: cleanSections(body.sections),
  }
}

export async function removeDummyBlogs() {
  await Blog.deleteMany({ slug: { $in: DUMMY_BLOG_SLUGS } })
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
