import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ShoppingBag } from 'lucide-react'
import { EggBadge, EgglessBadge, OutOfStockBadge } from '../components/Badge'
import ProductCard from '../components/ProductCard'
import {
  QuantityStepper,
  VariantPillGroup,
} from '../components/ProductOptionPills'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatPrice, toCategorySlug } from '../data/products'

const MAX_CAKE_MESSAGE_LEN = 40

export default function ProductDetailPage() {
  const { productId } = useParams()
  const { addItem } = useCart()
  const { products: allProducts } = useProducts()

  const product = allProducts.find((p) => p.id === productId)

  const defaultVariant = useMemo(() => {
    if (!product) return null
    return product.variants.find((v) => v.stock > 0) || product.variants[0]
  }, [product])

  const [selectedVariantId, setSelectedVariantId] = useState(
    () => defaultVariant?.id || ''
  )
  const [isEggless, setIsEggless] = useState(() =>
    product ? product.egglessOnly : false
  )
  const [cakeMessage, setCakeMessage] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  // Reset local option state when navigating between products
  const [lastProductId, setLastProductId] = useState(productId)
  if (productId !== lastProductId) {
    setLastProductId(productId)
    const nextDef =
      product?.variants.find((v) => v.stock > 0) || product?.variants[0]
    setSelectedVariantId(nextDef?.id || '')
    setIsEggless(product ? product.egglessOnly : false)
    setCakeMessage('')
    setQuantity(1)
    setJustAdded(false)
  }

  if (!product) {
    return (
      <div className="bg-cream py-24">
        <div className="mx-auto max-w-xl rounded-2xl border border-cocoa/12 bg-white px-6 py-16 text-center">
          <h1 className="font-serif text-3xl font-semibold text-cocoa">
            Treat not found
          </h1>
          <p className="mt-2.5 text-sm text-cocoa-muted">
            The product ID you visited is unavailable in our sample catalogue.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex h-12 items-center rounded-full bg-cocoa px-7 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ||
    product.variants[0]

  const unitPrice =
    activeVariant.price +
    (isEggless && !product.egglessOnly ? product.egglessSurcharge : 0)

  const inStock = activeVariant.stock > 0

  const variantGroupLabel =
    product.category === 'Cakes'
      ? 'Select Cake Weight'
      : product.category === 'Cupcakes' || product.category === 'Donuts'
        ? 'Select Piece or Box Size'
        : 'Portion'

  const handleVariantChange = (id) => {
    setSelectedVariantId(id)
    const nextVar = product.variants.find((v) => v.id === id)
    if (nextVar && quantity > nextVar.stock) {
      setQuantity(Math.max(1, nextVar.stock))
    }
  }

  const handleAddToCart = () => {
    if (!inStock) return
    addItem({
      product,
      variant: activeVariant,
      isEggless: product.egglessOnly ? true : isEggless,
      cakeMessage: product.supportsCakeMessage ? cakeMessage : '',
      quantity,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1800)
  }

  const relatedProducts = allProducts.filter(
    (p) => p.id !== product.id && p.collectionSlug === product.collectionSlug
  ).slice(0, 3)

  return (
    <div className="bg-cream pb-24 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-12 lg:pt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-cocoa-muted">
          <Link to="/" className="hover:text-cocoa">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            to="/shop"
            className="hover:text-cocoa"
          >
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link
            to={`/shop/${toCategorySlug(product.category)}`}
            className="hover:text-cocoa"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-cocoa">{product.name}</span>
        </nav>

        {/* Two-Column Split */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Authentic Product Image */}
          <div className="lg:col-span-6">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-cocoa/12 bg-white p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-blush/20">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className={`h-full w-full object-cover ${
                    inStock ? '' : 'opacity-75'
                  }`}
                />
                {!inStock && (
                  <div className="absolute left-4 top-4">
                    <OutOfStockBadge />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Configuration & Add to Cart */}
          <div className="lg:col-span-6 lg:py-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-blush px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-cocoa">
                {product.collectionName} &middot; {product.category}
              </span>
              {product.egglessOnly ? (
                <EgglessBadge label="100% Eggless" />
              ) : !product.egglessSupported ? (
                <EggBadge />
              ) : null}
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.02em] text-cocoa sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-bold text-cocoa tabular-nums sm:text-3xl">
                {formatPrice(unitPrice)}
              </span>
              {inStock ? (
                <span className="text-xs font-semibold text-eggless">
                  In stock ({activeVariant.stock} available)
                </span>
              ) : (
                <span className="text-xs font-semibold text-berry-error">
                  Currently out of stock
                </span>
              )}
            </div>

            <p className="mt-4 max-w-[54ch] text-sm sm:text-base leading-relaxed text-cocoa/85">
              {product.description}
            </p>

            <hr className="my-6 border-cocoa/12" />

            <div className="space-y-6">
              {/* Weight / Box / Portion Selector */}
              {product.variants.length > 1 ? (
                <VariantPillGroup
                  label={variantGroupLabel}
                  options={product.variants}
                  selectedId={activeVariant.id}
                  onSelect={handleVariantChange}
                  renderMeta={(opt, isSelected) => (
                    <span
                      className={`text-xs tabular-nums ${
                        isSelected ? 'text-blush' : 'text-cocoa-muted'
                      }`}
                    >
                      {formatPrice(opt.price)}
                    </span>
                  )}
                />
              ) : (
                <div>
                  <span className="text-sm font-semibold text-cocoa">
                    Serving Format
                  </span>
                  <p className="mt-1.5 inline-block rounded-full border border-cocoa/20 bg-white px-4 py-2 text-sm font-medium text-cocoa">
                    {activeVariant.label}
                  </p>
                </div>
              )}

              {/* Eggless Option */}
              {product.egglessSupported && !product.egglessOnly && (
                <div>
                  <span className="text-sm font-semibold text-cocoa">
                    Dietary Preference
                  </span>
                  <div
                    className="mt-2.5 flex flex-wrap gap-2.5"
                    role="radiogroup"
                    aria-label="Dietary preference"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={!isEggless}
                      onClick={() => setIsEggless(false)}
                      className={`inline-flex min-h-[44px] items-center rounded-full px-5 text-sm font-semibold transition-all cursor-pointer ${
                        !isEggless
                          ? 'bg-cocoa text-cream ring-2 ring-rose ring-offset-2 ring-offset-cream'
                          : 'border border-cocoa/25 bg-white text-cocoa hover:border-cocoa hover:bg-blush/35'
                      }`}
                    >
                      Classic (Contains Egg)
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={isEggless}
                      onClick={() => setIsEggless(true)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all cursor-pointer ${
                        isEggless
                          ? 'bg-cocoa text-cream ring-2 ring-rose ring-offset-2 ring-offset-cream'
                          : 'border border-cocoa/25 bg-white text-cocoa hover:border-cocoa hover:bg-blush/35'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full bg-eggless"
                        aria-hidden="true"
                      />
                      <span>
                        Eggless
                        {product.egglessSurcharge > 0
                          ? ` (+${formatPrice(product.egglessSurcharge)})`
                          : ''}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Short Personalised Cake Message */}
              {product.supportsCakeMessage && (
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="cake-message"
                      className="text-sm font-semibold text-cocoa"
                    >
                      Personalised Message on Cake (Optional)
                    </label>
                    <span className="text-xs font-medium text-cocoa-muted tabular-nums">
                      {cakeMessage.length} / {MAX_CAKE_MESSAGE_LEN}
                    </span>
                  </div>
                  <input
                    id="cake-message"
                    type="text"
                    maxLength={MAX_CAKE_MESSAGE_LEN}
                    value={cakeMessage}
                    onChange={(e) => setCakeMessage(e.target.value)}
                    placeholder="e.g., Happy Birthday Maya"
                    className="mt-2 h-12 w-full rounded-xl border border-cocoa/22 bg-white px-4 text-sm text-cocoa placeholder:text-cocoa-muted focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/60"
                  />
                  <p className="mt-1.5 text-xs text-cocoa-muted">
                    Hand-piped in chocolate onto the cake or cake board.
                  </p>
                </div>
              )}

              {/* Quantity & Add to Cart Row */}
              <div className="space-y-3 pt-2">
                {inStock && quantity > 1 && (
                  <p className="text-xs font-medium text-cocoa-muted tabular-nums">
                    {quantity} &times; {formatPrice(unitPrice)} ={' '}
                    <span className="font-bold text-cocoa">
                      {formatPrice(unitPrice * quantity)}
                    </span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <div className={!inStock ? 'opacity-45 pointer-events-none' : ''}>
                    <span className="sr-only">Quantity</span>
                    <QuantityStepper
                      value={quantity}
                      max={inStock ? activeVariant.stock : 1}
                      onChange={setQuantity}
                    />
                  </div>

                  <button
                    type="button"
                    disabled={!inStock}
                    onClick={handleAddToCart}
                    className="inline-flex h-12 flex-1 min-w-[210px] items-center justify-center gap-2 rounded-full bg-cocoa px-8 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep disabled:bg-cocoa/35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Added to Treat Box</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {inStock
                            ? `Add to Cart · ${formatPrice(unitPrice * quantity)}`
                            : 'Out of Stock'}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Treats */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 border-t border-cocoa/12 pt-14">
            <h2 className="font-serif text-2xl font-medium text-cocoa sm:text-3xl">
              More from {product.collectionName}
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-cocoa/15 bg-white/95 px-5 py-3 backdrop-blur-md md:hidden">
        <div>
          <p className="text-[11px] font-medium text-cocoa-muted">
            {activeVariant.label}
          </p>
          <p className="text-lg font-bold text-cocoa tabular-nums">
            {formatPrice(unitPrice * quantity)}
          </p>
        </div>
        <button
          type="button"
          disabled={!inStock}
          onClick={handleAddToCart}
          className="inline-flex h-11 flex-1 max-w-[210px] items-center justify-center rounded-full bg-cocoa px-5 text-sm font-semibold text-cream disabled:bg-cocoa/35"
        >
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  )
}
