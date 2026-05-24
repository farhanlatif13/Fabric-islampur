import { Router, Response } from 'express'
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.use(authenticateToken)
router.use(requireRole(['ADMIN']))

// Admin user management
router.get('/users', async (_req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('users').limit(100).get()
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ users })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' })
  }
})

router.put('/users/:id/status', async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string
    await db.collection('users').doc(id).update({
      status: req.body.status,
      updatedAt: new Date().toISOString(),
    })
    res.json({ message: 'User status updated' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to update user status' })
  }
})

// Transaction logs
router.get('/transactions', async (_req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('payments').orderBy('createdAt', 'desc').limit(100).get()
    const transactions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ transactions })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch transactions' })
  }
})

// Support tickets
router.get('/tickets', async (_req: AuthRequest, res: Response) => {
  try {
    res.json({ tickets: [] })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tickets' })
  }
})

// Marketplace approvals
router.get('/approvals', async (_req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('inventoryItems')
      .where('status', '==', 'PENDING_APPROVAL')
      .limit(50)
      .get()
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ items })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch approvals' })
  }
})

router.put('/approvals/:id', async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string
    await db.collection('inventoryItems').doc(id).update({
      status: req.body.status,
      reviewedBy: req.user!.uid,
      reviewedAt: new Date().toISOString(),
    })
    res.json({ message: 'Approval status updated' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to update approval' })
  }
})

export { router as adminRoutes }
