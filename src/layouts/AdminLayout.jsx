import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Boxes,
  ExternalLink,
  GitBranch,
  History,
  IndianRupee,
  KeyRound,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  SlidersHorizontal,
  Tag,
  X,
} from 'lucide-react'
import Logo from '../components/Logo'
import { useAppData } from '../hooks/useAppData'
import { useToast } from '../hooks/useToast'

const SIDEBAR_ITEMS = [
  { to: '/admin', label: 'Dashboard Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/categories', label: 'Manage Categories', icon: Layers },
  { to: '/admin/brands', label: 'Manage Brands', icon: Tag },
  { to: '/admin/products', label: 'Manage Products', icon: Package },
  { to: '/admin/models', label: 'Manage Models', icon: Boxes },
  { to: '/admin/variants', label: 'Manage Variants', icon: GitBranch },
  { to: '/admin/pricing', label: 'Manage Pricing', icon: IndianRupee },
  { to: '/admin/depreciation', label: 'Depreciation Rules', icon: SlidersHorizontal },
  { to: '/admin/valuations', label: 'Valuation History', icon: History },
  { to: '/admin/enquiries', label: 'Customer Enquiries', icon: MessageSquare },
  { to: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Website Settings', icon: Settings },
  { to: '/admin/change-password', label: 'Change Password', icon: KeyRound },
]

function AdminSidebar({ onClose, onLogout, newEnquiryCount, session }) {
  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800 shrink-0">
        <Link to="/admin" onClick={onClose}>
          <Logo variant="light" size="sm" />
        </Link>
        <button
          type="button"
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon
          const showBadge = item.to === '/admin/enquiries' && newEnquiryCount > 0
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate flex-1">{item.label}</span>
              {showBadge && (
                <span className="px-1.5 py-0.5 rounded-full bg-orange-400/20 text-orange-200 text-[11px] font-bold">
                  {newEnquiryCount}
                </span>
              )}
            </NavLink>
          )
        })}

        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-colors cursor-pointer mt-2"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>

      <div className="p-3.5 border-t border-slate-800 bg-slate-950/60 shrink-0">
        <div className="text-xs font-semibold text-white truncate">{session?.name || 'Admin'}</div>
        <div className="text-[11px] text-slate-400 truncate">{session?.email}</div>
        <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-orange-500/15 px-2 py-0.5 text-[10px] font-semibold text-orange-300">
          Demo Admin Session
        </div>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const { session, logoutAdmin, enquiries } = useAppData()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const newEnquiryCount = enquiries.filter((e) => e.status === 'New').length

  const handleLogout = () => {
    logoutAdmin()
    showToast('Signed out from Admin Dashboard.', 'info')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <AdminSidebar
          onClose={() => setSidebarOpen(false)}
          onLogout={handleLogout}
          newEnquiryCount={newEnquiryCount}
          session={session}
        />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10">
            <AdminSidebar
              onClose={() => setSidebarOpen(false)}
              onLogout={handleLogout}
              newEnquiryCount={newEnquiryCount}
              session={session}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="truncate">
              <span className="text-sm font-bold text-slate-900">Admin Console</span>
              <span className="hidden sm:inline text-xs text-slate-500 ml-2">
                LocalStorage Demo Backend
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5 text-orange-400" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
