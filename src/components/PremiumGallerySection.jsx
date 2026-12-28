import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const PREMIUM_SLIDES = [
  {
    id: 'assorted-berry-buttercream-cupcakes',
    name: 'Artisan French Macarons',
    tag: 'Signature Showcase',
    image: '/images/slide-macarons.jpg',
    imageAlt: 'Pastel berry, lavender, caramel, and pistachio French macarons',
  },
  {
    id: 'midnight-cocoa-cupcakes',
    name: 'Freshly Piped Boutique Cupcakes',
    tag: 'Most Loved',
    image: '/images/slide-cupcakes.jpg',
    imageAlt: 'Boutique bakery display of freshly frosted red velvet and vanilla cupcakes',
  },
  {
    id: 'strawberry-compote-cheesecake',
    name: 'Berry Glazed Baked Cheesecake',
    tag: 'Rich & Velvety',
    image: '/images/slide-cheesecake-glaze.jpg',
    imageAlt: 'Slice of velvety cheesecake topped with glossy dark berry compote',
  },
  {
    id: 'belgian-chocolate-truffle-cake',
    name: 'Layered Dark Chocolate Cream Cake',
    tag: 'House Special',
    image: '/images/gallery-layer-cake.jpg',
    imageAlt: 'Multi-layered chocolate sponge cake filled with whipped cream',
  },
  {
    id: 'classic-new-york-cheesecake',
    name: 'Blueberry Cream Cheese Slice',
    tag: 'Daily Delight',
    image: '/images/slide-blueberry-cheesecake.jpg',
    imageAlt: 'Creamy baked blueberry cheesecake slice served on a porcelain plate',
  },
]

export default function PremiumGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = PREMIUM_SLIDES.length

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  return (
    <section
      aria-labelledby="premium-gallery-heading"
      className="relative w-full overflow-hidden bg-cocoa"
    >
      <h2 id="premium-gallery-heading" className="sr-only">
        Most-Loved Creations
      </h2>

      {/* Edge-to-Edge Full-Width Sliding Track */}
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
      >
        {PREMIUM_SLIDES.map((slide) => (
          <div
            key={slide.image}
            className="relative h-[440px] w-full shrink-0 sm:h-[520px] lg:h-[620px]"
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className="h-full w-full object-cover object-center"
            />

            {/* Soft bottom-only gradient scrim for legible caption without obscuring the photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-cocoa/75 via-cocoa/30 to-transparent"
            />

            {/* Clean Editorial Caption */}
            <div className="absolute inset-x-0 bottom-8 sm:bottom-10">
              <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-6 sm:px-10 lg:px-14">
                <div>
                  <span className="inline-block rounded-full bg-blush/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
                    {slide.tag}
                  </span>
                  <Link
                    to={`/products/${slide.id}`}
                    className="mt-2.5 block focus-visible:outline-none focus-visible:underline"
                  >
                    <h3 className="font-serif text-3xl font-medium tracking-[-0.015em] text-cream drop-shadow-sm sm:text-4xl lg:text-5xl">
                      {slide.name}
                    </h3>
                  </Link>
                </div>

                <span className="rounded-full bg-cocoa/55 px-3.5 py-1 text-xs font-semibold text-cream/95 backdrop-blur-sm tabular-nums">
                  {activeIndex + 1} / {total}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Left '<' Control */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/85 text-cocoa shadow-[var(--shadow-bakery)] backdrop-blur-sm transition-all hover:scale-105 hover:bg-blush sm:left-6 sm:h-13 sm:w-13 cursor-pointer"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Right '>' Control */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/85 text-cocoa shadow-[var(--shadow-bakery)] backdrop-blur-sm transition-all hover:scale-105 hover:bg-blush sm:right-6 sm:h-13 sm:w-13 cursor-pointer"
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Bottom Slide Indicator Dots */}
      <div
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
        role="tablist"
        aria-label="Showcase slides"
      >
        {PREMIUM_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex
          return (
            <button
              key={slide.image}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`View slide ${idx + 1}: ${slide.name}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                active ? 'w-7 bg-blush' : 'w-2 bg-white/55 hover:bg-white/90'
              }`}
            />
          )
        })}
      </div>
    </section>
  )
}
