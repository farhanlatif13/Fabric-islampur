import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'

router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, role, name } = req.body
    if (!email || !password || !role) {
      res.status(400).json({ error: 'Email, password, and role are required' })
      return
    }
    const token = jwt.sign({ uid: `user_${Date.now()}`, email, role }, JWT_SECRET, { expiresIn: '7d' })
    res.status(201).json({ token, user: { email, role, name } })
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' })
  }
})

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' })
      return
    }
    const token = jwt.sign({ uid: `user_${Date.now()}`, email, role: 'BUYER' }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { email, role: 'BUYER' } })
  } catch (err) {
    res.status(500).json({ error: 'Login failed' })
  }
})

router.post('/logout', (_req: Request, res: Response) => {
  res.json({ message: 'Logged out successfully' })
})

export { router as authRoutes }
