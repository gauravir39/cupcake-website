import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Info,
  Loader2,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { EgglessBadge } from '../components/Badge'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import {
  createIdempotencyKey,
  PENDING_PAYMENT_KEY,
  processDemoPayment,
} from '../services/demoPaymentService'
import { calculateCheckoutTotals } from '../utils/checkoutValidation'

const DRAFT_STORAGE_KEY = 'tlw_checkout_draft_v1'

function loadPendingSession() {
  try {
    const raw = window.sessionStorage.getItem(PENDING_PAYMENT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || !parsed.customer || !parsed.address) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export default function PaymentPage() {
  const { items, totalItems, subtotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [session] = useState(loadPendingSession)
  const [idempotencyKey] = useState(
    () => session?.idempotencyKey || createIdempotencyKey()
  )
  const [outcome, setOutcome] = useState('success')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentError, setPaymentError] = useState(null)

  // Synchronous ref guard prevents rapid double-clicks from launching duplicate submissions
  const inFlightRef = useRef(false)

  const totals = calculateCheckoutTotals(subtotal)

  if (items.length === 0) {
    return (
      <div className="bg-cream min-h-[75vh] py-16">
        <div className="mx-auto max-w-xl rounded-2xl border border-cocoa/12 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush/60 text-cocoa">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-5 font-serif text-3xl font-semibold text-cocoa">
            Your cart is empty
          </h1>
          <p className="mx-auto mt-2.5 max-w-md text-sm text-cocoa-muted">
            Add bakery treats to your cart before proceeding to demo payment.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex h-12 items-center rounded-full bg-cocoa px-7 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="bg-cream min-h-[75vh] py-16">
        <div className="mx-auto max-w-xl rounded-2xl border border-cocoa/12 bg-white px-6 py-16 text-center">
          <h1 className="font-serif text-3xl font-semibold text-cocoa">
            Complete delivery details first
          </h1>
          <p className="mx-auto mt-2.5 max-w-md text-sm text-cocoa-muted">
            Please fill out your customer and delivery details on the guest
            checkout page before proceeding to demo payment.
          </p>
          <Link
            to="/checkout"
            className="mt-7 inline-flex h-12 items-center rounded-full bg-cocoa px-7 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
          >
            Go to Guest Checkout
          </Link>
        </div>
      </div>
    )
  }

  const handlePay = async () => {
    if (inFlightRef.current || isProcessing) return
    inFlightRef.current = true
    setIsProcessing(true)
    setPaymentError(null)

    try {
      const result = await processDemoPayment({
        idempotencyKey,
        outcome,
        orderPayload: {
          customer: session.customer,
          address: session.address,
          deliveryDate: session.deliveryDate,
          deliveryTime: session.deliveryTime,
          items,
          subtotal: totals.subtotal,
          deliveryCharge: totals.deliveryCharge,
          finalTotal: totals.finalTotal,
        },
      })

      if (result.status === 'failed') {
        setPaymentError(result.message)
        return
      }

      try {
        window.sessionStorage.removeItem(PENDING_PAYMENT_KEY)
        window.sessionStorage.removeItem(DRAFT_STORAGE_KEY)
      } catch {
        // Ignore storage errors
      }

      clearCart()
      navigate('/order-confirmation', {
        replace: true,
        state: { order: result.order },
      })
    } finally {
      inFlightRef.current = false
      setIsProcessing(false)
    }
  }

  return (
    <div className="bg-cream min-h-[80vh] py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-cocoa-muted">
              <Link to="/" className="hover:text-cocoa">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link to="/cart" className="hover:text-cocoa">
                Cart
              </Link>
              <span className="mx-2">/</span>
              <Link to="/checkout" className="hover:text-cocoa">
                Checkout
              </Link>
              <span className="mx-2">/</span>
              <span className="text-cocoa">Demo Payment</span>
            </nav>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-cocoa sm:text-4xl">
              Demo Payment
            </h1>
            <p className="mt-1 text-sm text-cocoa-muted">
              Review your order and simulate payment completion—no real money is
              charged.
            </p>
          </div>
          <Link
            to="/checkout"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-cocoa underline decoration-rose decoration-2 underline-offset-4 hover:text-cocoa-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Checkout</span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Demo Payment Controls & Delivery Summary */}
          <div className="space-y-6 lg:col-span-7">
            {/* Explicit Demo Disclosure */}
            <div className="flex items-start gap-3 rounded-2xl border border-rose bg-blush/55 p-5 text-sm text-cocoa">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-cocoa" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  Demo Payment System &mdash; No Real Money Deducted
                </p>
                <p className="mt-1 text-xs leading-relaxed text-cocoa/85">
                  This is a simulated payment step built for prototype testing.
                  No card numbers, UPI PINs, or banking credentials are
                  collected or transmitted.
                </p>
              </div>
            </div>

            {/* Delivery Snapshot */}
            <section className="rounded-2xl border border-cocoa/12 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-medium text-cocoa">
                  Customer &amp; Delivery Details
                </h2>
                <Link
                  to="/checkout"
                  className="text-xs font-semibold text-cocoa underline decoration-rose underline-offset-4 hover:text-cocoa-deep"
                >
                  Edit
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-5 rounded-xl bg-cream/65 p-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted">
                    Recipient
                  </p>
                  <p className="mt-1 font-semibold text-cocoa">
                    {session.customer.fullName}
                  </p>
                  <p className="text-xs text-cocoa/85">{session.customer.phone}</p>
                  <p className="text-xs text-cocoa/85">{session.customer.email}</p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted">
                    Delivery Address &amp; Slot
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-cocoa/85">
                    {session.address.line1}
                    {session.address.landmark ? `, ${session.address.landmark}` : ''}
                    <br />
                    {session.address.city} &mdash; {session.address.postalCode}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-cocoa tabular-nums">
                    {session.deliveryDate} &middot; {session.deliveryTime}
                  </p>
                </div>
              </div>
            </section>

            {/* Simulated Outcome Selector */}
            <section className="rounded-2xl border border-cocoa/12 bg-white p-6 sm:p-7">
              <h2 className="font-serif text-2xl font-medium text-cocoa">
                Simulate Payment Outcome
              </h2>
              <p className="mt-1 text-xs text-cocoa-muted">
                Choose an outcome to test both confirmation and retry flows.
              </p>

              <div
                className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
                role="radiogroup"
                aria-label="Simulated payment outcome"
              >
                <button
                  type="button"
                  role="radio"
                  disabled={isProcessing}
                  aria-checked={outcome === 'success'}
                  onClick={() => {
                    setOutcome('success')
                    setPaymentError(null)
                  }}
                  className={`flex min-h-[56px] items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all disabled:opacity-60 cursor-pointer ${
                    outcome === 'success'
                      ? 'border-cocoa bg-cream text-cocoa ring-2 ring-rose/60'
                      : 'border-cocoa/20 bg-white text-cocoa hover:border-cocoa/45'
                  }`}
                >
                  <ShieldCheck className="h-5 w-5 shrink-0 text-eggless" aria-hidden="true" />
                  <span>Simulate Payment Success</span>
                </button>

                <button
                  type="button"
                  role="radio"
                  disabled={isProcessing}
                  aria-checked={outcome === 'fail'}
                  onClick={() => {
                    setOutcome('fail')
                    setPaymentError(null)
                  }}
                  className={`flex min-h-[56px] items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all disabled:opacity-60 cursor-pointer ${
                    outcome === 'fail'
                      ? 'border-berry-error bg-berry-bg text-berry-error ring-2 ring-berry-error/25'
                      : 'border-cocoa/20 bg-white text-cocoa hover:border-cocoa/45'
                  }`}
                >
                  <AlertCircle className="h-5 w-5 shrink-0 text-berry-error" aria-hidden="true" />
                  <span>Simulate Payment Failure</span>
                </button>
              </div>

              {isProcessing && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex items-center gap-3 rounded-xl border border-rose bg-cream px-4 py-3.5 text-sm font-medium text-cocoa"
                >
                  <Loader2 className="h-5 w-5 shrink-0 animate-spin text-cocoa" aria-hidden="true" />
                  <span>Processing demo payment&hellip; Please wait.</span>
                </div>
              )}

              {paymentError && !isProcessing && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-berry-error/40 bg-berry-bg p-4 text-sm text-berry-error"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Payment Failed (Demo)</p>
                    <p className="mt-0.5 text-xs leading-relaxed">
                      {paymentError}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handlePay}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-cocoa px-8 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep disabled:bg-cocoa/55 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Processing&hellip;</span>
                    </>
                  ) : paymentError ? (
                    <>
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      <span>Retry Demo Payment &middot; {formatPrice(totals.finalTotal)}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Pay {formatPrice(totals.finalTotal)} (Demo)</span>
                    </>
                  )}
                </button>
                <Link
                  to="/checkout"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-cocoa/25 bg-white px-6 text-sm font-semibold text-cocoa transition-colors hover:bg-blush/35"
                >
                  Cancel
                </Link>
              </div>
            </section>
          </div>

          {/* Right Column: Complete Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-cocoa/12 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-cocoa/10 pb-4">
                <h2 className="font-serif text-2xl font-medium text-cocoa">
                  Order Summary
                </h2>
                <span className="text-xs font-semibold text-cocoa-muted tabular-nums">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="mt-4 max-h-[380px] space-y-4 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex gap-3.5 border-b border-cocoa/8 pb-4 last:border-0 last:pb-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-14 shrink-0 rounded-xl object-cover bg-blush/20"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base font-medium leading-snug text-cocoa">
                        {item.name}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-cream px-2 py-0.5 text-[11px] font-semibold text-cocoa">
                          {item.variantLabel}
                        </span>
                        {item.isEggless && <EgglessBadge label="Eggless" />}
                        <span className="text-xs text-cocoa-muted tabular-nums">
                          &times; {item.quantity}
                        </span>
                      </div>
                      {item.cakeMessage && (
                        <p className="mt-1.5 rounded-md bg-blush/45 px-2 py-0.5 text-[11px] italic text-cocoa">
                          &ldquo;{item.cakeMessage}&rdquo;
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 text-sm font-bold text-cocoa tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-cocoa/12 pt-4 text-sm">
                <div className="flex justify-between text-cocoa-muted">
                  <span>Subtotal</span>
                  <span className="font-semibold text-cocoa tabular-nums">
                    {formatPrice(totals.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-cocoa-muted">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-cocoa tabular-nums">
                    {totals.hasConfiguredDeliveryCharge
                      ? formatPrice(totals.deliveryCharge)
                      : 'Not configured'}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t border-cocoa/12 pt-4">
                <span className="text-base font-semibold text-cocoa">
                  Final Payable Amount
                </span>
                <span className="text-2xl font-bold text-cocoa tabular-nums">
                  {formatPrice(totals.finalTotal)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
