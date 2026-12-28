import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  Clock,
  Heart,
  IndianRupee,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react'
import { useProducts } from '../../context/ProductContext'
import { formatPrice } from '../../data/products'
import { loadSavedOrders } from '../../services/demoPaymentService'
import {
  buildDecemberRevenueSeries,
  computeAdminDashboardStats,
} from '../../utils/adminMetrics'

function buildSmoothPath(points) {
  if (points.length < 2) return ''
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return d
}

function formatAxisTick(value) {
  if (value === 0) return '0'
  if (value >= 1000) {
    const k = value / 1000
    return Number.isInteger(k) ? `${k}k` : `${k.toFixed(1)}k`
  }
  return String(value)
}

function RevenueChart({ orders, range }) {
  const { points: rawPoints, yMax, hasRevenue } = useMemo(
    () => buildDecemberRevenueSeries(orders, range),
    [orders, range]
  )

  const width = 560
  const height = 220
  const padLeft = 44
  const padRight = 18
  const padTop = 16
  const padBottom = 34
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom

  const points = rawPoints.map((pt, idx) => ({
    x:
      rawPoints.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (rawPoints.length - 1)) * plotW,
    y: padTop + plotH - (pt.value / yMax) * plotH,
    label: pt.label,
    val: pt.value,
  }))

  const linePath = buildSmoothPath(points)
  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${
          points[0].x
        } ${padTop + plotH} Z`
      : ''

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((r) => Math.round(r * yMax))

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Actual order revenue trend for ${range}`}
      >
        <defs>
          <linearGradient id="adminRevGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFAAB6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FCE9EC" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {ticks.map((tick) => {
          const y = padTop + plotH - (tick / yMax) * plotH
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#EFE0D9"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#8A6A5A"
              >
                {formatAxisTick(tick)}
              </text>
            </g>
          )
        })}

        {areaPath && <path d={areaPath} fill="url(#adminRevGradient)" />}

        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="#D87D8E"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
        )}

        {points.map((pt) => (
          <g key={pt.label}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r="4.5"
              fill="#FFFFFF"
              stroke="#D87D8E"
              strokeWidth="2.4"
            />
            <text
              x={pt.x}
              y={height - 10}
              textAnchor="middle"
              fontSize="11"
              fill="#8A6A5A"
            >
              {pt.label}
            </text>
          </g>
        ))}
      </svg>

      {!hasRevenue && (
        <p className="mt-1 text-center text-xs text-[#8A6A5A]">
          No completed orders yet since Dec 01. Revenue updates automatically as
          orders are placed.
        </p>
      )}
    </div>
  )
}

export default function AdminOverviewPage() {
  const [range, setRange] = useState('Since Dec 01')
  const { products } = useProducts()
  const savedOrders = useMemo(() => loadSavedOrders(), [])

  const stats = useMemo(
    () => computeAdminDashboardStats(products, savedOrders),
    [products, savedOrders]
  )

  const recentOrders = useMemo(
    () =>
      savedOrders.slice(0, 5).map((order) => ({
        id: order.orderNumber,
        customer: order.customer?.fullName || 'Guest Customer',
        amount: Number(order.finalTotal ?? order.subtotal ?? 0),
        status:
          String(order.orderStatus || '').toUpperCase() === 'PENDING'
            ? 'Pending'
            : 'Confirmed',
      })),
    [savedOrders]
  )

  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      {/* Greeting Header */}
      <div>
        <h1 className="flex flex-wrap items-center gap-2 font-serif text-3xl font-bold tracking-[-0.02em] text-[#4A2E22] sm:text-[34px]">
          <span>Welcome back, Admin!</span>
          <Heart
            className="h-6 w-6 fill-[#E88B9D] text-[#E88B9D]"
            aria-hidden="true"
          />
        </h1>
        <p className="mt-1 text-sm text-[#7D5E4F] sm:text-[15px]">
          Here&apos;s what&apos;s happening with your bakery today.
        </p>
      </div>

      {/* 4 Pastel Summary Cards — Real Stats Only */}
      <section
        aria-label="Bakery summary metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {/* Total Products */}
        <article className="flex items-center gap-4 rounded-[20px] border border-[#F5DADA] bg-[#FCEAEA] px-5 py-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F6D5D9]">
            <img
              src="/images/splash-cupcake.png"
              alt=""
              aria-hidden="true"
              className="h-11 w-11 object-contain"
              draggable={false}
            />
          </div>
          <div>
            <p className="font-serif text-[32px] font-bold leading-none text-[#4A2E22] tabular-nums">
              {stats.totalProducts}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Total Products
            </p>
          </div>
        </article>

        {/* Total Orders */}
        <article className="flex items-center gap-4 rounded-[20px] border border-[#F5DFC6] bg-[#FFF0DE] px-5 py-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#FAE0C3] text-[#5C3D2E]">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-[32px] font-bold leading-none text-[#4A2E22] tabular-nums">
              {stats.totalOrders}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Total Orders
            </p>
          </div>
        </article>

        {/* Pending Orders */}
        <article className="flex items-center gap-4 rounded-[20px] border border-[#E2D9F3] bg-[#F1ECFA] px-5 py-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#DFD7F2] text-[#5C3D2E]">
            <Clock className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-[32px] font-bold leading-none text-[#4A2E22] tabular-nums">
              {stats.pendingOrders}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Pending Orders
            </p>
          </div>
        </article>

        {/* Total Revenue */}
        <article className="flex items-center gap-4 rounded-[20px] border border-[#F4CED6] bg-[#FDE6EB] px-5 py-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F5CCD5] text-[#5C3D2E]">
            <IndianRupee className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-serif text-[28px] font-bold leading-none text-[#4A2E22] tabular-nums">
              {formatPrice(stats.totalRevenue)}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Total Revenue
            </p>
            <p className="text-[11px] font-medium text-[#8A6A5A]">
              (Demo Orders)
            </p>
          </div>
        </article>
      </section>

      {/* Revenue Overview Chart & Recent Orders Table */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Revenue Overview */}
        <section className="rounded-[20px] border border-[#EFE0D9] bg-white p-5 shadow-[0_6px_20px_-10px_rgba(74,46,34,0.08)] sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#4A2E22]">
              <TrendingUp className="h-5 w-5 text-[#6B4A3A]" aria-hidden="true" />
              <span>Revenue Overview</span>
            </h2>

            <div className="relative">
              <select
                value={range}
                onChange={(e) => setRange(e.target.value)}
                aria-label="Select revenue date range"
                className="appearance-none rounded-xl border border-[#EBDDD5] bg-[#FFF9F4] py-1.5 pl-3.5 pr-8 text-xs font-semibold text-[#5C3D2E] focus:border-[#D87D8E] focus:outline-none cursor-pointer"
              >
                <option value="Since Dec 01">Since Dec 01</option>
                <option value="Last 14 Days">Last 14 Days</option>
                <option value="Last 7 Days">Last 7 Days</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B4A3A]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="mt-4">
            <RevenueChart orders={savedOrders} range={range} />
          </div>
        </section>

        {/* Recent Orders */}
        <section className="rounded-[20px] border border-[#EFE0D9] bg-white p-5 shadow-[0_6px_20px_-10px_rgba(74,46,34,0.08)] sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#4A2E22]">
              <ClipboardList className="h-5 w-5 text-[#6B4A3A]" aria-hidden="true" />
              <span>Recent Orders</span>
            </h2>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#C96B7E] transition-colors hover:text-[#9E4658]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-[#FFF9F4] px-5 py-10 text-center">
              <ShoppingBag
                className="h-8 w-8 text-[#D8B4BC]"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-semibold text-[#4A2E22]">
                No orders placed yet
              </p>
              <p className="mt-1 max-w-[240px] text-xs text-[#8A6A5A]">
                Orders placed through the storefront checkout and demo payment
                will appear here live.
              </p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[340px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[#F2E5DE] text-[12px] font-medium text-[#8A6A5A]">
                    <th className="pb-2.5 pr-2 font-medium">Order ID</th>
                    <th className="pb-2.5 pr-2 font-medium">Customer</th>
                    <th className="pb-2.5 pr-2 font-medium">Amount</th>
                    <th className="pb-2.5 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F6ECE7]">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="text-[#4A2E22]">
                      <td className="py-3 pr-2 font-semibold tabular-nums whitespace-nowrap">
                        {order.id}
                      </td>
                      <td className="py-3 pr-2 font-medium whitespace-nowrap">
                        {order.customer}
                      </td>
                      <td className="py-3 pr-2 font-medium tabular-nums whitespace-nowrap">
                        {formatPrice(order.amount)}
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${
                            order.status === 'Confirmed'
                              ? 'bg-[#E5F4E6] text-[#2E6F40]'
                              : 'bg-[#FDEEDB] text-[#B86E22]'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Bottom Sweet Success Banner */}
      <section className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#EBD5D9] via-[#E9CFD4] to-[#F3DDE1] px-6 py-5 sm:px-8">
        <div className="relative z-10 flex flex-wrap items-center gap-5">
          <div className="flex shrink-0 items-center gap-2">
            <Heart
              className="h-3.5 w-3.5 -translate-y-2 fill-[#DF9AA7] text-[#DF9AA7]"
              aria-hidden="true"
            />
            <img
              src="/images/splash-cupcake.png"
              alt=""
              aria-hidden="true"
              className="h-16 w-16 object-contain"
              draggable={false}
            />
            <Heart
              className="h-3 w-3 translate-y-2 fill-[#DF9AA7] text-[#DF9AA7]"
              aria-hidden="true"
            />
          </div>

          <span
            aria-hidden="true"
            className="hidden h-12 w-px bg-[#C7A7AE] sm:block"
          />

          <div>
            <p className="font-serif text-2xl italic font-semibold text-[#4A2E22]">
              Sweet Success!
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-[#6B4A3A]">
              <span>Your bakery is growing one order at a time.</span>
              <Heart
                className="h-3.5 w-3.5 fill-[#D98B9D] text-[#D98B9D]"
                aria-hidden="true"
              />
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
