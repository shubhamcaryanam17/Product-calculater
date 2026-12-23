import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, ShieldAlert } from 'lucide-react'
import Logo from '../components/Logo'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'

export default function AdminLoginPage() {
  const { loginAdmin, isAuthenticated, adminCreds } = useAppData()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Please enter both admin email and password.')
      return
    }
    const res = loginAdmin(email, password, rememberMe)
    if (!res.ok) {
      setError(res.error)
      return
    }
    showToast('Welcome to the Admin Dashboard!', 'success')
    navigate(from, { replace: true })
  }

  const fillDemo = () => {
    setEmail(adminCreds?.email || 'admin@productcalculater.com')
    setPassword(adminCreds?.passwordHash || 'Admin@123')
    setError('')
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative max-w-md w-full mx-auto">
        <div className="text-center mb-6">
          <div className="inline-flex justify-center mb-3">
            <Logo variant="light" size="lg" />
          </div>
          <p className="text-sm text-slate-400">Admin Console Sign In</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="h-1.5 bg-orange-500" />
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-orange-400">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-slate-900">Admin Login</h1>
                <p className="text-xs text-slate-500">Restricted to administrators only</p>
              </div>
            </div>

            {error && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Admin Email
                </label>
                <input
                  type="email"
                  autoComplete="username"
                  placeholder="admin@productcalculater.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-orange-500 focus:ring-orange-400 accent-orange-500"
                  />
                  Remember Me
                </label>
                <button
                  type="button"
                  onClick={fillDemo}
                  className="text-xs font-semibold text-orange-600 hover:text-orange-700 cursor-pointer"
                >
                  Auto-fill Demo Credentials
                </button>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-600 transition-colors cursor-pointer"
              >
                Login to Dashboard
              </button>
            </form>

            {/* Documented Demo Credentials */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 space-y-1.5">
              <div className="font-bold text-slate-900">Documented Demo Admin Credentials</div>
              <div>
                Email: <code className="font-mono text-slate-900 bg-white px-1.5 py-0.5 rounded border border-slate-200">admin@productcalculater.com</code>
              </div>
              <div>
                Default Password: <code className="font-mono text-slate-900 bg-white px-1.5 py-0.5 rounded border border-slate-200">Admin@123</code>
              </div>
              <div className="pt-1.5 flex items-start gap-1.5 text-[11px] text-amber-800 border-t border-slate-200 mt-2">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Frontend-only demo authentication stored in LocalStorage. Does not provide production security.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  )
}
