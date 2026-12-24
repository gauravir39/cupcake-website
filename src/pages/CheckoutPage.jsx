import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ShoppingBag,
} from 'lucide-react'
import { EgglessBadge } from '../components/Badge'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import {
  calculateCheckoutTotals,
  DELIVERY_SLOTS,
  getDefaultDeliveryDateISO,
  getLocalTodayISO,
  validateCheckoutForm,
} from '../utils/checkoutValidation'

const DRAFT_STORAGE_KEY = 'tlw_checkout_draft_v1'

function loadDraft() {
  const fallback = {
    fullName: '',
    phone: '',
    email: '',
    addressLine1: '',
    landmark: '',
    city: '',
    postalCode: '',
    deliveryDate: getDefaultDeliveryDateISO(),
    deliveryTime: DELIVERY_SLOTS[1],
  }

  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return fallback
    const todayISO = getLocalTodayISO()
    return {
      ...fallback,
      ...parsed,
      deliveryDate:
        parsed.deliveryDate && parsed.deliveryDate >= todayISO
          ? parsed.deliveryDate
          : fallback.deliveryDate,
      deliveryTime: DELIVERY_SLOTS.includes(parsed.deliveryTime)
        ? parsed.deliveryTime
        : fallback.deliveryTime,
    }
  } catch {
    return fallback
  }
}

export default function CheckoutPage() {
  const { items, totalItems, subtotal } = useCart()
  const [form, setForm] = useState(loadDraft)
  const [errors, setErrors] = useState({})
  const [readyForPayment, setReadyForPayment] = useState(false)

  const todayISO = getLocalTodayISO()
  const totals = calculateCheckoutTotals(subtotal)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form))
    } catch {
      // Ignore storage errors
    }
  }, [form])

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
            Add cakes, cupcakes, or Little Delights to your treat box before
            proceeding to guest checkout.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="inline-flex h-12 items-center rounded-full bg-cocoa px-7 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
            >
              Continue Shopping
            </Link>
            <Link
              to="/cart"
              className="inline-flex h-12 items-center rounded-full border border-cocoa/25 px-7 text-sm font-semibold text-cocoa transition-colors hover:bg-blush/35"
            >
              Return to Cart
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }))
    }
    if (readyForPayment) {
      setReadyForPayment(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateCheckoutForm(form, todayISO)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setReadyForPayment(false)
      return
    }

    setReadyForPayment(true)
  }

  const inputBase =
    'mt-1.5 h-12 w-full rounded-xl border bg-white px-4 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:ring-2 focus:ring-rose/60'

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
              <span className="text-cocoa">Guest Checkout</span>
            </nav>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-cocoa sm:text-4xl">
              Guest Checkout
            </h1>
            <p className="mt-1 text-sm text-cocoa-muted">
              No account needed—enter your customer and delivery details to
              continue.
            </p>
          </div>
          <Link
            to="/cart"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-cocoa underline decoration-rose decoration-2 underline-offset-4 hover:text-cocoa-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Cart</span>
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left Column: Customer & Delivery Details */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Customer Details */}
            <section className="rounded-2xl border border-cocoa/12 bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium text-cocoa">
                1. Customer Details
              </h2>
              <p className="mt-1 text-xs text-cocoa-muted">
                Ordering as a guest—no login or registration required.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-cocoa"
                  >
                    Full Name <span className="text-berry-error">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g., Ananya Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBase} ${
                      errors.fullName
                        ? 'border-berry-error'
                        : 'border-cocoa/22 focus:border-cocoa'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-cocoa"
                  >
                    Mobile Number <span className="text-berry-error">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="e.g., +91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${inputBase} ${
                      errors.phone
                        ? 'border-berry-error'
                        : 'border-cocoa/22 focus:border-cocoa'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-cocoa"
                  >
                    Email Address <span className="text-berry-error">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="e.g., ananya@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBase} ${
                      errors.email
                        ? 'border-berry-error'
                        : 'border-cocoa/22 focus:border-cocoa'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Step 2: Delivery Details */}
            <section className="rounded-2xl border border-cocoa/12 bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium text-cocoa">
                2. Delivery Details
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="addressLine1"
                    className="block text-sm font-semibold text-cocoa"
                  >
                    Complete Delivery Address{' '}
                    <span className="text-berry-error">*</span>
                  </label>
                  <textarea
                    id="addressLine1"
                    rows={3}
                    autoComplete="street-address"
                    value={form.addressLine1}
                    onChange={(e) => updateField('addressLine1', e.target.value)}
                    placeholder="Flat / House No., Building, Street Name, Area"
                    aria-invalid={Boolean(errors.addressLine1)}
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:ring-2 focus:ring-rose/60 ${
                      errors.addressLine1
                        ? 'border-berry-error'
                        : 'border-cocoa/22 focus:border-cocoa'
                    }`}
                  />
                  {errors.addressLine1 && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.addressLine1}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="landmark"
                    className="block text-sm font-semibold text-cocoa"
                  >
                    Landmark / Delivery Note{' '}
                    <span className="text-xs font-normal text-cocoa-muted">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="landmark"
                    type="text"
                    value={form.landmark}
                    onChange={(e) => updateField('landmark', e.target.value)}
                    placeholder="Near park gate, call upon arrival"
                    className={`${inputBase} border-cocoa/22 focus:border-cocoa`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-semibold text-cocoa"
                  >
                    City <span className="text-berry-error">*</span>
                  </label>
                  <input
                    id="city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g., Bengaluru"
                    aria-invalid={Boolean(errors.city)}
                    className={`${inputBase} ${
                      errors.city
                        ? 'border-berry-error'
                        : 'border-cocoa/22 focus:border-cocoa'
                    }`}
                  />
                  {errors.city && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="postalCode"
                    className="block text-sm font-semibold text-cocoa"
                  >
                    PIN Code <span className="text-berry-error">*</span>
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    value={form.postalCode}
                    onChange={(e) =>
                      updateField(
                        'postalCode',
                        e.target.value.replace(/\D/g, '').slice(0, 6)
                      )
                    }
                    placeholder="e.g., 560038"
                    aria-invalid={Boolean(errors.postalCode)}
                    className={`${inputBase} tabular-nums ${
                      errors.postalCode
                        ? 'border-berry-error'
                        : 'border-cocoa/22 focus:border-cocoa'
                    }`}
                  />
                  {errors.postalCode && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.postalCode}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="deliveryDate"
                    className="flex items-center gap-2 text-sm font-semibold text-cocoa"
                  >
                    <Calendar className="h-4 w-4 text-cocoa-muted" aria-hidden="true" />
                    <span>
                      Preferred Delivery Date{' '}
                      <span className="text-berry-error">*</span>
                    </span>
                  </label>
                  <input
                    id="deliveryDate"
                    type="date"
                    min={todayISO}
                    value={form.deliveryDate}
                    onChange={(e) => updateField('deliveryDate', e.target.value)}
                    aria-invalid={Boolean(errors.deliveryDate)}
                    className={`${inputBase} tabular-nums ${
                      errors.deliveryDate
                        ? 'border-berry-error'
                        : 'border-cocoa/22 focus:border-cocoa'
                    }`}
                  />
                  {errors.deliveryDate && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.deliveryDate}</span>
                    </p>
                  )}
                </div>

                <div>
                  <span className="flex items-center gap-2 text-sm font-semibold text-cocoa">
                    <Clock className="h-4 w-4 text-cocoa-muted" aria-hidden="true" />
                    <span>
                      Preferred Delivery Time Slot{' '}
                      <span className="text-berry-error">*</span>
                    </span>
                  </span>
                  <div
                    className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
                    role="radiogroup"
                    aria-label="Preferred delivery time slot"
                  >
                    {DELIVERY_SLOTS.map((slot) => {
                      const active = form.deliveryTime === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => updateField('deliveryTime', slot)}
                          className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all tabular-nums cursor-pointer ${
                            active
                              ? 'border-cocoa bg-blush text-cocoa ring-2 ring-rose/50'
                              : 'border-cocoa/20 bg-white text-cocoa hover:border-cocoa/45'
                          }`}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                  {errors.deliveryTime && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.deliveryTime}</span>
                    </p>
                  )}
                </div>
              </div>

              {readyForPayment && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-eggless/35 bg-cream p-4 text-sm text-cocoa"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-eggless"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">
                      Details validated — ready for payment
                    </p>
                    <p className="mt-0.5 text-xs text-cocoa-muted">
                      Your cart and delivery details are saved. Demo payment
                      processing is not connected at this stage, so no charge or
                      order has been submitted.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-cocoa px-8 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep cursor-pointer"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/cart"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-cocoa/25 bg-white px-6 text-sm font-semibold text-cocoa transition-colors hover:bg-blush/35"
                >
                  Return to Cart
                </Link>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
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
        </form>
      </div>
    </div>
  )
}
