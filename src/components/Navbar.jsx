import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { COLLECTIONS, toCategorySlug } from '../data/products'
import SearchForm from './SearchForm'
import Wordmark from './Wordmark'

export default function Navbar() {
  const { totalItems, openDrawer } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(true)
  const [compactSearchOpen, setCompactSearchOpen] = useState(false)
  const [activeAnchor, setActiveAnchor] = useState(null)

  const categoriesRef = useRef(null)

  const isCategoryRoute =
    location.pathname.startsWith('/collections/') ||
    location.pathname.startsWith('/shop/') ||
    (location.pathname === '/products' &&
      new URLSearchParams(location.search).has('category'))

  const isShopRoute =
    location.pathname === '/shop' ||
    (location.pathname === '/products' && !isCategoryRoute)

  useEffect(() => {
    setCategoriesOpen(false)
    setMobileMenuOpen(false)
    setCompactSearchOpen(false)
    setActiveAnchor(null)
  }, [location.pathname, location.search])

  useEffect(() => {
    const handleOutside = (e) => {
      if (categoriesRef.current && !categoriesRef.current.contains(e.target)) {
        setCategoriesOpen(false)
      }
    }
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setCategoriesOpen(false)
        setMobileMenuOpen(false)
        setCompactSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const scrollToExistingSection = (anchorId, selector, e) => {
    e.preventDefault()
    setCategoriesOpen(false)
    setMobileMenuOpen(false)
    setActiveAnchor(anchorId)

    const performScroll = () => {
      const target = document.querySelector(selector)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      setActiveAnchor(anchorId)
    }

    if (location.pathname !== '/' && selector !== 'footer') {
      navigate('/')
      window.setTimeout(performScroll, 100)
    } else {
      performScroll()
    }
  }

  const linkStyle = (active) =>
    `relative inline-flex items-center py-1.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
      active
        ? 'text-cocoa after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-rose'
        : 'text-cocoa/80 hover:text-cocoa'
    }`

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:h-[72px] lg:px-12">
        {/* Left: Mobile Menu Button + Approved Wordmark */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((v) => !v)
              setCompactSearchOpen(false)
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-blush/55 md:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Wordmark />
        </div>

        {/* Center: Primary Navigation (Tablet md+ and Desktop lg+) */}
        <nav
          className="hidden md:flex md:items-center md:gap-5 lg:gap-7"
          aria-label="Primary navigation"
        >
          <NavLink
            to="/"
            end
            onClick={() => setActiveAnchor(null)}
            className={({ isActive }) =>
              linkStyle(isActive && !activeAnchor)
            }
          >
            Home
          </NavLink>

          <NavLink to="/shop" className={() => linkStyle(isShopRoute)}>
            Shop
          </NavLink>

          {/* Categories Dropdown */}
          <div className="relative" ref={categoriesRef}>
            <button
              type="button"
              onClick={() => setCategoriesOpen((v) => !v)}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
              className={`${linkStyle(isCategoryRoute || categoriesOpen)} gap-1 cursor-pointer`}
            >
              <span>Categories</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  categoriesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {categoriesOpen && (
              <div
                role="menu"
                aria-label="Bakery categories"
                className="absolute left-1/2 top-full z-50 mt-3 w-[440px] -translate-x-1/2 rounded-2xl border border-cocoa/15 bg-white p-5 shadow-[var(--shadow-bakery)]"
              >
                <div className="grid grid-cols-2 gap-6">
                  {COLLECTIONS.map((collection) => (
                    <div key={collection.slug}>
                      <Link
                        to={`/collections/${collection.slug}`}
                        onClick={() => setCategoriesOpen(false)}
                        className="block font-serif text-base font-semibold text-cocoa hover:text-cocoa-deep"
                      >
                        {collection.name}
                      </Link>
                      <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.06em] text-cocoa-muted">
                        {collection.eyebrow}
                      </p>
                      <ul className="mt-2.5 space-y-1.5 border-t border-cocoa/10 pt-2.5">
                        {collection.categories.map((category) => (
                          <li key={category}>
                            <Link
                              to={`/shop/${toCategorySlug(category)}`}
                              onClick={() => setCategoriesOpen(false)}
                              className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-cocoa/85 transition-colors hover:bg-blush/50 hover:text-cocoa"
                            >
                              {category}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-cocoa/10 pt-3.5">
                  <span className="text-xs text-cocoa-muted">
                    Ready-made treats baked fresh
                  </span>
                  <Link
                    to="/products"
                    onClick={() => setCategoriesOpen(false)}
                    className="rounded-full bg-blush/70 px-3.5 py-1.5 text-xs font-semibold text-cocoa transition-colors hover:bg-rose"
                  >
                    Browse All Treats
                  </Link>
                </div>
              </div>
            )}
          </div>

          <a
            href="/#contact"
            onClick={(e) => scrollToExistingSection('contact', 'footer', e)}
            className={linkStyle(activeAnchor === 'contact')}
          >
            Contact
          </a>
        </nav>

        {/* Right: Search & Cart Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Desktop Inline Search */}
          <SearchForm
            className="hidden lg:flex"
            placeholder="Search treats..."
            inputClassName="h-10 w-44 xl:w-56 focus:w-52 xl:focus:w-64"
          />

          {/* Mobile & Tablet Search Toggle */}
          <button
            type="button"
            onClick={() => {
              setCompactSearchOpen((v) => !v)
              setMobileMenuOpen(false)
            }}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-cocoa transition-colors lg:hidden cursor-pointer ${
              compactSearchOpen ? 'bg-blush' : 'hover:bg-blush/55'
            }`}
            aria-label={compactSearchOpen ? 'Close search bar' : 'Open search bar'}
            aria-expanded={compactSearchOpen}
          >
            {compactSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          {/* Shopping Cart Control */}
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-cocoa/18 bg-white px-3.5 text-sm font-semibold text-cocoa transition-colors hover:border-cocoa/35 hover:bg-blush/40 cursor-pointer"
            aria-label={`Open shopping cart with ${totalItems} items`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-rose px-1.5 py-0.5 text-xs font-bold text-cocoa tabular-nums">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar (Mobile & Tablet) */}
      {compactSearchOpen && (
        <div className="border-t border-cocoa/10 bg-cream px-5 py-3 sm:px-8 lg:hidden">
          <div className="mx-auto max-w-2xl">
            <SearchForm
              autoFocus
              showSubmitButton
              inputClassName="h-11"
              onSubmitted={() => setCompactSearchOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer (<768px) */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-cocoa/10 bg-cream px-5 py-5 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="space-y-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-cocoa hover:bg-blush/45"
            >
              Home
            </NavLink>

            <NavLink
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-cocoa hover:bg-blush/45"
            >
              Shop
            </NavLink>

            {/* Expandable Categories */}
            <div className="rounded-xl bg-white/80 p-3 border border-cocoa/10">
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen((v) => !v)}
                aria-expanded={mobileCategoriesOpen}
                className="flex w-full min-h-[36px] items-center justify-between text-left text-base font-semibold text-cocoa cursor-pointer"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileCategoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileCategoriesOpen && (
                <div className="mt-3 space-y-3 border-t border-cocoa/10 pt-3">
                  {COLLECTIONS.map((col) => (
                    <div key={col.slug}>
                      <Link
                        to={`/collections/${col.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-serif text-sm font-semibold text-cocoa"
                      >
                        {col.name}
                      </Link>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {col.categories.map((cat) => (
                          <Link
                            key={cat}
                            to={`/shop/${toCategorySlug(cat)}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="rounded-full border border-cocoa/15 bg-cream px-3 py-1 text-xs font-semibold text-cocoa hover:bg-blush/60"
                          >
                            {cat}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/#contact"
              onClick={(e) => scrollToExistingSection('contact', 'footer', e)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-cocoa hover:bg-blush/45"
            >
              Contact
            </a>
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-cocoa/10 pt-4">
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-cocoa text-sm font-semibold text-cream"
            >
              Shop All Treats
            </Link>
            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-full bg-blush px-5 text-sm font-semibold text-cocoa"
            >
              View Cart ({totalItems})
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
