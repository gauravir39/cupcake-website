import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  IndianRupee,
  Info,
  Package,
  ShoppingBag,
} from 'lucide-react'
import { formatPrice, SAMPLE_PRODUCTS } from '../../data/products'
import { loadSavedOrders } from '../../services/demoPaymentService'

export function computeAdminOverviewMetrics(products = [], demoOrders = []) {
  const totalProducts = products.length
  const totalOrders = demoOrders.length
  const pendingOrders = demoOrders.filter(
    (order) =>
      order.orderStatus === 'PENDING' ||
      order.orderStatus === 'CONFIRMED' ||
      order.orderStatus === 'PREPARING'
  ).length
  const totalRevenue = demoOrders.reduce(
    (sum, order) => sum + Number(order.finalTotal ?? order.subtotal ?? 0),
    0
  )

  return {
    totalProducts,
    totalOrders,
    pendingOrders,
    totalRevenue,
  }
}

const SECTION_LINKS = [
  {
    title: 'Manage Products',
    description: 'Add, edit, or update bakery items across collections.',
    to: '/admin/products',
  },
  {
    title: 'Manage Categories',
    description: 'Organise Signature Collection and Little Delights categories.',
    to: '/admin/categories',
  },
  {
    title: 'Manage Inventory',
    description: 'Monitor stock counts for cakes, boxes, and pastries.',
    to: '/admin/inventory',
  },
  {
    title: 'Manage Orders',
    description: 'Review incoming guest orders and demo payment status.',
    to: '/admin/orders',
  },
]

export default function AdminOverviewPage() {
  const demoOrders = useMemo(() => loadSavedOrders(), [])
  const metrics = useMemo(
    () => computeAdminOverviewMetrics(SAMPLE_PRODUCTS, demoOrders),
    [demoOrders]
  )

  const summaryCards = [
    {
      label: 'Total Products',
      value: String(metrics.totalProducts),
      meta: 'Sample catalogue items',
      icon: Package,
      accent: 'bg-blush/65 text-cocoa',
    },
    {
      label: 'Total Orders',
      value: String(metrics.totalOrders),
      meta: 'Demo orders stored locally',
      icon: ShoppingBag,
      accent: 'bg-cream text-cocoa',
    },
    {
      label: 'Pending Orders',
      value: String(metrics.pendingOrders),
      meta: 'Awaiting fulfilment (demo)',
      icon: Clock,
      accent: 'bg-amber-bg text-amber-warn',
    },
    {
      label: 'Total Revenue',
      value: formatPrice(metrics.totalRevenue),
      meta: 'Demo orders only',
      icon: IndianRupee,
      accent: 'bg-eggless-bg text-eggless',
    },
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-blush px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-cocoa">
            Dashboard Overview
          </span>
          <h1 className="mt-2.5 font-serif text-3xl font-semibold tracking-[-0.02em] text-cocoa sm:text-4xl">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-cocoa-muted">
            Here is a quick snapshot of The Little Whisk prototype store.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose bg-white px-4 py-1.5 text-xs font-semibold text-cocoa">
          Demo Data Active
        </span>
      </div>

      {/* Clear Demo Data Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-rose/80 bg-blush/40 p-4 text-sm text-cocoa">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-cocoa" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-cocoa/90 sm:text-sm">
          <strong className="font-semibold">Demo Data Notice:</strong> Product
          counts come from the sample storefront catalogue, and order/revenue
          totals come strictly from locally saved demo payments. No backend
          database is connected yet.
        </p>
      </div>

      {/* 4 Summary Cards */}
      <section aria-label="Store summary metrics" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <article
              key={card.label}
              className="rounded-2xl border border-cocoa/12 bg-white p-6 shadow-[var(--shadow-bakery-soft)] transition-all hover:border-cocoa/25"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-cocoa-muted">
                  {card.label}
                </p>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-4 font-serif text-3xl font-semibold text-cocoa tabular-nums">
                {card.value}
              </p>
              <p className="mt-1.5 text-xs text-cocoa-muted">{card.meta}</p>
            </article>
          )
        })}
      </section>

      {/* Quick Navigation to Planned Management Sections */}
      <section aria-labelledby="admin-sections-heading">
        <h2
          id="admin-sections-heading"
          className="font-serif text-2xl font-medium text-cocoa"
        >
          Management Sections
        </h2>
        <p className="mt-1 text-sm text-cocoa-muted">
          Use the sidebar or links below to move between admin areas. Individual
          management tools will be implemented next.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SECTION_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-cocoa/12 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-rose hover:shadow-[var(--shadow-bakery-soft)]"
            >
              <div>
                <h3 className="font-serif text-lg font-medium text-cocoa">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-cocoa-muted">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-cocoa transition-colors group-hover:bg-blush">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
