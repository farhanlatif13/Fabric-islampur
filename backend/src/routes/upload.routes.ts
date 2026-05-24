import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'

const router = Router()

router.use(authenticateToken)

router.post('/', async (_req: AuthRequest, res: Response) => {
  try {
    res.json({
      message: 'File upload endpoint — implementation pending (Firebase Storage)',
      url: null,
    })
  } catch (err) {
    res.status(500).json({ error: 'Upload failed' })
  }
})

export { router as uploadRoutes }
