import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.use(authenticateToken)

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('payments')
      .where('userId', '==', req.user!.uid)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get()
    const payments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ payments })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch payments' })
  }
})

router.post('/initiate', async (req: AuthRequest, res: Response) => {
  try {
    const payment = {
      userId: req.user!.uid,
      amount: req.body.amount,
      method: req.body.method || 'bkash',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('payments').add(payment)
    res.status(201).json({ id: docRef.id, ...payment })
  } catch (err) {
    res.status(500).json({ error: 'Payment initiation failed' })
  }
})

export { router as paymentRoutes }
