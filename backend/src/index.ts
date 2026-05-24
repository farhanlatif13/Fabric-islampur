import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import * as functions from 'firebase-functions'
import { initializeApp, cert, ServiceAccount } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import pino from 'pino'

import { authRoutes } from './routes/auth.routes'
import { inventoryRoutes } from './routes/inventory.routes'
import { orderRoutes } from './routes/order.routes'
import { rfqRoutes } from './routes/rfqs.routes'
import { clientRoutes } from './routes/client.routes'
import { aiRoutes } from './routes/ai.routes'
import { subscriptionRoutes } from './routes/subscription.routes'
import { paymentRoutes } from './routes/payment.routes'
import { adminRoutes } from './routes/admin.routes'
import { partnerRoutes } from './routes/partner.routes'
import { watchlistRoutes } from './routes/watchlist.routes'
import { expensesRoutes } from './routes/expenses.routes'
import { purchasesRoutes } from './routes/purchases.routes'
import { uploadRoutes } from './routes/upload.routes'

const logger = pino({ level: process.env.LOG_LEVEL || 'info' })

// Initialize Firebase Admin
try {
  const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS
  if (serviceAccountPath) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const serviceAccount = require(serviceAccountPath) as ServiceAccount
    initializeApp({ credential: cert(serviceAccount) })
  } else {
    initializeApp()
  }
} catch {
  logger.warn('Firebase Admin already initialized or no credentials found')
}

export const db = getFirestore()

const app = express()

// Security middleware
app.use(helmet())
app.use(cors({
  origin: [
    'https://fabricloop.com',
    'https://fabricloopbd.com',
    /^http:\/\/localhost:\d+$/,
  ],
  credentials: true,
}))
app.use(express.json({ limit: '10mb' }))

// General rate limiter
const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
})
app.use('/api/', generalLimiter)

// Rate limiters per module
const authLimiter = rateLimit({ windowMs: 60 * 1000, max: 15 })
const paymentLimiter = rateLimit({ windowMs: 10 * 60 * 1000, max: 10 })
const subscriptionLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 })
const aiLimiter = rateLimit({ windowMs: 60 * 1000, max: 30 })
const partnerLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 3 })

// Health check
app.get('/healthz', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Routes
app.use('/api/v1/auth', authLimiter, authRoutes)
app.use('/api/v1/inventory', inventoryRoutes)
app.use('/api/v1/orders', orderRoutes)
app.use('/api/v1/rfqs', rfqRoutes)
app.use('/api/v1/clients', clientRoutes)
app.use('/api/v1/ai', aiLimiter, aiRoutes)
app.use('/api/v1/subscriptions', subscriptionLimiter, subscriptionRoutes)
app.use('/api/v1/payments', paymentLimiter, paymentRoutes)
app.use('/api/v1/admin', adminRoutes)
app.use('/api/v1/partners', partnerLimiter, partnerRoutes)
app.use('/api/v1/watchlist', watchlistRoutes)
app.use('/api/v1/expenses', expensesRoutes)
app.use('/api/v1/purchases', purchasesRoutes)
app.use('/api/v1/upload', uploadRoutes)

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Global error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error({ err }, 'Unhandled error')
  res.status(500).json({ error: 'Internal server error' })
})

// Local dev server
const PORT = parseInt(process.env.PORT || '4000', 10)
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    logger.info(`Backend running on http://localhost:${PORT}`)
  })
}

// Firebase Functions export
export const api = functions.https.onRequest(app)
