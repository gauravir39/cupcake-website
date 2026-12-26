import { Link } from 'react-router-dom'
import { EggBadge, EgglessBadge, OutOfStockBadge } from './Badge'
import { formatPrice, getStartingPrice, hasAnyStock } from '../data/products'

export default function ProductCard({ product }) {
  const inStock = hasAnyStock(product)
  const startingPrice = getStartingPrice(product)
  const hasMultiplePrices =
    new Set(product.variants.map((v) => v.price)).size > 1

  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-cocoa/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cocoa/25 hover:shadow-[var(--shadow-bakery)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose"
    >
      {/* Image Region */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush/25">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            inStock ? '' : 'opacity-75'
          }`}
        />

        {/* Single subtle corner badge */}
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
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cocoa-muted">
          {product.category}
        </p>

        <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-cocoa line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-1.5 text-[13px] text-cocoa-muted">
          {product.optionHint}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="text-base font-bold text-cocoa tabular-nums">
            {hasMultiplePrices ? (
              <>
                <span className="text-xs font-medium text-cocoa-muted mr-1">
                  From
                </span>
                {formatPrice(startingPrice)}
              </>
            ) : (
              formatPrice(startingPrice)
            )}
          </p>

          <span className="inline-flex min-h-[36px] items-center rounded-full bg-blush/70 px-3.5 text-xs font-semibold text-cocoa transition-colors group-hover:bg-rose">
            {inStock ? 'Select Options' : 'View Item'}
          </span>
        </div>
      </div>
    </Link>
  )
}
