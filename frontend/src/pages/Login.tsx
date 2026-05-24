import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<'BUYER' | 'SELLER' | 'ADMIN'>('BUYER')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (role === 'ADMIN') navigate('/admin')
    else if (role === 'SELLER') navigate('/seller-dashboard')
    else navigate('/buyer-dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[var(--sb-bg)]">
      {/* Ambient glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[var(--sb-green)] opacity-[0.06] blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500 opacity-[0.05] blur-[120px]" />

      <div className="sb-card w-full max-w-md mx-4 p-8 relative z-10">
        {/* Logo */}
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

        {/* Demo role selector */}
        <div className="flex justify-center gap-2 mb-6">
          {(['BUYER', 'SELLER', 'ADMIN'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`sb-role-pill cursor-pointer transition-colors ${
                role === r ? 'bg-[rgba(62,207,142,0.16)]' : ''
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="sb-label block mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="sb-input"
            />
          </div>
          <div>
            <label className="sb-label block mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="sb-input pr-10"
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

          <button type="submit" className="sb-btn-primary w-full mt-2">
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <a href="#" className="text-sm text-[var(--sb-green-link)] hover:underline">
            Forgot password?
          </a>
        </div>
        <p className="mt-4 text-center text-sm text-[var(--sb-text-muted)]">
          Don&apos;t have an account?{' '}
          <a href="#" className="text-[var(--sb-green-link)] hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  )
}
