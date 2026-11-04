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
import { BASE_POINT } from './utils/delivery.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 5000

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true,
  }),
)
app.use(express.json({ limit: '5mb' }))
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, basePoint: BASE_POINT })
})

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/faqs', faqRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/submissions', submissionRoutes)

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ message: err.message || 'Server error' })
})

await connectDB(process.env.MONGO_URI)
app.listen(PORT, () => {
  console.log(`Pestcure API running on http://localhost:${PORT}`)
})
