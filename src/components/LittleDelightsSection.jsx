import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice, SAMPLE_PRODUCTS, toCategorySlug } from '../data/products'
import { EggBadge, EgglessBadge, OutOfStockBadge } from './Badge'

const LITTLE_DELIGHTS_CATEGORIES = [
  'Donuts',
  'Croissants',
  'Brownies',
  'Cheesecakes',
]

const FEATURED_IDS = [
  'silky-choco-vanilla-donuts',
  'french-butter-croissant',
  'dark-chocolate-walnut-brownie',
  'strawberry-compote-cheesecake',
  'classic-vanilla-cream-rolls',
]

export function LittleDelightCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const defaultVariant =
    product.variants.find((v) => v.stock > 0) || product.variants[0]
  const inStock = defaultVariant && defaultVariant.stock > 0

  const handleAdd = () => {
    if (!inStock) return
    addItem({
      product,
      variant: defaultVariant,
      isEggless: product.egglessOnly,
      cakeMessage: '',
      quantity: 1,
    })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cocoa/12 bg-white transition-all duration-200 hover:border-cocoa/25 hover:shadow-[var(--shadow-bakery)] sm:flex-row">
      {/* Clickable Product Photograph */}
      <Link
        to={`/products/${product.id}`}
        className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-cream sm:aspect-square sm:w-48 lg:w-52"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className={`h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            inStock ? '' : 'opacity-75'
          }`}
        />
        <div className="absolute left-3 top-3">
          {!inStock ? (
            <OutOfStockBadge />
          ) : product.egglessOnly ? (
            <EgglessBadge label="100% Eggless" />
          ) : product.egglessSupported ? (
            <EgglessBadge label="Eggless Option" />
          ) : (
            <EggBadge />
          )}
        </div>
      </Link>

      {/* Product Info & Direct Add to Cart */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted">
              {product.category}
            </span>
            <span className="text-xs font-medium text-cocoa-muted">
              {defaultVariant.label}
            </span>
          </div>

          <Link
            to={`/products/${product.id}`}
            className="mt-1.5 block focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-serif text-xl font-medium leading-snug text-cocoa hover:text-cocoa-deep line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 text-[13px] leading-relaxed text-cocoa-muted line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-cocoa/10 pt-4">
          <div>
            <p className="text-lg font-bold text-cocoa tabular-nums">
              {formatPrice(defaultVariant.price)}
            </p>
            <p className="text-[11px] text-cocoa-muted">{product.optionHint}</p>
          </div>

          <button
            type="button"
            disabled={!inStock}
            onClick={handleAdd}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-cocoa px-4 text-xs font-semibold text-cream transition-colors hover:bg-cocoa-deep disabled:bg-cocoa/35 disabled:cursor-not-allowed cursor-pointer"
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function LittleDelightsSection() {
  const products = FEATURED_IDS.map((id) =>
    SAMPLE_PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean)

  return (
    <section
      aria-labelledby="little-delights-heading"
      className="bg-blush/35 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-full border border-rose bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
              Everyday Indulgence
            </span>
            <h2
              id="little-delights-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
            >
              Little Delights
            </h2>
            <p className="mt-2 max-w-xl text-sm text-cocoa/85 sm:text-base">
              Freshly glazed donuts in boxes of 4, 6 or 12, flaky butter
              croissants, fudgy cocoa brownies, and creamy baked cheesecakes.
            </p>
          </div>

          <Link
            to="/collections/little-delights"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-full border border-cocoa/25 bg-white px-5 text-sm font-semibold text-cocoa transition-colors hover:border-rose hover:bg-cream sm:self-auto"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter Links */}
        <div className="mt-6 flex flex-wrap gap-2">
          {LITTLE_DELIGHTS_CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/shop/${toCategorySlug(category)}`}
              className="inline-flex min-h-[36px] items-center rounded-full border border-cocoa/15 bg-white/90 px-4 text-xs font-semibold text-cocoa transition-colors hover:border-rose hover:bg-cream"
            >
              {category}
            </Link>
          ))}
        </div>

        {/* Balanced 2x2 Horizontal Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {products.map((product) => (
            <LittleDelightCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
