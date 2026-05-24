import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { db } from '../index'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'

router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, role, name } = req.body
    if (!email || !password || !role) {
      res.status(400).json({ error: 'Email, password, and role are required' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Invalid email format' })
      return
    }
    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters' })
      return
    }
    const validRoles = ['BUYER', 'SELLER']
    if (!validRoles.includes(role)) {
      res.status(400).json({ error: 'Invalid role. Must be BUYER or SELLER' })
      return
    }

    const existing = await db.collection('users').where('email', '==', email).limit(1).get()
    if (!existing.empty) {
      res.status(409).json({ error: 'Email already registered' })
      return
    }

    const hashedPassword = await bcrypt.hash(password, 12)
    const uid = `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    const userData = {
      uid,
      email: email.toLowerCase().trim(),
      name: name?.trim() || '',
      role,
      hashedPassword,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    await db.collection('users').doc(uid).set(userData)

    const token = jwt.sign({ uid, email: userData.email, role }, JWT_SECRET, { expiresIn: '7d' })
    res.status(201).json({
      token,
      user: { uid, email: userData.email, role, name: userData.name },
    })
  } catch (err) {
    console.error('Registration error:', err)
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

    const snapshot = await db.collection('users')
      .where('email', '==', email.toLowerCase().trim())
      .limit(1)
      .get()

    if (snapshot.empty) {
      res.status(401).json({ error: 'Invalid email or password' })
      return
    }

    const userDoc = snapshot.docs[0]
    const userData = userDoc.data()

    if (userData.status === 'SUSPENDED') {
      res.status(403).json({ error: 'Account suspended. Contact support.' })
      return
    }

    const valid = await bcrypt.compare(password, userData.hashedPassword)
    if (!valid) {
      res.status(401).json({ error: 'Invalid email or password' })
      return
    }

    const token = jwt.sign(
      { uid: userData.uid, email: userData.email, role: userData.role },
      JWT_SECRET,
      { expiresIn: '7d' },
    )

    await db.collection('users').doc(userDoc.id).update({
      lastLogin: new Date().toISOString(),
    })

    res.json({
      token,
      user: {
        uid: userData.uid,
        email: userData.email,
        role: userData.role,
        name: userData.name,
      },
    })
  } catch (err) {
    console.error('Login error:', err)
    res.status(500).json({ error: 'Login failed' })
  }
})

router.post('/logout', (_req: Request, res: Response) => {
  res.json({ message: 'Logged out successfully' })
})

export { router as authRoutes }
