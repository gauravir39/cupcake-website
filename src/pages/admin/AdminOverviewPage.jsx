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
import { formatPrice, SAMPLE_PRODUCTS } from '../../data/products'
import { loadSavedOrders } from '../../services/demoPaymentService'

const DEMO_RECENT_ORDERS = [
  { id: '#LW1005', customer: 'Ananya Sharma', amount: 1299, status: 'Confirmed' },
  { id: '#LW1004', customer: 'Riya Mehta', amount: 899, status: 'Pending' },
  { id: '#LW1003', customer: 'Aarav Kapoor', amount: 2199, status: 'Confirmed' },
  { id: '#LW1002', customer: 'Diya Sen', amount: 799, status: 'Confirmed' },
  { id: '#LW1001', customer: 'Ishaan Verma', amount: 1499, status: 'Pending' },
]

const REVENUE_SERIES = {
  'Last 7 Days': {
    labels: ['Dec 20', 'Dec 21', 'Dec 22', 'Dec 23', 'Dec 26'],
    values: [18, 29, 24, 48, 62],
  },
  'Last 30 Days': {
    labels: ['Nov 28', 'Dec 05', 'Dec 12', 'Dec 19', 'Dec 26'],
    values: [10, 35, 53, 38, 66],
  },
  'Last 90 Days': {
    labels: ['Oct 01', 'Oct 21', 'Nov 10', 'Dec 02', 'Dec 26'],
    values: [22, 42, 36, 58, 72],
  },
}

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

function RevenueChart({ range }) {
  const series = REVENUE_SERIES[range] || REVENUE_SERIES['Last 30 Days']
  const width = 560
  const height = 220
  const padLeft = 40
  const padRight = 16
  const padTop = 16
  const padBottom = 34
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom
  const maxVal = 80

  const points = series.values.map((val, idx) => ({
    x: padLeft + (idx / (series.values.length - 1)) * plotW,
    y: padTop + plotH - (val / maxVal) * plotH,
    label: series.labels[idx],
    val,
  }))

  const linePath = buildSmoothPath(points)
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    padTop + plotH
  } L ${points[0].x} ${padTop + plotH} Z`

  const ticks = [0, 20, 40, 60, 80]

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Demo revenue trend for ${range}`}
    >
      <defs>
        <linearGradient id="adminRevGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFAAB6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FCE9EC" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Horizontal dashed gridlines + Y labels */}
      {ticks.map((tick) => {
        const y = padTop + plotH - (tick / maxVal) * plotH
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
              {tick === 0 ? '0' : `${tick}k`}
            </text>
          </g>
        )
      })}

      {/* Gradient Area Fill */}
      <path d={areaPath} fill="url(#adminRevGradient)" />

      {/* Smooth Rose Line */}
      <path
        d={linePath}
        fill="none"
        stroke="#D87D8E"
        strokeWidth="2.75"
        strokeLinecap="round"
      />

      {/* Circular Point Markers & X Labels */}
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
  )
}

export default function AdminOverviewPage() {
  const [range, setRange] = useState('Last 30 Days')
  const savedOrders = useMemo(() => loadSavedOrders(), [])

  // Merge live locally saved demo orders with clearly labeled sample demo rows
  const recentOrders = useMemo(() => {
    const mappedSaved = savedOrders.map((order) => ({
      id: order.orderNumber,
      customer: order.customer?.fullName || 'Guest Customer',
      amount: Number(order.finalTotal ?? order.subtotal ?? 0),
      status: order.orderStatus === 'PENDING' ? 'Pending' : 'Confirmed',
    }))
    return [...mappedSaved, ...DEMO_RECENT_ORDERS].slice(0, 5)
  }, [savedOrders])

  const liveRevenue = savedOrders.reduce(
    (sum, order) => sum + Number(order.finalTotal ?? order.subtotal ?? 0),
    0
  )

  const summary = {
    totalProducts: SAMPLE_PRODUCTS.length + 10, // Demo display count (14 catalogue + 10 demo)
    totalOrders: 132 + savedOrders.length,
    pendingOrders:
      28 + savedOrders.filter((o) => o.orderStatus === 'PENDING').length,
    totalRevenue: 78450 + liveRevenue,
  }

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

      {/* 4 Pastel Summary Cards */}
      <section
        aria-label="Bakery summary metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {/* Total Products */}
        <article className="flex items-center gap-4 rounded-[20px] bg-[#FCEAEA] px-5 py-5 border border-[#F5DADA]">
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
              {summary.totalProducts}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Total Products
            </p>
          </div>
        </article>

        {/* Total Orders */}
        <article className="flex items-center gap-4 rounded-[20px] bg-[#FFF0DE] px-5 py-5 border border-[#F5DFC6]">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#FAE0C3] text-[#5C3D2E]">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-[32px] font-bold leading-none text-[#4A2E22] tabular-nums">
              {summary.totalOrders}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Total Orders
            </p>
          </div>
        </article>

        {/* Pending Orders */}
        <article className="flex items-center gap-4 rounded-[20px] bg-[#F1ECFA] px-5 py-5 border border-[#E2D9F3]">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#DFD7F2] text-[#5C3D2E]">
            <Clock className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-[32px] font-bold leading-none text-[#4A2E22] tabular-nums">
              {summary.pendingOrders}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Pending Orders
            </p>
          </div>
        </article>

        {/* Total Revenue (Demo Data) */}
        <article className="flex items-center gap-4 rounded-[20px] bg-[#FDE6EB] px-5 py-5 border border-[#F4CED6]">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F5CCD5] text-[#5C3D2E]">
            <IndianRupee className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-serif text-[28px] font-bold leading-none text-[#4A2E22] tabular-nums">
              {formatPrice(summary.totalRevenue)}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#6B4A3A]">
              Total Revenue
            </p>
            <p className="text-[11px] font-medium text-[#8A6A5A]">
              (Demo Data)
            </p>
          </div>
        </article>
      </section>

      {/* Revenue Overview Chart & Recent Orders Table */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Revenue Overview */}
        <section className="rounded-[20px] border border-[#EFE0D9] bg-white p-5 sm:p-6 lg:col-span-7 shadow-[0_6px_20px_-10px_rgba(74,46,34,0.08)]">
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
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="Last 30 Days">Last 30 Days</option>
                <option value="Last 90 Days">Last 90 Days</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B4A3A]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="mt-4">
            <RevenueChart range={range} />
          </div>
        </section>

        {/* Recent Orders */}
        <section className="rounded-[20px] border border-[#EFE0D9] bg-white p-5 sm:p-6 lg:col-span-5 shadow-[0_6px_20px_-10px_rgba(74,46,34,0.08)]">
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
        </section>
      </div>

      {/* Bottom Sweet Success Banner */}
      <section className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#EBD5D9] via-[#E9CFD4] to-[#F3DDE1] px-6 py-5 sm:px-8">
        <div className="relative z-10 flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2 shrink-0">
            <Heart
              className="h-3.5 w-3.5 fill-[#DF9AA7] text-[#DF9AA7] -translate-y-2"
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
              className="h-3 w-3 fill-[#DF9AA7] text-[#DF9AA7] translate-y-2"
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
