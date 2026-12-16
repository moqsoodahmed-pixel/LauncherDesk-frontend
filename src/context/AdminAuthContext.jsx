import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { fetchApi, getApiBase } from '../config/api'

const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const [token, setToken]   = useState(() => localStorage.getItem('ld_admin_token') || null)
  const [user,  setUser]    = useState(() => { try { return JSON.parse(localStorage.getItem('ld_admin_user')) } catch { return null } })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (username, password) => {
    setLoading(true)
    setError('')
    // Map username → email (admin username "moqsood" → stored email)
    const email = username === 'moqsood' ? 'moqsood@launcherdesk.com' : username
    try {
      const res  = await fetchApi('/auth/login', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.message || 'Invalid credentials')
      if (!['admin', 'ADMIN', 'SUPER_ADMIN', 'super_admin'].includes(data.user?.role)) {
        throw new Error('Access denied — admin only')
      }
      const resolvedToken = data.accessToken || data.token
      localStorage.setItem('ld_admin_token', resolvedToken)
      localStorage.setItem('ld_admin_user',  JSON.stringify(data.user))
      localStorage.setItem('ld_admin_data',  JSON.stringify(data.user))
      localStorage.setItem('portal_access_token', resolvedToken)
      localStorage.setItem('portal_user', JSON.stringify(data.user))
      if (data.refreshToken) {
        localStorage.setItem('portal_refresh_token', data.refreshToken)
      }
      setToken(resolvedToken)
      setUser(data.user)
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  // Session opened by the unified login (/user/login) — no second login needed.
  const loginWithToken = useCallback((newToken, userData) => {
    localStorage.setItem('ld_admin_token', newToken)
    localStorage.setItem('ld_admin_user',  JSON.stringify(userData))
    localStorage.setItem('ld_admin_data',  JSON.stringify(userData))
    localStorage.setItem('portal_access_token', newToken)
    localStorage.setItem('portal_user', JSON.stringify(userData))
    setToken(newToken)
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('ld_admin_token')
    localStorage.removeItem('ld_admin_user')
    localStorage.removeItem('ld_admin_data')
    localStorage.removeItem('portal_access_token')
    localStorage.removeItem('portal_user')
    setToken(null)
    setUser(null)
  }, [])

  useEffect(() => {
    const onExpired = () => {
      if (!localStorage.getItem('ld_admin_token')) {
        setToken(null)
        setUser(null)
      }
    }
    window.addEventListener('portal:session-expired', onExpired)
    return () => window.removeEventListener('portal:session-expired', onExpired)
  }, [])

  /* Authenticated fetch helper */
  const apiFetch = useCallback(async (path, opts = {}) => {
    const res = await fetch(`${getApiBase()}${path}`, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        Authorization:  `Bearer ${token}`,
        ...(opts.headers || {}),
      },
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.message || 'API error')
    return data
  }, [token])

  return (
    <AdminAuthContext.Provider value={{ token, user, login, loginWithToken, logout, apiFetch, error, loading, isLoggedIn: !!token }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export const useAdminAuth = () => useContext(AdminAuthContext)
