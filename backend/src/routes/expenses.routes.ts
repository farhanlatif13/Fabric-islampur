import { Router, Response } from 'express'
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.use(authenticateToken)
router.use(requireRole(['SELLER', 'ADMIN']))

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('expenses')
      .where('sellerId', '==', req.user!.uid)
      .orderBy('date', 'desc')
      .get()
    const expenses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ expenses })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch expenses' })
  }
})

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const expense = {
      ...req.body,
      sellerId: req.user!.uid,
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('expenses').add(expense)
    res.status(201).json({ id: docRef.id, ...expense })
  } catch (err) {
    res.status(500).json({ error: 'Failed to create expense' })
  }
})

export { router as expensesRoutes }
