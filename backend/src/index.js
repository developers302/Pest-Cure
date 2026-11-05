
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
import blogRoutes from './routes/blogs.js'
import { BASE_POINT } from './utils/delivery.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 5000

// Allowed frontend origins
const allowedOrigins = [
  'https://pest-cure.onrender.com',
  'http://localhost:5173',
]

// Normalize CLIENT_URL and add it to allowed origins
if (process.env.CLIENT_URL) {
  const clientUrl = process.env.CLIENT_URL.trim().replace(/\/+$/, '')

  if (!allowedOrigins.includes(clientUrl)) {
    allowedOrigins.push(clientUrl)
  }
}

// Shared CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests without origin (server-to-server / health checks)
    if (!origin) {
      return callback(null, true)
    }

    const normalizedOrigin = origin.replace(/\/+$/, '')

    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true)
    }

    console.error(`CORS blocked for origin: ${origin}`)
    return callback(new Error(`CORS blocked for origin: ${origin}`))
  },

  credentials: true,

  methods: [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS',
  ],

  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Submission-Token',
  ],

  optionsSuccessStatus: 204,
}

// Apply CORS before all routes
app.use(cors(corsOptions))

// Handle preflight requests
app.options(/.*/, cors(corsOptions))

// Body parser
app.use(express.json({ limit: '5mb' }))

app.use(express.urlencoded({ extended: true, limit: '5mb' }))

// Static uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    message: 'Pestcure API is running',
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

    app.listen(PORT, () => {
      console.log(`Pestcure API running on port ${PORT}`)
      console.log('Allowed frontend origins:', allowedOrigins)
    })
  } catch (error) {
    console.error('Failed to start Pestcure API:', error)
    process.exit(1)
  }
}

startServer()
