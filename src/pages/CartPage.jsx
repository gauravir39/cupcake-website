import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import { EgglessBadge } from '../components/Badge'
import { QuantityStepper } from '../components/ProductOptionPills'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function CartPage() {
  const {
    items,
    totalItems,
    subtotal,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()

  return (
    <div className="bg-cream min-h-[75vh] py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-cocoa-muted">
          <Link to="/" className="hover:text-cocoa">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-cocoa">Shopping Cart</span>
        </nav>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-cocoa sm:text-4xl">
            Your Treat Box
          </h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold text-cocoa-muted underline underline-offset-4 hover:text-berry-error cursor-pointer"
            >
              Clear all items
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-cocoa/12 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush/60 text-cocoa">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-medium text-cocoa">
              Your treat box is currently empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-cocoa-muted">
              Discover celebration cakes, frosted cupcakes, glazed donuts,
              croissants, brownies, and cheesecakes made fresh daily.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/shop"
                className="inline-flex h-12 items-center rounded-full bg-cocoa px-7 text-sm font-semibold text-cream hover:bg-cocoa-deep"
              >
                Continue Shopping
              </Link>
              <Link
                to="/collections/signature-collection"
                className="inline-flex h-12 items-center rounded-full bg-blush px-7 text-sm font-semibold text-cocoa hover:bg-rose"
              >
                Signature Collection
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Cart Line Items */}
            <div className="space-y-4 lg:col-span-8">
              {items.map((item) => (
                <article
                  key={item.cartKey}
                  className="flex flex-col gap-4 rounded-2xl border border-cocoa/12 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <Link
                    to={`/products/${item.productId}`}
                    className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-blush/20 sm:h-28 sm:w-24"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cocoa-muted">
                      {item.collectionName} &middot; {item.category}
                    </p>
                    <Link
                      to={`/products/${item.productId}`}
                      className="mt-1 block font-serif text-xl font-medium text-cocoa hover:underline"
                    >
                      {item.name}
                    </Link>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-cocoa">
                        {item.variantLabel}
                      </span>
                      {item.isEggless && <EgglessBadge label="Eggless" />}
                    </div>

                    {item.cakeMessage && (
                      <p className="mt-2.5 inline-block rounded-lg bg-blush/45 px-3 py-1.5 text-xs italic text-cocoa">
                        Cake message: &ldquo;{item.cakeMessage}&rdquo;
                      </p>
                    )}

                    {item.quantity >= item.stock && item.stock > 0 && (
                      <p className="mt-2 text-xs font-medium text-cocoa-muted">
                        Max stock reached ({item.stock} available)
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-cocoa/10 pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <div className="flex items-center gap-3">
                      <QuantityStepper
                        size="sm"
                        value={item.quantity}
                        max={item.stock}
                        onChange={(q) => updateQuantity(item.cartKey, q)}
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartKey)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-cocoa-muted hover:bg-berry-bg hover:text-berry-error cursor-pointer"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-cocoa tabular-nums">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </p>
                      <p className="text-xs text-cocoa-muted tabular-nums">
                        {formatPrice(item.unitPrice)} each
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-cocoa/12 bg-white p-6">
                <h2 className="font-serif text-2xl font-medium text-cocoa">
                  Order Summary
                </h2>
                <div className="mt-5 space-y-3 border-b border-cocoa/12 pb-5 text-sm">
                  <div className="flex justify-between text-cocoa-muted">
                    <span>Items ({totalItems})</span>
                    <span className="font-semibold text-cocoa tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-cocoa-muted">
                    <span>Checkout Mode</span>
                    <span className="font-semibold text-cocoa">
                      Guest Checkout
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-base font-semibold text-cocoa">
                    Estimated Subtotal
                  </span>
                  <span className="text-2xl font-bold text-cocoa tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-cocoa px-6 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/shop"
                  className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-cocoa/20 text-sm font-semibold text-cocoa hover:bg-blush/35"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
