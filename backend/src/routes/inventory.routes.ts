import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.get('/', async (_req, res: Response) => {
  try {
    const snapshot = await db.collection('inventoryItems').orderBy('createdAt', 'desc').limit(50).get()
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ items })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch inventory' })
  }
})

router.get('/:id', async (req, res: Response) => {
  try {
    const id = req.params.id as string
    const doc = await db.collection('inventoryItems').doc(id).get()
    if (!doc.exists) {
      res.status(404).json({ error: 'Item not found' })
      return
    }
    res.json({ id: doc.id, ...doc.data() })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch item' })
  }
})

router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const item = {
      ...req.body,
      sellerId: req.user!.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const docRef = await db.collection('inventoryItems').add(item)
    res.status(201).json({ id: docRef.id, ...item })
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item' })
  }
})

router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string
    const docRef = db.collection('inventoryItems').doc(id)
    const doc = await docRef.get()
    if (!doc.exists) {
      res.status(404).json({ error: 'Item not found' })
      return
    }
    await docRef.update({ ...req.body, updatedAt: new Date().toISOString() })
    res.json({ id: req.params.id, message: 'Updated' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to update item' })
  }
})

router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string
    await db.collection('inventoryItems').doc(id).delete()
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item' })
  }
})

export { router as inventoryRoutes }
