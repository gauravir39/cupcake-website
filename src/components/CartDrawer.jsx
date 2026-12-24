import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import { EgglessBadge } from './Badge'
import { QuantityStepper } from './ProductOptionPills'

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart()

  useEffect(() => {
    if (!isDrawerOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isDrawerOpen, closeDrawer])

  if (!isDrawerOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-cocoa/40 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-cocoa/12 bg-white px-6 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-cocoa">
              Your Treat Box
            </h2>
            <p className="text-xs text-cocoa-muted tabular-nums">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cocoa hover:bg-blush/50 cursor-pointer"
            aria-label="Close cart drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Line Items */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-cocoa/10 bg-white p-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blush/60 text-cocoa">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 font-serif text-xl font-medium text-cocoa">
                Your treat box is empty
              </p>
              <p className="mt-1.5 text-sm text-cocoa-muted">
                Explore ready-made celebration cakes, cupcakes, and patisserie
                delights.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-6 inline-flex h-11 items-center rounded-full bg-cocoa px-6 text-sm font-semibold text-cream hover:bg-cocoa-deep"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3.5 rounded-2xl border border-cocoa/12 bg-white p-3.5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-20 shrink-0 rounded-xl object-cover bg-blush/20"
                />
                <div className="flex flex-1 flex-col min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/products/${item.productId}`}
                      onClick={closeDrawer}
                      className="font-serif text-base font-medium leading-snug text-cocoa hover:underline line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.cartKey)}
                      className="shrink-0 rounded-full p-1.5 text-cocoa-muted hover:bg-berry-bg hover:text-berry-error cursor-pointer"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-semibold text-cocoa">
                      {item.variantLabel}
                    </span>
                    {item.isEggless && <EgglessBadge label="Eggless" />}
                  </div>

                  {item.cakeMessage && (
                    <p className="mt-2 rounded-lg bg-blush/45 px-2.5 py-1 text-xs italic text-cocoa">
                      &ldquo;{item.cakeMessage}&rdquo;
                    </p>
                  )}

                  {item.quantity >= item.stock && item.stock > 0 && (
                    <p className="mt-1.5 text-[11px] font-medium text-cocoa-muted">
                      Max {item.stock} available
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <QuantityStepper
                      size="sm"
                      value={item.quantity}
                      max={item.stock}
                      onChange={(q) => updateQuantity(item.cartKey, q)}
                    />
                    <span className="text-sm font-bold text-cocoa tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-cocoa/12 bg-white px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-cocoa-muted">
                Estimated Subtotal
              </span>
              <span className="text-xl font-bold text-cocoa tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="inline-flex h-12 items-center justify-center rounded-full border border-cocoa/30 bg-white text-sm font-semibold text-cocoa transition-colors hover:bg-blush/35"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="inline-flex h-12 items-center justify-center rounded-full bg-cocoa text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
