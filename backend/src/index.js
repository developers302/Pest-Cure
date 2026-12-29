
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

import { connectDB } from './config/db.js'
import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import reviewRoutes from './routes/reviews.js'
import faqRoutes from './routes/faqs.js'
import orderRoutes from './routes/orders.js'
import submissionRoutes from './routes/submissions.js'
import blogRoutes, { removeDummyBlogs } from './routes/blogs.js'
import uploadRoutes from './routes/uploads.js'
import { BASE_POINT } from './utils/delivery.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 5000

// Allowed frontend origins (no trailing slash)
const allowedOrigins = [
  'https://pestcure.in',
  'https://www.pestcure.in',
  'https://amiable-orchid-pelican-69.hostingersite.com',
  'https://pest-cure.onrender.com',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'http://127.0.0.1:5175',
]

// CLIENT_URL and optional CLIENT_URLS (comma-separated) for extra frontends
function pushOrigin(raw) {
  const url = String(raw || '').trim().replace(/\/+$/, '')
  if (url && !allowedOrigins.includes(url)) allowedOrigins.push(url)
}

pushOrigin(process.env.CLIENT_URL)
if (process.env.CLIENT_URLS) {
  String(process.env.CLIENT_URLS)
    .split(',')
    .forEach(pushOrigin)
}

function isAllowedOrigin(origin) {
  if (!origin) return true
  return allowedOrigins.includes(origin.replace(/\/+$/, ''))
}

// Reflect requested headers so PIN header (x-submission-token) passes preflight
app.use((req, res, next) => {
  const origin = req.headers.origin
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.setHeader(
      'Access-Control-Allow-Methods',
      'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    )
    res.setHeader(
      'Access-Control-Allow-Headers',
      req.headers['access-control-request-headers'] ||
        'Content-Type, Authorization, X-Submission-Token',
    )
  } else if (origin) {
    console.error(`CORS blocked for origin: ${origin}`)
  }

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }
  next()
})

app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) return callback(null, true)
      return callback(new Error(`CORS blocked for origin: ${origin}`))
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Submission-Token',
      'x-submission-token',
    ],
    optionsSuccessStatus: 204,
  }),
)

// Body parser
app.use(express.json({ limit: '8mb' }))

app.use(express.urlencoded({ extended: true, limit: '8mb' }))

// Static uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    message: 'Pest Cure API is running',
    basePoint: BASE_POINT,
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/faqs', faqRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/submissions', submissionRoutes)
app.use('/api/blogs', blogRoutes)
app.use('/api/uploads', uploadRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: 'API route not found',
    path: req.originalUrl,
  })
})

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('Server Error:', err.message)

  res.status(500).json({
    message: err.message || 'Server error',
  })
})

// Start server
const startServer = async () => {
  try {
    await connectDB(process.env.MONGO_URI)
    await removeDummyBlogs()

    app.listen(PORT, () => {
      console.log(`Pest Cure API running on port ${PORT}`)
      console.log('Allowed frontend origins:', allowedOrigins)
    })
  } catch (error) {
    console.error('Failed to start Pest Cure API:', error)
    process.exit(1)
  }
}

startServer()
