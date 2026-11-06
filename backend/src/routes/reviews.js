import { Router } from 'express'
import { Review } from '../models/Review.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

router.get('/', async (req, res, next) => {
  if (req.query.all === '1') {
    return protect(req, res, () => adminOnly(req, res, next))
  }
  next()
}, async (req, res) => {
  try {
    const filter = req.query.all === '1' ? {} : { isPublished: true }
    const reviews = await Review.find(filter).sort({ createdAt: -1 })
    res.json({ reviews })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, role, rating, comment, location, isPublished, reply } = req.body
    if (!name || !rating || !comment) {
      return res.status(400).json({ message: 'Name, rating and comment are required' })
    }
    const review = await Review.create({
      name,
      role: role || 'Customer',
      rating,
      comment,
      location: location || '',
      reply: Number(rating) <= 2 ? reply || '' : '',
      isPublished: isPublished !== false,
      createdBy: req.user._id,
    })
    res.status(201).json({ review })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!review) return res.status(404).json({ message: 'Review not found' })
    res.json({ review })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)
    if (!review) return res.status(404).json({ message: 'Review not found' })
    res.json({ message: 'Review deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
