import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const PREMIUM_SHOWCASE = [
  {
    id: 'madagascar-vanilla-cream-cake',
    name: 'Strawberry Fresh Cream Cake',
    tag: 'Signature Cake',
    image: '/images/cake-vanilla-cream.jpg',
    imageAlt: 'Fresh cream strawberry celebration cake',
  },
  {
    id: 'crimson-red-velvet-cake',
    name: 'Crimson Red Velvet',
    tag: 'Most Loved',
    image: '/images/offer-red-velvet.jpg',
    imageAlt: 'Rich red velvet cake slice with smooth cream cheese frosting',
  },
  {
    id: 'toasted-almond-croissant',
    name: 'Toasted Almond Croissant',
    tag: 'Artisan Pastry',
    image: '/images/croissant-almond.jpg',
    imageAlt: 'Golden flaky almond croissants with toasted sliced almonds',
  },
  {
    id: 'belgian-chocolate-truffle-cake',
    name: 'Layered Dark Chocolate Slice',
    tag: 'Signature Bake',
    image: '/images/gallery-layer-cake.jpg',
    imageAlt: 'Multi-layered chocolate sponge cake filled with whipped cream',
  },
  {
    id: 'overload-ganache-brownie',
    name: 'Belgian Ganache Brownie',
    tag: 'Rich Indulgence',
    image: '/images/brownie-cafe.jpg',
    imageAlt: 'Warm Belgian chocolate brownie drizzled with glossy ganache',
  },
  {
    id: 'midnight-cocoa-cupcakes',
    name: 'Dark Cocoa Finale',
    tag: 'Chef Selection',
    image: '/images/gallery-choco-slice.jpg',
    imageAlt: 'Plated dark chocolate dessert with vanilla scoop and cocoa dusting',
  },
]

export default function PremiumGallerySection() {
  const scrollerRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const syncScrollButtons = () => {
    const el = scrollerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    syncScrollButtons()
    window.addEventListener('resize', syncScrollButtons, { passive: true })
    return () => window.removeEventListener('resize', syncScrollButtons)
  }, [])

  const scrollByStep = (direction) => {
    const el = scrollerRef.current
    if (!el) return
    const step = Math.max(280, Math.round(el.clientWidth * 0.72))
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section
      aria-labelledby="premium-gallery-heading"
      className="bg-cream py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-blush px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
              Curated Showcase
            </span>
            <h2
              id="premium-gallery-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
            >
              Most-Loved Creations
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-cocoa/80 sm:text-base">
              A peek at our finest bakes — tap the arrow to explore.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll previous"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/20 bg-white text-cocoa shadow-[var(--shadow-bakery-soft)] transition-all hover:border-rose hover:bg-blush/55 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollRight}
              aria-label="Scroll next"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cocoa text-cream shadow-[var(--shadow-bakery-soft)] transition-all hover:bg-cocoa-deep disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Photo Showcase with Floating '>' Scroll Button */}
        <div className="relative mt-7">
          <div
            ref={scrollerRef}
            onScroll={syncScrollButtons}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-3 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PREMIUM_SHOWCASE.map((item) => (
              <Link
                key={item.image}
                to={`/products/${item.id}`}
                className="group relative aspect-[4/5] w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl bg-blush/25 shadow-[var(--shadow-bakery-soft)] transition-transform duration-300 hover:-translate-y-1 sm:w-[290px] lg:w-[310px]"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-cocoa/80 via-cocoa/35 to-transparent p-5 pt-16">
                  <span className="inline-block rounded-full bg-blush/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-cocoa">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-cream">
                    {item.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Floating '>' Button on right edge for effortless one-tap scrolling */}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              aria-label="Scroll gallery right"
              className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 z-10 h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/92 text-cocoa shadow-[var(--shadow-bakery)] backdrop-blur-sm transition-all hover:scale-105 hover:bg-blush cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
