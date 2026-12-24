import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ALL_CATEGORIES, toCategorySlug } from '../data/products'
import Wordmark from './Wordmark'

export default function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleAboutClick = (e) => {
    e.preventDefault()
    const scrollToAbout = () => {
      const target = document.querySelector('main section:last-of-type')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    if (location.pathname !== '/') {
      navigate('/')
      window.setTimeout(scrollToAbout, 100)
    } else {
      scrollToAbout()
    }
  }

  const handleContactClick = (e) => {
    e.preventDefault()
    const target = document.getElementById('customer-support')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-cocoa text-cream">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Wordmark variant="light" size="lg" />
            <p className="mt-4 font-serif text-lg text-blush">
              A little whisk of happiness.
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/80">
              Ready-made celebration cakes, frosted cupcakes, and everyday
              patisserie favourites crafted for joyful moments.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-blush">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-blush"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="transition-colors hover:text-blush"
                >
                  Shop
                </Link>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={handleAboutClick}
                  className="transition-colors hover:text-blush"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#customer-support"
                  onClick={handleContactClick}
                  className="transition-colors hover:text-blush"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-blush">
              Categories
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-cream/85">
              {ALL_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop/${toCategorySlug(category)}`}
                    className="transition-colors hover:text-blush"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div id="customer-support" className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-blush">
              Customer Support
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/85">
              Verified phone, email, and bakery pickup/delivery details will be
              published prior to launch.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-cream/75">
              Orders are placed via guest checkout with your preferred delivery
              date and time. For eggless options or short personalised cake
              messages, select preferences directly on each product page.
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col gap-3 pt-4 text-xs text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} The Little Whisk. All rights
            reserved.
          </p>
          <p className="text-blush/90">
            Visual Design Prototype &bull; Sample catalog data for preview
          </p>
        </div>
      </div>
    </footer>
  )
}
