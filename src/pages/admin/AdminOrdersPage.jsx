import { useState } from 'react'
import {
  CheckCircle2,
  Eye,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  User,
  X,
  XCircle,
} from 'lucide-react'
import { EgglessBadge } from '../../components/Badge'
import { formatPrice } from '../../data/products'
import {
  formatOrderDate,
  getOrderStatusMeta,
  getPaymentStatusLabel,
  loadAdminOrders,
  ORDER_STATUS,
  saveAdminOrders,
  updateOrderStatus,
} from '../../utils/adminOrderHelpers'

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(() => loadAdminOrders())
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [notice, setNotice] = useState('')

  const selectedOrder =
    orders.find((o) => o.orderNumber === selectedOrderId) || null

  const hasDemoSeedOrders = orders.some((o) => o.isDemoSeed)

  const handleStatusChange = (orderNumber, nextStatus) => {
    const nextOrders = updateOrderStatus(orders, orderNumber, nextStatus)
    setOrders(nextOrders)
    saveAdminOrders(nextOrders)

    const label = nextStatus === ORDER_STATUS.ACCEPTED ? 'accepted' : 'cancelled'
    setNotice(`Order ${orderNumber} marked as ${label}.`)
    window.setTimeout(() => setNotice(''), 2800)
  }

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-[-0.02em] text-[#4A2E22]">
            Manage Orders
          </h1>
          <p className="mt-1 text-sm text-[#7D5E4F]">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'} &middot;
            Review customer details, delivery slots, and accept or cancel orders.
          </p>
        </div>

        {hasDemoSeedOrders && (
          <span className="inline-flex items-center rounded-full border border-[#F0D3D8] bg-[#FCE9EC]/60 px-3.5 py-1.5 text-xs font-semibold text-[#6B4A3A]">
            Demo Order Data Active
          </span>
        )}
      </div>

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-[#CBE4CE] bg-[#E5F4E6] px-4 py-2.5 text-sm font-medium text-[#2E6F40]"
        >
          {notice}
        </div>
      )}

      {/* Orders Table */}
      <section className="overflow-hidden rounded-[20px] border border-[#EFE0D9] bg-white shadow-[0_6px_20px_-10px_rgba(74,46,34,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#F2E5DE] bg-[#FFF9F4] text-xs font-semibold uppercase tracking-[0.06em] text-[#8A6A5A]">
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Mobile Number</th>
                <th className="px-4 py-3.5">Order Date</th>
                <th className="px-4 py-3.5">Delivery Date &amp; Time</th>
                <th className="px-4 py-3.5">Total Amount</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F6ECE7]">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-sm text-[#8A6A5A]"
                  >
                    No customer orders yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const statusMeta = getOrderStatusMeta(order.orderStatus)
                  const total = Number(order.finalTotal ?? order.subtotal ?? 0)
                  return (
                    <tr
                      key={order.orderNumber}
                      className="transition-colors hover:bg-[#FFF9F4]/65"
                    >
                      <td className="px-5 py-4 font-semibold text-[#4A2E22] tabular-nums whitespace-nowrap">
                        {order.orderNumber}
                      </td>
                      <td className="px-4 py-4 font-medium text-[#4A2E22] whitespace-nowrap">
                        {order.customer?.fullName || 'Guest Customer'}
                      </td>
                      <td className="px-4 py-4 text-[#6B4A3A] tabular-nums whitespace-nowrap">
                        {order.customer?.phone || '—'}
                      </td>
                      <td className="px-4 py-4 text-[#6B4A3A] whitespace-nowrap">
                        {formatOrderDate(order)}
                      </td>
                      <td className="px-4 py-4 text-[#4A2E22] whitespace-nowrap">
                        <div className="leading-snug">
                          <p className="font-medium tabular-nums">
                            {order.deliveryDate || '—'}
                          </p>
                          <p className="text-xs text-[#8A6A5A]">
                            {order.deliveryTime || '—'}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-bold text-[#4A2E22] tabular-nums whitespace-nowrap">
                        {formatPrice(total)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusMeta.className}`}
                        >
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedOrderId(order.orderNumber)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E6D5CD] bg-white px-4 text-xs font-semibold text-[#4A2E22] transition-colors hover:bg-[#FCE9EC]/65 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Individual Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-detail-title"
        >
          <div
            className="fixed inset-0 bg-cocoa/40 backdrop-blur-[2px]"
            onClick={() => setSelectedOrderId(null)}
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#EFE0D9] bg-white p-6 shadow-2xl sm:p-7">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#F2E5DE] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2
                    id="order-detail-title"
                    className="font-serif text-2xl font-semibold text-[#4A2E22] tabular-nums"
                  >
                    {selectedOrder.orderNumber}
                  </h2>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      getOrderStatusMeta(selectedOrder.orderStatus).className
                    }`}
                  >
                    {getOrderStatusMeta(selectedOrder.orderStatus).label}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#8A6A5A]">
                  Placed on {formatOrderDate(selectedOrder)} &middot; Delivery:{' '}
                  {selectedOrder.deliveryDate} ({selectedOrder.deliveryTime})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                aria-label="Close order details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#6B4A3A] hover:bg-[#FCE9EC] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Customer Contact & Delivery Address */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#EFE0D9] bg-[#FFF9F4] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#8A6A5A]">
                    Customer Contact
                  </h3>
                  <div className="mt-3 space-y-2 text-sm text-[#4A2E22]">
                    <p className="flex items-center gap-2 font-semibold">
                      <User className="h-4 w-4 text-[#8A6A5A]" aria-hidden="true" />
                      <span>{selectedOrder.customer?.fullName || '—'}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="h-4 w-4 text-[#8A6A5A]" aria-hidden="true" />
                      <span>{selectedOrder.customer?.phone || '—'}</span>
                    </p>
                    <p className="flex items-center gap-2 break-all">
                      <Mail className="h-4 w-4 shrink-0 text-[#8A6A5A]" aria-hidden="true" />
                      <span>{selectedOrder.customer?.email || '—'}</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#EFE0D9] bg-[#FFF9F4] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#8A6A5A]">
                    Delivery Address
                  </h3>
                  <div className="mt-3 flex items-start gap-2 text-sm text-[#4A2E22]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6A5A]" aria-hidden="true" />
                    <div className="leading-relaxed">
                      <p className="font-medium">
                        {selectedOrder.address?.line1 || '—'}
                      </p>
                      {selectedOrder.address?.landmark && (
                        <p className="text-xs text-[#7D5E4F]">
                          Landmark: {selectedOrder.address.landmark}
                        </p>
                      )}
                      <p className="text-xs font-semibold text-[#6B4A3A] tabular-nums">
                        {selectedOrder.address?.city || ''}
                        {selectedOrder.address?.postalCode
                          ? ` — PIN ${selectedOrder.address.postalCode}`
                          : ''}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ordered Products */}
              <div className="rounded-2xl border border-[#EFE0D9] bg-white p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#8A6A5A]">
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ordered Products</span>
                </h3>
                <div className="mt-3 divide-y divide-[#F6ECE7]">
                  {(selectedOrder.items || []).map((item, idx) => (
                    <div
                      key={item.cartKey || idx}
                      className="flex gap-3.5 py-3 first:pt-1 last:pb-1"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-xl bg-blush/25 object-cover"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-base font-medium text-[#4A2E22]">
                          {item.name}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#FFF9F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#6B4A3A]">
                            {item.variantLabel}
                          </span>
                          {item.isEggless && <EgglessBadge label="Eggless" />}
                          <span className="text-xs text-[#8A6A5A] tabular-nums">
                            Qty: {item.quantity}
                          </span>
                        </div>
                        {item.cakeMessage && (
                          <p className="mt-2 inline-block rounded-lg bg-[#FCE9EC]/75 px-3 py-1 text-xs italic text-[#4A2E22]">
                            Cake message: &ldquo;{item.cakeMessage}&rdquo;
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 text-sm font-bold text-[#4A2E22] tabular-nums">
                        {formatPrice(Number(item.unitPrice) * Number(item.quantity))}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Status & Totals */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EFE0D9] bg-[#FFF9F4] p-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#8A6A5A]">
                    Payment Status
                  </p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#2E6F40]">
                    <span className="h-2 w-2 rounded-full bg-[#2E6F40]" aria-hidden="true" />
                    <span>{getPaymentStatusLabel(selectedOrder.paymentStatus)}</span>
                  </p>
                  {selectedOrder.demoPaymentRef && (
                    <p className="mt-0.5 text-[11px] text-[#8A6A5A] font-mono">
                      Ref: {selectedOrder.demoPaymentRef}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-xs font-medium text-[#8A6A5A]">
                    Total Amount
                  </p>
                  <p className="font-serif text-2xl font-bold text-[#4A2E22] tabular-nums">
                    {formatPrice(selectedOrder.finalTotal ?? selectedOrder.subtotal ?? 0)}
                  </p>
                </div>
              </div>
            </div>

            {/* Accept / Cancel Order Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#F2E5DE] pt-4">
              <button
                type="button"
                disabled={selectedOrder.orderStatus === ORDER_STATUS.CANCELLED}
                onClick={() =>
                  handleStatusChange(selectedOrder.orderNumber, ORDER_STATUS.CANCELLED)
                }
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#EABDBD] bg-white px-5 text-sm font-semibold text-[#9E3B3B] transition-colors hover:bg-[#FDF2F2] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <XCircle className="h-4 w-4" aria-hidden="true" />
                <span>Cancel Order</span>
              </button>

              <button
                type="button"
                disabled={selectedOrder.orderStatus === ORDER_STATUS.ACCEPTED}
                onClick={() =>
                  handleStatusChange(selectedOrder.orderNumber, ORDER_STATUS.ACCEPTED)
                }
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2E6F40] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#245932] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Accept Order</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
