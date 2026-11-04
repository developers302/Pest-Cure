import { Router } from 'express'
import { Faq } from '../models/Faq.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

router.get('/', async (req, res, next) => {
  if (req.query.all === '1') {
    return protect(req, res, () => adminOnly(req, res, next))
  }
  next()
}, async (req, res) => {
  const filter = req.query.all === '1' ? {} : { isPublished: true }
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
