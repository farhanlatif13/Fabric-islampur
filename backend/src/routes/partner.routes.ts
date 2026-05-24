import { Router, Response } from 'express'
import { db } from '../index'

const router = Router()

router.post('/apply', async (req, res: Response) => {
  try {
    const application = {
      ...req.body,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    }
    const docRef = await db.collection('partnerApplications').add(application)
    res.status(201).json({ id: docRef.id, message: 'Application submitted' })
  } catch (err) {
    res.status(500).json({ error: 'Application submission failed' })
  }
})

router.get('/status/:id', async (req, res: Response) => {
  try {
    const id = req.params.id as string
    const doc = await db.collection('partnerApplications').doc(id).get()
    if (!doc.exists) {
      res.status(404).json({ error: 'Application not found' })
      return
    }
    res.json({ id: doc.id, status: doc.data()?.status })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch status' })
  }
})

export { router as partnerRoutes }
