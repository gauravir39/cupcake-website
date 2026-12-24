import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { EgglessBadge } from '../components/Badge'
import { formatPrice } from '../data/products'

const FALLBACK_SAMPLE_ORDER = {
  orderNumber: 'TLW-PREVIEW-2026',
  createdAt: 'Sample Preview',
  customer: {
    fullName: 'Ananya Sharma',
    phone: '+91 98765 43210',
    email: 'ananya@example.com',
  },
  address: {
    line1: '124 Blossom Terrace, Indiranagar',
    landmark: 'Near Magnolia Park',
    city: 'Bengaluru',
    postalCode: '560038',
  },
  deliveryDate: 'Tomorrow',
  deliveryTime: '1:00 PM – 4:00 PM',
  demoPaymentRef: 'DEMO-884210',
  items: [
    {
      cartKey: 'sample-1',
      name: 'Belgian Chocolate Truffle Cake',
      variantLabel: '1 kg',
      isEggless: true,
      cakeMessage: 'Happy Birthday Maya',
      quantity: 1,
      unitPrice: 1450,
    },
  ],
  subtotal: 1450,
}

export default function OrderConfirmationPage() {
  const location = useLocation()
  const order = location.state?.order || FALLBACK_SAMPLE_ORDER

  return (
    <div className="bg-cream py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-2xl border border-cocoa/12 bg-white">
          {/* Celebratory Soft Blush Banner */}
          <div className="bg-blush/65 px-6 py-8 text-center sm:px-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-eggless shadow-sm">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="mt-4 font-serif text-3xl font-semibold text-cocoa sm:text-4xl">
              Thank you! Your treats are confirmed.
            </h1>
            <p className="mt-1.5 font-serif text-lg text-cocoa/85">
              Happiness in every bite.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <span className="rounded-full bg-cream px-4 py-1.5 text-xs font-bold text-cocoa tabular-nums border border-cocoa/15">
                Order Ref: {order.orderNumber}
              </span>
              <span className="rounded-full bg-eggless-bg px-3.5 py-1.5 text-xs font-semibold text-eggless">
                CONFIRMED
              </span>
              <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-cocoa border border-rose">
                DEMO PAID ({order.demoPaymentRef})
              </span>
            </div>
          </div>

          {/* Order Details */}
          <div className="p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-6 rounded-2xl bg-cream/65 p-5 sm:grid-cols-2">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-cocoa-muted">
                  Delivery Address
                </h2>
                <p className="mt-2 text-sm font-semibold text-cocoa">
                  {order.customer.fullName}
                </p>
                <p className="mt-0.5 text-sm text-cocoa/85">
                  {order.address.line1}
                  {order.address.landmark ? `, ${order.address.landmark}` : ''}
                </p>
                <p className="text-sm text-cocoa/85">
                  {order.address.city} &mdash; {order.address.postalCode}
                </p>
                <p className="mt-1 text-xs text-cocoa-muted">
                  {order.customer.phone}
                  {order.customer.email ? ` · ${order.customer.email}` : ''}
                </p>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-cocoa-muted">
                  Preferred Delivery Schedule
                </h2>
                <p className="mt-2 text-sm font-semibold text-cocoa tabular-nums">
                  {order.deliveryDate}
                </p>
                <p className="mt-0.5 text-sm text-cocoa/85 tabular-nums">
                  {order.deliveryTime}
                </p>
                <p className="mt-2 text-xs text-cocoa-muted">
                  Preview receipt generated in prototype mode (no backend
                  order stored).
                </p>
              </div>
            </div>

            {/* Itemised Breakdown */}
            <div className="mt-8">
              <h2 className="font-serif text-xl font-medium text-cocoa">
                Order Items
              </h2>
              <div className="mt-4 divide-y divide-cocoa/10 border-y border-cocoa/12">
                {order.items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex flex-wrap items-start justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="font-serif text-base font-medium text-cocoa">
                        {item.name}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-semibold text-cocoa">
                          {item.variantLabel}
                        </span>
                        {item.isEggless && <EgglessBadge label="Eggless" />}
                        <span className="text-xs text-cocoa-muted tabular-nums">
                          Qty: {item.quantity} &times; {formatPrice(item.unitPrice)}
                        </span>
                      </div>
                      {item.cakeMessage && (
                        <p className="mt-2 inline-block rounded-lg bg-blush/50 px-2.5 py-1 text-xs italic text-cocoa">
                          Cake message: &ldquo;{item.cakeMessage}&rdquo;
                        </p>
                      )}
                    </div>
                    <p className="text-base font-bold text-cocoa tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-base font-semibold text-cocoa">
                  Total Paid (Demo)
                </span>
                <span className="text-2xl font-bold text-cocoa tabular-nums">
                  {formatPrice(order.subtotal)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="inline-flex h-12 items-center justify-center rounded-full bg-cocoa px-8 text-sm font-semibold text-cream hover:bg-cocoa-deep"
              >
                Continue Shopping
              </Link>
              <Link
                to="/products"
                className="inline-flex h-12 items-center justify-center rounded-full border border-cocoa/25 px-7 text-sm font-semibold text-cocoa hover:bg-blush/35"
              >
                Browse Menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
