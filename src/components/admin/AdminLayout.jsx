import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  Store,
  User,
  X,
} from 'lucide-react'
import { useAdminAuth } from '../../context/AdminAuthContext'

export const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin', icon: Home, end: true },
  { label: 'Manage Products', to: '/admin/products', icon: Package },
  { label: 'Manage Categories', to: '/admin/categories', icon: LayoutGrid },
  { label: 'Manage Inventory', to: '/admin/inventory', icon: Store },
  { label: 'Manage Orders', to: '/admin/orders', icon: ShoppingBag },
]

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    setSidebarOpen(false)
    setProfileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setProfileOpen(false)
        setSidebarOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
      isActive
        ? 'bg-[#F5CFD6] text-[#4A2E22] font-semibold'
        : 'text-[#5A3D31]/90 hover:bg-[#F7DADF]/65 hover:text-[#4A2E22]'
    }`

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-[#FCE9EC] border-r border-[#EACFD5]">
      {/* Mascot Brand Logo */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate('/admin')}
          className="flex w-full items-center justify-center cursor-pointer focus:outline-none"
          aria-label="The Little Whisk Admin Dashboard"
        >
          <img
            src="/images/splash-logo.png"
            alt="The Little Whisk"
            className="h-24 w-auto object-contain"
            draggable={false}
          />
        </button>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-cocoa hover:bg-white/60 lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Primary Sidebar Navigation */}
      <nav aria-label="Admin navigation" className="flex-1 space-y-1.5 overflow-y-auto px-3.5 py-2">
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={navLinkClass}
            >
              <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Cute Bottom Cupcake & Script Signature */}
      <div className="mt-auto flex flex-col items-center px-5 pb-6 pt-4 text-center">
        <img
          src="/images/splash-cupcake.png"
          alt=""
          aria-hidden="true"
          className="h-24 w-auto object-contain select-none"
          draggable={false}
        />
        <p className="mt-1 font-serif text-base italic font-medium tracking-wide text-[#5A3A2E]">
          Bake &middot; Manage &middot; Grow
        </p>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#FFF9F4] text-[#4A2E22]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-[248px]">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin menu"
        >
          <div
            className="fixed inset-0 bg-cocoa/35 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-[256px] max-w-[85vw]">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-1 flex-col lg:pl-[248px]">
        {/* Clean Minimal Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#F0E1D8] bg-[#FFF9F4]/95 px-5 backdrop-blur-sm sm:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#4A2E22] transition-colors hover:bg-[#FCE9EC] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Admin Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              className="flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-3 transition-colors hover:bg-[#FCE9EC]/65 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2D5D9] text-[#4A2E22]"
              >
                <User className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-[#4A2E22]">
                Admin
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#6B4A3A] transition-transform duration-200 ${
                  profileOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {profileOpen && (
              <div
                role="menu"
                aria-label="Admin profile menu"
                className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-2xl border border-[#EEDCD4] bg-white p-1.5 shadow-[0_14px_32px_-8px_rgba(74,46,34,0.16)]"
              >
                <div className="border-b border-[#F2E5DE] px-3 py-2">
                  <p className="text-xs font-bold text-[#4A2E22]">
                    {admin?.name || 'Bakery Admin'}
                  </p>
                  <p className="truncate text-[11px] text-[#8A6A5A]">
                    {admin?.email || 'admin@littlewhisk.demo'}
                  </p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false)
                    navigate('/admin')
                  }}
                  className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#4A2E22] transition-colors hover:bg-[#FCE9EC]/60 cursor-pointer"
                >
                  <User className="h-4 w-4 text-[#6B4A3A]" aria-hidden="true" />
                  <span>Profile</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#4A2E22] transition-colors hover:bg-[#FCE9EC]/60 cursor-pointer"
                >
                  <LogOut className="h-4 w-4 text-[#6B4A3A]" aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Active Admin Page */}
        <main className="flex-1 px-5 py-6 sm:px-8 sm:py-7">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
