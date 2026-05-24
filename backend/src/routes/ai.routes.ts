import { Router, Response } from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth'

const router = Router()

router.use(authenticateToken)

router.post('/visual-search', async (req: AuthRequest, res: Response) => {
  try {
    res.json({
      results: [],
      message: 'AI visual search — implementation pending',
    })
  } catch (err) {
    res.status(500).json({ error: 'AI search failed' })
  }
})

router.post('/catalog', async (req: AuthRequest, res: Response) => {
  try {
    res.json({
      catalogResult: null,
      message: 'AI cataloging — implementation pending',
    })
  } catch (err) {
    res.status(500).json({ error: 'AI cataloging failed' })
  }
})

router.post('/price-suggestion', async (req: AuthRequest, res: Response) => {
  try {
    const { gsm, fabricType } = req.body
    res.json({
      suggestedPrice: gsm ? Math.round(gsm * 1.5) : 0,
      range: { min: gsm ? Math.round(gsm * 1.2) : 0, max: gsm ? Math.round(gsm * 1.8) : 0 },
      fabricType,
    })
  } catch (err) {
    res.status(500).json({ error: 'Price suggestion failed' })
  }
})

export { router as aiRoutes }
