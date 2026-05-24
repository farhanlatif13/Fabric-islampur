import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.get('/', authenticateToken, async (_req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('rfqs').orderBy('createdAt', 'desc').limit(50).get()
    const rfqs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ rfqs })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch RFQs' })
  }
})

router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const rfq = {
      ...req.body,
      buyerId: req.user!.uid,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('rfqs').add(rfq)
    res.status(201).json({ id: docRef.id, ...rfq })
  } catch (err) {
    res.status(500).json({ error: 'Failed to create RFQ' })
  }
})

router.post('/:rfqId/bids', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const bid = {
      ...req.body,
      sellerId: req.user!.uid,
      createdAt: new Date().toISOString(),
    }
    const rfqId = req.params.rfqId as string
    const docRef = await db.collection('rfqs').doc(rfqId).collection('bids').add(bid)
    res.status(201).json({ id: docRef.id, ...bid })
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit bid' })
  }
})

export { router as rfqRoutes }
