import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

export function signToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' },
  )
}

export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) {
      return res.status(401).json({ message: 'Login required' })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)
    if (!user) return res.status(401).json({ message: 'User not found' })
    req.user = user
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) return next()
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)
    if (user) req.user = user
  } catch {
    // Guest checkout continues without a session
  }
  next()
}

export function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access only' })
  }
  next()
}

/** Short-lived token issued only after the admin's submissions PIN matches. */
export function requireSubmissionPin(req, res, next) {
  try {
    const token = req.headers['x-submission-token']
    if (!token) {
      return res.status(403).json({
        message: 'Enter your submissions PIN',
        code: 'PIN_REQUIRED',
      })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (
      decoded.scope !== 'submissions' ||
      String(decoded.id) !== String(req.user._id)
    ) {
      return res.status(403).json({
        message: 'Enter your submissions PIN',
        code: 'PIN_REQUIRED',
      })
    }
    next()
  } catch {
    return res.status(403).json({
      message: 'PIN session expired. Enter it again.',
      code: 'PIN_REQUIRED',
    })
  }
}
