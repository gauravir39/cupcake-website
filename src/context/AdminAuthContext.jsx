import { createContext, useContext, useState } from 'react'

const AdminAuthContext = createContext(null)
const ADMIN_SESSION_KEY = 'tlw_admin_demo_session_v1'

// Temporary prototype demo credentials.
// Replace with Spring Security backend authentication in production.
export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@littlewhisk.demo',
  password: 'whisk-demo-admin',
  name: 'Bakery Admin',
  role: 'Store Administrator',
}

export function verifyDemoAdminCredentials(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase()
  const cleanPassword = String(password || '')
  return (
    cleanEmail === DEMO_ADMIN_CREDENTIALS.email &&
    cleanPassword === DEMO_ADMIN_CREDENTIALS.password
  )
}

function loadInitialSession() {
  try {
    const raw = window.sessionStorage.getItem(ADMIN_SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || !parsed.email) return null
    return parsed
  } catch {
    return null
  }
}

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(loadInitialSession)

  const login = (email, password) => {
    if (!verifyDemoAdminCredentials(email, password)) {
      return {
        ok: false,
        error: 'Invalid admin email or password. Use the demo credentials shown below.',
      }
    }

    const session = {
      email: DEMO_ADMIN_CREDENTIALS.email,
      name: DEMO_ADMIN_CREDENTIALS.name,
      role: DEMO_ADMIN_CREDENTIALS.role,
      mode: 'DEMO',
      signedInAt: new Date().toISOString(),
    }

    setAdmin(session)
    try {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
    } catch {
      // Ignore storage errors
    }
    return { ok: true, admin: session }
  }

  const logout = () => {
    setAdmin(null)
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
    } catch {
      // Ignore storage errors
    }
  }

  const value = {
    admin,
    isAuthenticated: Boolean(admin),
    login,
    logout,
  }

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider')
  }
  return ctx
}
