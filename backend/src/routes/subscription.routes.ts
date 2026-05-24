import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.use(authenticateToken)

router.get('/plans', async (_req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('plans').get()
    const plans = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ plans })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch plans' })
  }
})

router.get('/my', async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('subscriptions')
      .where('userId', '==', req.user!.uid)
      .where('status', '==', 'ACTIVE')
      .orderBy('endDate', 'desc')
      .limit(1)
      .get()
    const sub = snapshot.docs[0] ? { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } : null
    res.json({ subscription: sub })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch subscription' })
  }
})

router.post('/subscribe', async (req: AuthRequest, res: Response) => {
  try {
    const sub = {
      userId: req.user!.uid,
      planId: req.body.planId,
      status: 'ACTIVE',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    }
    const docRef = await db.collection('subscriptions').add(sub)
    res.status(201).json({ id: docRef.id, ...sub })
  } catch (err) {
    res.status(500).json({ error: 'Subscription failed' })
  }
})

export { router as subscriptionRoutes }
