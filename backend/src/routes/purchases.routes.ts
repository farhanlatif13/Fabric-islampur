import { Router, Response } from 'express'
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.use(authenticateToken)
router.use(requireRole(['SELLER', 'ADMIN']))

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('purchases')
      .where('sellerId', '==', req.user!.uid)
      .orderBy('date', 'desc')
      .get()
    const purchases = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ purchases })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch purchases' })
  }
})

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const purchase = {
      ...req.body,
      sellerId: req.user!.uid,
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('purchases').add(purchase)
    res.status(201).json({ id: docRef.id, ...purchase })
  } catch (err) {
    res.status(500).json({ error: 'Failed to create purchase' })
  }
})

export { router as purchasesRoutes }
