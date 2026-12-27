import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react'
import Wordmark from '../../components/Wordmark'
import {
  DEMO_ADMIN_CREDENTIALS,
  useAdminAuth,
} from '../../context/AdminAuthContext'

export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = location.state?.from || '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('Please enter both your admin email and password.')
      return
    }
    const result = login(email, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(redirectTo, { replace: true })
  }

  const fillDemoCredentials = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email)
    setPassword(DEMO_ADMIN_CREDENTIALS.password)
    setError('')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 py-12 text-cocoa">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <Wordmark to="/" size="lg" />
          </div>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-cocoa-muted">
            Admin Dashboard Access
          </p>
        </div>

        <div className="rounded-3xl border border-cocoa/12 bg-white p-7 shadow-[var(--shadow-bakery)] sm:p-9">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blush/70 text-cocoa">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-cocoa">
                Sign in to Admin
              </h1>
              <p className="text-xs text-cocoa-muted">
                Restricted to store administrators only.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-semibold text-cocoa"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                placeholder="admin@littlewhisk.demo"
                className="mt-1.5 h-12 w-full rounded-xl border border-cocoa/22 bg-white px-4 text-sm text-cocoa placeholder:text-cocoa-muted focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/60"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-cocoa"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="Enter admin password"
                  className="h-12 w-full rounded-xl border border-cocoa/22 bg-white pl-4 pr-11 text-sm text-cocoa placeholder:text-cocoa-muted focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-cocoa-muted hover:bg-blush/45 hover:text-cocoa cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-berry-error/35 bg-berry-bg p-3.5 text-xs font-medium text-berry-error"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-cocoa px-6 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep cursor-pointer"
            >
              Sign In to Dashboard
            </button>
          </form>

          {/* Clearly Labeled Demo Credentials Box */}
          <div className="mt-6 rounded-2xl border border-rose/80 bg-blush/40 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Demo Prototype Credentials
              </span>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="text-xs font-semibold text-cocoa underline decoration-cocoa/40 underline-offset-2 hover:text-cocoa-deep cursor-pointer"
              >
                Autofill
              </button>
            </div>
            <div className="mt-2 space-y-1 text-xs text-cocoa/90 font-mono">
              <p>Email: {DEMO_ADMIN_CREDENTIALS.email}</p>
              <p>Password: {DEMO_ADMIN_CREDENTIALS.password}</p>
            </div>
            <p className="mt-2 text-[11px] text-cocoa-muted">
              Client-side demo login only. Real Spring Security authentication
              will be connected with the backend.
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cocoa/80 hover:text-cocoa"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Storefront</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
