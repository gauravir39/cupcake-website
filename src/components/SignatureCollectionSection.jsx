import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice, SAMPLE_PRODUCTS } from '../data/products'
import { EggBadge, EgglessBadge, OutOfStockBadge } from './Badge'
import { CakeWeightPills } from './ProductOptionPills'

const SIGNATURE_IDS = [
  'belgian-chocolate-truffle-cake',
  'crimson-red-velvet-cake',
  'assorted-berry-buttercream-cupcakes',
  'midnight-cocoa-cupcakes',
]

function useAddSampleProduct(product) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const defaultVariant =
    product.variants.find((v) => v.stock > 0) || product.variants[0]
  const [selectedVariantId, setSelectedVariantId] = useState(
    () => defaultVariant?.id || ''
  )
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || defaultVariant
  const inStock = activeVariant && activeVariant.stock > 0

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

  return {
    activeVariant,
    selectedVariantId,
    setSelectedVariantId,
    inStock,
    added,
    handleAdd,
  }
}

export function SignatureSpotlightCard({ product }) {
  const {
    activeVariant,
    selectedVariantId,
    setSelectedVariantId,
    inStock,
    added,
    handleAdd,
  } = useAddSampleProduct(product)
  const isCake = product.category === 'Cakes' && product.variants.length > 1

  return (
    <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-cocoa/12 bg-white transition-all duration-200 hover:border-cocoa/25 hover:shadow-[var(--shadow-bakery)] md:grid-cols-12">
      {/* Clickable Photograph */}
      <Link
        to={`/products/${product.id}`}
        className="relative aspect-[4/3] overflow-hidden bg-blush/25 md:col-span-6 md:aspect-auto md:min-h-[340px]"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4">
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

      {/* Editorial Details & Actions */}
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 md:col-span-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blush px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-cocoa">
              Signature {product.category === 'Cakes' ? 'Cake' : 'Cupcakes'}
            </span>
            <span className="text-xs font-medium text-cocoa-muted">
              {product.optionHint}
            </span>
          </div>

          <Link
            to={`/products/${product.id}`}
            className="mt-3 block focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-serif text-2xl font-semibold leading-snug tracking-[-0.015em] text-cocoa hover:text-cocoa-deep sm:text-3xl">
              {product.name}
            </h3>
          </Link>

          <p className="mt-3 text-sm leading-relaxed text-cocoa-muted sm:text-base">
            {product.description}
          </p>

          {isCake && (
            <div className="mt-4">
              <CakeWeightPills
                variants={product.variants}
                selectedId={selectedVariantId}
                onSelect={setSelectedVariantId}
              />
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-cocoa/10 pt-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cocoa-muted">
              {isCake ? activeVariant.label : `Starting at (${activeVariant.label})`}
            </p>
            <p className="mt-0.5 text-2xl font-bold text-cocoa tabular-nums">
              {formatPrice(activeVariant.price)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!inStock}
              onClick={handleAdd}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-cocoa px-6 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep disabled:bg-cocoa/35 disabled:cursor-not-allowed cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <Link
              to={`/products/${product.id}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-cocoa/20 px-4 text-xs font-semibold text-cocoa transition-colors hover:bg-blush/40"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export function SignatureProductCard({ product }) {
  const {
    activeVariant,
    selectedVariantId,
    setSelectedVariantId,
    inStock,
    added,
    handleAdd,
  } = useAddSampleProduct(product)
  const isCake = product.category === 'Cakes' && product.variants.length > 1

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cocoa/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cocoa/25 hover:shadow-[var(--shadow-bakery)]">
      <Link
        to={`/products/${product.id}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-blush/25"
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

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted">
            {product.category}
          </span>
          <span className="text-xs font-medium text-cocoa-muted">
            {activeVariant.label}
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

        <p className="mt-1.5 text-[13px] text-cocoa-muted line-clamp-2">
          {product.description}
        </p>

        {isCake && (
          <div className="mt-3">
            <CakeWeightPills
              variants={product.variants}
              selectedId={selectedVariantId}
              onSelect={setSelectedVariantId}
            />
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div>
            <p className="text-lg font-bold text-cocoa tabular-nums">
              {formatPrice(activeVariant.price)}
            </p>
            <p className="text-[11px] text-cocoa-muted">
              {isCake ? activeVariant.label : product.optionHint}
            </p>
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

export default function SignatureCollectionSection() {
  const signatureProducts = SIGNATURE_IDS.map((id) =>
    SAMPLE_PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean)

  const [spotlightProduct, ...gridProducts] = signatureProducts

  return (
    <section
      aria-labelledby="signature-collection-heading"
      className="bg-cream py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-full bg-rose/45 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
              The Classics
            </span>
            <h2
              id="signature-collection-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
            >
              Signature Collection
            </h2>
            <p className="mt-2 max-w-xl text-sm text-cocoa/85 sm:text-base">
              Our signature cakes in 500 g, 1 kg &amp; 2 kg and hand-piped
              cupcakes in boxes of 4, 6 or 12—crafted fresh with eggless options.
            </p>
          </div>

          <Link
            to="/collections/signature-collection"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-full border border-cocoa/25 bg-white px-5 text-sm font-semibold text-cocoa transition-colors hover:border-rose hover:bg-blush/55 sm:self-auto"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Layout: Flagship Cake Spotlight + 3 Signature Treats */}
        <div className="mt-8 space-y-6">
          {spotlightProduct && (
            <SignatureSpotlightCard product={spotlightProduct} />
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {gridProducts.map((product) => (
              <SignatureProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
