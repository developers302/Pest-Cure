import { Router } from 'express'
import { Faq } from '../models/Faq.js'
import { FaqCategory } from '../models/FaqCategory.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

function slugify(name = '') {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function ensureDefaultCategories() {
  const count = await FaqCategory.countDocuments()
  if (count > 0) return
  await FaqCategory.insertMany([
    { name: 'Products', slug: 'product', order: 1 },
    { name: 'Services', slug: 'service', order: 2 },
    { name: 'Payments', slug: 'payment', order: 3 },
  ])
}

router.get('/categories', async (_req, res) => {
  try {
    await ensureDefaultCategories()
    const categories = await FaqCategory.find().sort({ order: 1, name: 1 })
    res.json({ categories })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/categories', protect, adminOnly, async (req, res) => {
  try {
    const name = String(req.body.name || '').trim()
    if (!name) return res.status(400).json({ message: 'Category name is required' })
    const slug = slugify(req.body.slug || name)
    const category = await FaqCategory.create({
      name,
      slug,
      order: Number(req.body.order) || 0,
    })
    res.status(201).json({ category })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.put('/categories/:id', protect, adminOnly, async (req, res) => {
  try {
    const updates = {}
    if (req.body.name != null) updates.name = String(req.body.name).trim()
    if (req.body.slug != null) updates.slug = slugify(req.body.slug)
    else if (updates.name) updates.slug = slugify(updates.name)
    if (req.body.order != null) updates.order = Number(req.body.order) || 0

    const category = await FaqCategory.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    })
    if (!category) return res.status(404).json({ message: 'Category not found' })
    res.json({ category })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.delete('/categories/:id', protect, adminOnly, async (req, res) => {
  const category = await FaqCategory.findByIdAndDelete(req.params.id)
  if (!category) return res.status(404).json({ message: 'Category not found' })
  await Faq.updateMany({ category: category.slug }, { $set: { category: '' } })
  res.json({ message: 'Category deleted' })
})

router.get('/', async (req, res, next) => {
  if (req.query.all === '1') {
    return protect(req, res, () => adminOnly(req, res, next))
  }
  next()
}, async (req, res) => {
  const filter = req.query.all === '1' ? {} : { isPublished: true }
  if (req.query.category) filter.category = String(req.query.category)
  const faqs = await Faq.find(filter).sort({ order: 1, createdAt: -1 })
  res.json({ faqs })
})

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const faq = await Faq.create(req.body)
    res.status(201).json({ faq })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const faq = await Faq.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!faq) return res.status(404).json({ message: 'FAQ not found' })
    res.json({ faq })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.delete('/:id', protect, adminOnly, async (req, res) => {
  const faq = await Faq.findByIdAndDelete(req.params.id)
  if (!faq) return res.status(404).json({ message: 'FAQ not found' })
  res.json({ message: 'FAQ deleted' })
})

export default router
