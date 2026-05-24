import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { api, setToken, clearToken } from '../lib/api'

export interface User {
  uid: string
  email: string
  role: 'BUYER' | 'SELLER' | 'ADMIN'
  name?: string
}

interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, role: string, name: string) => Promise<void>
  logout: () => void
  clearError: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthResponse {
  token: string
  user: User
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    const stored = localStorage.getItem('fl_user')
    const token = localStorage.getItem('fl_token')
    if (stored && token) {
      try {
        setState({ user: JSON.parse(stored), loading: false, error: null })
      } catch {
        clearToken()
        localStorage.removeItem('fl_user')
        setState({ user: null, loading: false, error: null })
      }
    } else {
      setState({ user: null, loading: false, error: null })
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const data = await api.post<AuthResponse>('/auth/login', { email, password })
      setToken(data.token)
      localStorage.setItem('fl_user', JSON.stringify(data.user))
      setState({ user: data.user, loading: false, error: null })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed'
      setState((s) => ({ ...s, loading: false, error: message }))
      throw err
    }
  }, [])

  const register = useCallback(async (email: string, password: string, role: string, name: string) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const data = await api.post<AuthResponse>('/auth/register', { email, password, role, name })
      setToken(data.token)
      localStorage.setItem('fl_user', JSON.stringify(data.user))
      setState({ user: data.user, loading: false, error: null })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed'
      setState((s) => ({ ...s, loading: false, error: message }))
      throw err
    }
  }, [])

  const logout = useCallback(() => {
    clearToken()
    localStorage.removeItem('fl_user')
    setState({ user: null, loading: false, error: null })
  }, [])

  const clearError = useCallback(() => {
    setState((s) => ({ ...s, error: null }))
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
