import { Router } from 'express'
import { Product } from '../models/Product.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

router.get('/', async (req, res, next) => {
  if (req.query.all === '1') {
    return protect(req, res, () => adminOnly(req, res, next))
  }
  next()
}, async (req, res) => {
  try {
    const { q, category, all } = req.query
    const filter = {}
    if (all !== '1') filter.isActive = true
    if (category) filter.category = category
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
      ]
    }
    const products = await Product.find(filter).sort({ createdAt: -1 })
    res.json({ products })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:idOrSlug', async (req, res) => {
  try {
    const { idOrSlug } = req.params
    const product = await Product.findOne(
      idOrSlug.match(/^[0-9a-fA-F]{24}$/)
        ? { _id: idOrSlug }
        : { slug: idOrSlug },
    )
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ product })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const data = { ...req.body }
    if (!data.slug && data.name) data.slug = slugify(data.name)
    const product = await Product.create(data)
    res.status(201).json({ product })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const data = { ...req.body }
    if (data.name && !data.slug) data.slug = slugify(data.name)
    const product = await Product.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    })
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ product })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Product deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
