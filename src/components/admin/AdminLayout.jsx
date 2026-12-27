import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Boxes,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  X,
} from 'lucide-react'
import { useAdminAuth } from '../../context/AdminAuthContext'
import Wordmark from '../Wordmark'

export const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Manage Products', to: '/admin/products', icon: Package },
  { label: 'Manage Categories', to: '/admin/categories', icon: FolderKanban },
  { label: 'Manage Inventory', to: '/admin/inventory', icon: Boxes },
  { label: 'Manage Orders', to: '/admin/orders', icon: ShoppingBag },
]

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-blush text-cocoa shadow-[var(--shadow-bakery-soft)]'
        : 'text-cocoa/80 hover:bg-cream hover:text-cocoa'
    }`

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white border-r border-cocoa/12">
      {/* Sidebar Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-cocoa/10 px-6 lg:h-[72px]">
        <div className="flex items-center gap-2.5">
          <Wordmark to="/admin" size="md" />
          <span className="rounded-full bg-blush px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-cocoa">
            Admin
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-cocoa hover:bg-blush/50 lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Primary Sidebar Navigation */}
      <nav aria-label="Admin navigation" className="flex-1 space-y-1.5 overflow-y-auto px-4 py-6">
        <p className="px-4 pb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa-muted">
          Menu
        </p>
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={navLinkClass}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="border-t border-cocoa/10 p-4 space-y-2">
        <Link
          to="/"
          className="flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold text-cocoa-muted transition-colors hover:bg-cream hover:text-cocoa"
        >
          <span>View Storefront</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <div className="rounded-xl bg-cream/80 px-4 py-3 text-[11px] text-cocoa-muted">
          Prototype Demo Mode &mdash; Backend auth &amp; database not connected.
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-cream text-cocoa flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-72">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <div
            className="fixed inset-0 bg-cocoa/40 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw]">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-1 flex-col lg:pl-72">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-cocoa/12 bg-white/95 px-5 backdrop-blur-md sm:px-8 lg:h-[72px]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cocoa hover:bg-blush/50 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <Wordmark to="/admin" size="sm" />
            </div>
            <span className="hidden text-sm font-medium text-cocoa-muted lg:inline">
              The Little Whisk &middot; Admin Console
            </span>
          </div>

          {/* Right: Admin Profile & Logout */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 rounded-full bg-cream px-3.5 py-1.5">
              <div
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-cocoa text-xs font-bold text-cream"
              >
                {(admin?.name || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-bold text-cocoa">
                  {admin?.name || 'Bakery Admin'}
                </p>
                <p className="text-[10px] text-cocoa-muted">
                  {admin?.email || 'admin@littlewhisk.demo'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-cocoa/20 bg-white px-4 text-xs font-semibold text-cocoa transition-colors hover:border-rose hover:bg-blush/45 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Active Admin Page */}
        <main className="flex-1 p-5 sm:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
