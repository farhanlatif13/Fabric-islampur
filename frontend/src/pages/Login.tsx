import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { showToast } from '../components/Toast'

export default function Login() {
  const navigate = useNavigate()
  const { login, user } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  if (user) {
    const dest =
      user.role === 'ADMIN' ? '/admin' : user.role === 'SELLER' ? '/seller-dashboard' : '/buyer-dashboard'
    navigate(dest, { replace: true })
  }

  const validate = (): boolean => {
    if (!email.trim()) {
      setFormError('Email is required')
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Enter a valid email address')
      return false
    }
    if (!password) {
      setFormError('Password is required')
      return false
    }
    if (password.length < 6) {
      setFormError('Password must be at least 6 characters')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    setSubmitting(true)
    try {
      await login(email, password)
      showToast('success', 'Signed in successfully')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed'
      setFormError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[var(--sb-bg)]">
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[var(--sb-green)] opacity-[0.06] blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500 opacity-[0.05] blur-[120px]" />

      <div className="sb-card w-full max-w-md mx-4 p-8 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[var(--sb-green)] flex items-center justify-center text-black font-semibold">
            FL
          </div>
          <span className="text-xl text-[var(--sb-text)]">Fabricloop</span>
        </div>

        <h1 className="text-2xl text-center mb-2 text-[var(--sb-text)]" style={{ letterSpacing: '-0.16px' }}>
          Welcome back
        </h1>
        <p className="text-center text-[var(--sb-text-secondary)] text-sm mb-6">
          Sign in to your Fabricloop account
        </p>

        {formError && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="sb-label block mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setFormError('') }}
              placeholder="you@example.com"
              className="sb-input"
              disabled={submitting}
              autoComplete="email"
            />
          </div>
          <div>
            <label className="sb-label block mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setFormError('') }}
                placeholder="••••••••"
                className="sb-input pr-10"
                disabled={submitting}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--sb-text-muted)]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button type="submit" className="sb-btn-primary w-full mt-2" disabled={submitting}>
            {submitting ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--sb-text-muted)]">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-[var(--sb-green-link)] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
