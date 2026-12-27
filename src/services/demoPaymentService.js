export const PAYMENT_MODE = 'DEMO'
export const ORDERS_STORAGE_KEY = 'tlw_demo_orders_v1'
export const PENDING_PAYMENT_KEY = 'tlw_pending_payment_v1'

function randomHex(length = 6) {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    const bytes = new Uint8Array(Math.ceil(length / 2))
    globalThis.crypto.getRandomValues(bytes)
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, length)
      .toUpperCase()
  }
  return Math.floor(Math.random() * 16 ** length)
    .toString(16)
    .padStart(length, '0')
    .toUpperCase()
}

function dateStamp(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}${m}${d}`
}

export function createIdempotencyKey() {
  return `TLW-PAY-${Date.now().toString(36).toUpperCase()}-${randomHex(6)}`
}

export function generateOrderId(date = new Date()) {
  return `TLW-${dateStamp(date)}-${randomHex(6)}`
}

export function generatePaymentRef(date = new Date()) {
  return `DEMO-${dateStamp(date)}-${randomHex(6)}`
}

function getDefaultStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null
  }
}

export function loadSavedOrders(storage = getDefaultStorage()) {
  if (!storage) return []
  try {
    const raw = storage.getItem(ORDERS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function findOrderByIdempotencyKey(idempotencyKey, storage = getDefaultStorage()) {
  if (!idempotencyKey) return null
  const orders = loadSavedOrders(storage)
  return orders.find((o) => o.idempotencyKey === idempotencyKey) || null
}

export function saveOrderRecord(order, storage = getDefaultStorage()) {
  const orders = loadSavedOrders(storage)
  if (order.idempotencyKey && orders.some((o) => o.idempotencyKey === order.idempotencyKey)) {
    return orders.find((o) => o.idempotencyKey === order.idempotencyKey)
  }
  const next = [order, ...orders]
  if (storage) {
    try {
      storage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }
  return order
}

/**
 * Simulated payment adapter structured so a future real gateway
 * (e.g., Razorpay / Stripe backend verification) can replace this module
 * without rewriting CheckoutPage or PaymentPage.
 */
export async function processDemoPayment({
  idempotencyKey,
  orderPayload,
  outcome = 'success',
  delayMs = 1100,
  storage = getDefaultStorage(),
}) {
  if (!orderPayload || !Array.isArray(orderPayload.items) || orderPayload.items.length === 0) {
    return {
      status: 'failed',
      code: 'EMPTY_ORDER',
      message: 'Your cart is empty. Please add items before attempting payment.',
    }
  }

  const finalAmount = Number(orderPayload.finalTotal ?? orderPayload.subtotal ?? 0)
  if (!Number.isFinite(finalAmount) || finalAmount <= 0) {
    return {
      status: 'failed',
      code: 'INVALID_AMOUNT',
      message: 'The payable amount is invalid. Please return to checkout and try again.',
    }
  }

  // Idempotency guard: return the existing order instead of creating duplicates
  const existingOrder = findOrderByIdempotencyKey(idempotencyKey, storage)
  if (existingOrder) {
    return {
      status: 'success',
      duplicatePrevented: true,
      order: existingOrder,
    }
  }

  if (delayMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, delayMs))
  }

  if (outcome === 'fail') {
    return {
      status: 'failed',
      code: 'DEMO_PAYMENT_DECLINED',
      message:
        'Demo payment was declined (simulated failure). No money was charged and your cart and delivery details are still saved—please retry.',
    }
  }

  const now = new Date()
  const order = {
    orderNumber: generateOrderId(now),
    idempotencyKey: idempotencyKey || createIdempotencyKey(),
    createdAt: now.toLocaleString(),
    createdAtISO: now.toISOString(),
    paymentMode: PAYMENT_MODE,
    paymentStatus: 'DEMO_PAID',
    orderStatus: 'CONFIRMED',
    demoPaymentRef: generatePaymentRef(now),
    customer: orderPayload.customer,
    address: orderPayload.address,
    deliveryDate: orderPayload.deliveryDate,
    deliveryTime: orderPayload.deliveryTime,
    items: orderPayload.items.map((item) => ({ ...item })),
    subtotal: Number(orderPayload.subtotal ?? finalAmount),
    deliveryCharge: Number(orderPayload.deliveryCharge ?? 0),
    finalTotal: finalAmount,
  }

  const savedOrder = saveOrderRecord(order, storage)
  return {
    status: 'success',
    duplicatePrevented: savedOrder.orderNumber !== order.orderNumber,
    order: savedOrder,
  }
}
