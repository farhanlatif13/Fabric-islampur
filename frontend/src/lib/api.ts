const API_BASE = import.meta.env.VITE_API_URL || '/api/v1'

function getToken(): string | null {
  return localStorage.getItem('fl_token')
}

export function setToken(token: string): void {
  localStorage.setItem('fl_token', token)
}

export function clearToken(): void {
  localStorage.removeItem('fl_token')
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  })

  if (res.status === 401 && !path.startsWith('/auth/')) {
    clearToken()
    localStorage.removeItem('fl_user')
    window.location.href = '/login'
    throw new Error('Session expired')
  }

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`)
  }

  return data as T
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  put: <T>(path: string, body: unknown) =>
    request<T>(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: <T>(path: string) =>
    request<T>(path, { method: 'DELETE' }),
}
