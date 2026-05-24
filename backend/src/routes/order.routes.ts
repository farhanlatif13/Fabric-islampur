import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { db } from '../index'

const router = Router()

router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const snapshot = await db.collection('orders')
      .where('buyerId', '==', req.user!.uid)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get()
    const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    res.json({ orders })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' })
  }
})

router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const order = {
      ...req.body,
      buyerId: req.user!.uid,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('orders').add(order)
    res.status(201).json({ id: docRef.id, ...order })
  } catch (err) {
    res.status(500).json({ error: 'Failed to create order' })
  }
})

router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string
    await db.collection('orders').doc(id).update({
      ...req.body,
      updatedAt: new Date().toISOString(),
    })
    res.json({ message: 'Order updated' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order' })
  }
})

export { router as orderRoutes }
