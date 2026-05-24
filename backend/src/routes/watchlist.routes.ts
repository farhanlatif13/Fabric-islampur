import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.use(authenticateToken)

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('watchlist')
      .where('buyerId', '==', req.user!.uid)
      .orderBy('createdAt', 'desc')
      .get()
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ watchlist: items })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch watchlist' })
  }
})

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const item = {
      buyerId: req.user!.uid,
      itemId: req.body.itemId,
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('watchlist').add(item)
    res.status(201).json({ id: docRef.id, ...item })
  } catch (err) {
    res.status(500).json({ error: 'Failed to add to watchlist' })
  }
})

router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string
    await db.collection('watchlist').doc(id).delete()
    res.json({ message: 'Removed from watchlist' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove from watchlist' })
  }
})

export { router as watchlistRoutes }
