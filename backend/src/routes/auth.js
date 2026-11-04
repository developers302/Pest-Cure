import { Router } from 'express'
import { User } from '../models/User.js'
import { protect, signToken, adminOnly } from '../middleware/auth.js'

const router = Router()

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }
    const exists = await User.findOne({ email: email.toLowerCase() })
    if (exists) return res.status(400).json({ message: 'Email already registered' })

    const user = await User.create({
      name,
      email,
      password,
      phone: phone || '',
      role: 'user',
    })
    const token = signToken(user)
    res.status(201).json({ token, user: user.toSafeJSON() })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Signup failed' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }
    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }
    const token = signToken(user)
    res.json({ token, user: user.toSafeJSON() })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Login failed' })
  }
})

router.get('/me', protect, (req, res) => {
  res.json({ user: req.user.toSafeJSON() })
})

router.post('/admins', protect, adminOnly, async (req, res) => {
  try {
    const { name, email, password, phone } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }
    const exists = await User.findOne({ email: email.toLowerCase() })
    if (exists) return res.status(400).json({ message: 'Email already registered' })

    const admin = await User.create({
      name,
      email,
      password,
      phone: phone || '',
      role: 'admin',
    })
    res.status(201).json({ user: admin.toSafeJSON() })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Could not create admin' })
  }
})

router.get('/admins', protect, adminOnly, async (_req, res) => {
  const admins = await User.find({ role: 'admin' }).sort({ createdAt: -1 })
  res.json({ admins: admins.map((a) => a.toSafeJSON()) })
})

export default router
