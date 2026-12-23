import { Router } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { Submission } from '../models/Submission.js'
import { protect, adminOnly, requireSubmissionPin } from '../middleware/auth.js'
import {
  buildCareerAttachments,
  sendNotification,
} from '../utils/mail.js'

const CAREER_EMAIL = 'hrhead@pest-cure.com'

const router = Router()

router.post('/', async (req, res) => {
  try {
    const { type, source, name, email, phone, message, meta } = req.body
    if (!name && !email && !phone) {
      return res.status(400).json({ message: 'Please fill required fields' })
    }
    if (phone && !/^\d{10}$/.test(String(phone).replace(/\D/g, '').slice(-10)) && phone.length < 10) {
      return res.status(400).json({ message: 'Enter a valid 10-digit phone number' })
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Enter a valid email address' })
    }

    const isCareer = type === 'career'
    const adminEmail = process.env.NOTIFY_EMAIL || 'info@pest-cure.com'
    const metaSafe = { ...(meta || {}) }
    // Keep resume out of the plain-text dump; attach the file instead.
    const resumeName = metaSafe.resumeName
    delete metaSafe.resumeData

    // Always email Pest Cure® — career → HR (+ admin CC), others → info@
    sendNotification({
      subject: isCareer
        ? `Pest Cure® career application: ${metaSafe.role || name || 'Applicant'}`
        : `Pest Cure® form: ${type || 'enquiry'}`,
      to: isCareer ? CAREER_EMAIL : adminEmail,
      cc: isCareer ? adminEmail : undefined,
      text: [
        `Type: ${type || 'other'}`,
        `Source: ${source || ''}`,
        `Name: ${name || ''}`,
        `Email: ${email || ''}`,
        `Phone: ${String(phone || '').replace(/\D/g, '').slice(-10)}`,
        `Message: ${message || ''}`,
        resumeName ? `Resume: ${resumeName}` : '',
        `Details: ${JSON.stringify(metaSafe)}`,
      ]
        .filter(Boolean)
        .join('\n'),
      attachments: isCareer ? buildCareerAttachments(meta || {}) : undefined,
    })

    const submission = await Submission.create({
      type: type || 'other',
      source: source || '',
      name: name || '',
      email: email || '',
      phone: String(phone || '').replace(/\D/g, '').slice(-10),
      message: message || '',
      meta: meta || {},
    })
    res.status(201).json({ submission, message: 'Submitted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/unlock', protect, adminOnly, async (req, res) => {
  const pin = String(req.body.pin || '').trim()
  if (!req.user.submissionPin) {
    return res.status(403).json({
      message:
        'No submissions PIN is set for this admin. A senior admin must assign a PIN before this ID can open form data.',
      code: 'PIN_NOT_SET',
    })
  }
  const ok = pin && (await bcrypt.compare(pin, req.user.submissionPin))
  if (!ok) {
    return res.status(401).json({ message: 'Incorrect PIN' })
  }
  const token = jwt.sign(
    { id: req.user._id, scope: 'submissions' },
    process.env.JWT_SECRET,
    { expiresIn: '30m' },
  )
  res.json({ token })
})

router.get('/', protect, adminOnly, requireSubmissionPin, async (req, res) => {
  const filter = {}
  if (req.query.type) filter.type = req.query.type
  if (req.query.status) filter.status = req.query.status
  if (req.query.q) {
    const q = req.query.q
    filter.$or = [
      { name: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } },
      { phone: { $regex: q, $options: 'i' } },
      { message: { $regex: q, $options: 'i' } },
    ]
  }
  const submissions = await Submission.find(filter).sort({ createdAt: -1 })
  res.json({ submissions })
})

router.patch('/:id', protect, adminOnly, requireSubmissionPin, async (req, res) => {
  const submission = await Submission.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true },
  )
  if (!submission) return res.status(404).json({ message: 'Not found' })
  res.json({ submission })
})

router.delete('/:id', protect, adminOnly, requireSubmissionPin, async (req, res) => {
  const submission = await Submission.findByIdAndDelete(req.params.id)
  if (!submission) return res.status(404).json({ message: 'Not found' })
  res.json({ message: 'Deleted' })
})

export default router
