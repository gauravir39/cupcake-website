import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice, SAMPLE_PRODUCTS } from '../data/products'
import { EgglessBadge, OutOfStockBadge } from './Badge'
import { CakeWeightPills } from './ProductOptionPills'

// Temporary sample bestseller selections for prototype review.
// Replace with an admin-managed bestseller flag once backend integration is implemented.
export const SAMPLE_BESTSELLER_IDS = [
  'spanish-delight-praline-cake',
  'midnight-cocoa-cupcakes',
  'signature-glazed-donut-box',
  'classic-new-york-cheesecake',
]

const BESTSELLER_IMAGE_OVERRIDES = {
  'midnight-cocoa-cupcakes': {
    image: '/images/best-cupcakes.jpg',
    imageAlt: 'Dark cocoa cupcakes topped with cream swirls and golden caramel drizzle',
  },
}

export function BestsellerCard({ product, displayImage, displayAlt }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const defaultVariant =
    product.variants.find((v) => v.stock > 0) || product.variants[0]
  const isCake = product.category === 'Cakes' && product.variants.length > 1
  const [selectedVariantId, setSelectedVariantId] = useState(
    () => defaultVariant?.id || ''
  )
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || defaultVariant
  const inStock = activeVariant && activeVariant.stock > 0
  const imgSrc = displayImage || product.image
  const imgAlt = displayAlt || product.imageAlt

  const handleAdd = () => {
    if (!inStock) return
    addItem({
      product,
      variant: activeVariant,
      isEggless: product.egglessOnly,
      cakeMessage: '',
      quantity: 1,
    })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group flex flex-col items-center text-center">
      {/* Soft-Arch Patisserie Photo Frame */}
      <Link
        to={`/products/${product.id}`}
        className="relative w-full overflow-hidden rounded-t-[999px] rounded-b-2xl border border-cocoa/12 bg-white p-2 shadow-[var(--shadow-bakery-soft)] transition-all duration-300 ease-out group-hover:border-rose group-hover:shadow-[var(--shadow-bakery)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-xl bg-blush/20">
          <img
            src={imgSrc}
            alt={imgAlt}
            loading="lazy"
            className={`h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
              inStock ? '' : 'opacity-75'
            }`}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-center">
          {!inStock ? (
            <OutOfStockBadge />
          ) : product.egglessOnly ? (
            <EgglessBadge label="100% Eggless" />
          ) : product.egglessSupported ? (
            <EgglessBadge label="Eggless Option" />
          ) : (
            <span className="inline-flex items-center rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-cocoa">
              {product.category}
            </span>
          )}
        </div>
      </Link>

      {/* Product Metadata & Action */}
      <div className="mt-4 flex flex-1 flex-col items-center px-1 w-full">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa/75">
          {product.category} &middot; {activeVariant.label}
        </p>

        <Link
          to={`/products/${product.id}`}
          className="mt-1.5 block focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-serif text-xl font-medium leading-snug text-cocoa hover:text-cocoa-deep line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {isCake && (
          <div className="mt-3">
            <CakeWeightPills
              variants={product.variants}
              selectedId={selectedVariantId}
              onSelect={setSelectedVariantId}
              centered
            />
          </div>
        )}

        <p className="mt-2 text-lg font-bold text-cocoa tabular-nums">
          {formatPrice(activeVariant.price)}
        </p>

        <button
          type="button"
          disabled={!inStock}
          onClick={handleAdd}
          className="mt-4 inline-flex min-h-[42px] w-full max-w-[200px] items-center justify-center gap-1.5 rounded-full bg-cocoa px-5 text-xs font-semibold text-cream transition-colors hover:bg-cocoa-deep disabled:bg-cocoa/35 disabled:cursor-not-allowed cursor-pointer"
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
    </article>
  )
}

export default function BestsellersSection({ products }) {
  const bestsellerProducts =
    products && products.length > 0
      ? products
      : SAMPLE_BESTSELLER_IDS.map((id) =>
          SAMPLE_PRODUCTS.find((p) => p.id === id)
        ).filter(Boolean)

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="bg-cream py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <span className="inline-block rounded-full bg-blush/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
            Sample Selections
          </span>
          <h2
            id="bestsellers-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
          >
            Bestsellers
          </h2>
          <p className="mt-2 max-w-xl text-sm text-cocoa/85 sm:text-base">
            Curated sample picks from our Signature Collection and Little
            Delights—ready to configure and order in just a few clicks.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {bestsellerProducts.map((product) => {
            const override = BESTSELLER_IMAGE_OVERRIDES[product.id]
            return (
              <BestsellerCard
                key={product.id}
                product={product}
                displayImage={override?.image}
                displayAlt={override?.imageAlt}
              />
            )
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/products"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-cocoa/25 bg-white px-6 text-sm font-semibold text-cocoa transition-colors hover:border-rose hover:bg-blush/55"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
