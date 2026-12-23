import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Lock, Mail, Menu, Phone, ShieldAlert, X } from 'lucide-react'
import Logo from '../components/Logo'
import { useAppData } from '../hooks/useAppData'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
]

export default function PublicLayout() {
  const { settings, categories } = useAppData()
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeCategories = categories.filter((c) => c.active)

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <Logo subtitle />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              <Lock className="h-3.5 w-3.5 text-orange-400" />
              Admin Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5 shadow-lg">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                    isActive ? 'bg-orange-50 text-orange-600' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-slate-100">
              <Link
                to="/admin/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Lock className="h-4 w-4 text-orange-400" />
                Admin Login
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Page Body */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <Logo variant="light" />
              <p className="text-sm text-slate-400 leading-relaxed">
                {settings.tagline}. Instant frontend-powered fair market value estimation for five essential product categories.
              </p>
              <div className="flex items-start gap-2 rounded-lg bg-slate-800/80 border border-slate-700 p-3 text-xs text-slate-300">
                <ShieldAlert className="h-4 w-4 text-orange-400 shrink-0 mt-0.5" />
                <span>Demo values only — generated locally via configurable pricing rules. Not live market quotes.</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="hover:text-orange-400 transition-colors">Home Calculator</Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-orange-400 transition-colors">How It Works</Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-orange-400 transition-colors">About Us</Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link>
                </li>
                <li>
                  <Link to="/admin/login" className="hover:text-orange-400 transition-colors">Admin Login</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Categories</h4>
              <ul className="space-y-2 text-sm">
                {activeCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/?category=${encodeURIComponent(cat.slug)}#calculator`}
                      className="hover:text-orange-400 transition-colors"
                    >
                      {cat.name} Valuation
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Contact</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-orange-400 shrink-0" />
                  <span>{settings.contactEmail}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-orange-400 shrink-0" />
                  <span>{settings.contactPhone}</span>
                </li>
                <li className="text-xs leading-relaxed pt-1">{settings.address}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>{settings.footerNote}</p>
            <p>Frontend Demo • React + Vite + LocalStorage</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
