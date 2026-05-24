import { Router, Response } from 'express'
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.use(authenticateToken)
router.use(requireRole(['SELLER', 'ADMIN']))

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('clients')
      .where('sellerId', '==', req.user!.uid)
      .orderBy('createdAt', 'desc')
      .get()
    const clients = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ clients })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch clients' })
  }
})

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const client = {
      ...req.body,
      sellerId: req.user!.uid,
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('clients').add(client)
    res.status(201).json({ id: docRef.id, ...client })
  } catch (err) {
    res.status(500).json({ error: 'Failed to create client' })
  }
})

export { router as clientRoutes }
