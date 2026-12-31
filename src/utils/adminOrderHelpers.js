import { ORDERS_STORAGE_KEY } from '../services/demoPaymentService.js'

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  CANCELLED: 'CANCELLED',
}

// Clearly identifiable demo orders used only when no real checkout demo orders exist yet.
// Ready to be replaced by GET /api/admin/orders from the Spring Boot backend.
export const INITIAL_DEMO_ORDERS = [
  {
    orderNumber: 'TLW-20261229-A104F2',
    createdAt: 'Dec 29, 2026, 10:15 AM',
    createdAtISO: '2026-12-29T04:45:00.000Z',
    paymentMode: 'DEMO',
    paymentStatus: 'DEMO_PAID',
    orderStatus: 'PENDING',
    demoPaymentRef: 'DEMO-20261229-88C12A',
    customer: {
      fullName: 'Ananya Sharma',
      phone: '+91 98765 43210',
      email: 'ananya.sharma@example.com',
    },
    address: {
      line1: '14B Rose Lane, Indiranagar',
      landmark: 'Opposite park gate',
      city: 'Bengaluru',
      postalCode: '560038',
    },
    deliveryDate: '2026-12-31',
    deliveryTime: '4:00 PM – 7:00 PM',
    items: [
      {
        cartKey: 'belgian-chocolate-truffle-cake__1kg__eggless__Happy New Year!',
        productId: 'belgian-chocolate-truffle-cake',
        name: 'Belgian Chocolate Truffle Cake',
        variantLabel: '1 kg',
        isEggless: true,
        cakeMessage: 'Happy New Year!',
        unitPrice: 1450,
        quantity: 1,
        image: '/images/cake-chocolate-truffle.jpg',
      },
    ],
    subtotal: 1450,
    deliveryCharge: 0,
    finalTotal: 1450,
    isDemoSeed: true,
  },
  {
    orderNumber: 'TLW-20261228-B772C9',
    createdAt: 'Dec 28, 2026, 03:40 PM',
    createdAtISO: '2026-12-28T10:10:00.000Z',
    paymentMode: 'DEMO',
    paymentStatus: 'DEMO_PAID',
    orderStatus: 'ACCEPTED',
    demoPaymentRef: 'DEMO-20261228-44D91E',
    customer: {
      fullName: 'Riya Mehta',
      phone: '+91 98200 11223',
      email: 'riya.mehta@example.com',
    },
    address: {
      line1: '402 Maple Residency, Koramangala 4th Block',
      landmark: 'Near bakery square',
      city: 'Bengaluru',
      postalCode: '560034',
    },
    deliveryDate: '2026-12-30',
    deliveryTime: '1:00 PM – 4:00 PM',
    items: [
      {
        cartKey: 'assorted-berry-buttercream-cupcakes__box-6__eggless__',
        productId: 'assorted-berry-buttercream-cupcakes',
        name: 'Blackberry Rose & Vanilla Cupcakes',
        variantLabel: 'Box of 6',
        isEggless: true,
        cakeMessage: '',
        unitPrice: 690,
        quantity: 1,
        image: '/images/cupcakes-assorted.jpg',
      },
      {
        cartKey: 'classic-vanilla-cream-rolls__box-4__eggless__',
        productId: 'classic-vanilla-cream-rolls',
        name: 'Classic Vanilla Cream Rolls',
        variantLabel: 'Box of 4',
        isEggless: true,
        cakeMessage: '',
        unitPrice: 390,
        quantity: 1,
        image: '/images/cream-rolls.jpg',
      },
    ],
    subtotal: 1080,
    deliveryCharge: 0,
    finalTotal: 1080,
    isDemoSeed: true,
  },
  {
    orderNumber: 'TLW-20261227-C903E1',
    createdAt: 'Dec 27, 2026, 06:20 PM',
    createdAtISO: '2026-12-27T12:50:00.000Z',
    paymentMode: 'DEMO',
    paymentStatus: 'DEMO_PAID',
    orderStatus: 'PENDING',
    demoPaymentRef: 'DEMO-20261227-71B3F0',
    customer: {
      fullName: 'Aarav Kapoor',
      phone: '+91 97111 55667',
      email: 'aarav.kapoor@example.com',
    },
    address: {
      line1: '21 Orchid Villas, Whitefield',
      landmark: '',
      city: 'Bengaluru',
      postalCode: '560066',
    },
    deliveryDate: '2026-12-31',
    deliveryTime: '7:00 PM – 10:00 PM',
    items: [
      {
        cartKey: 'crimson-red-velvet-cake__500g__eggless__Congrats Diya',
        productId: 'crimson-red-velvet-cake',
        name: 'Crimson Red Velvet Cake',
        variantLabel: '500 g',
        isEggless: true,
        cakeMessage: 'Congrats Diya',
        unitPrice: 850,
        quantity: 1,
        image: '/images/cake-red-velvet.jpg',
      },
    ],
    subtotal: 850,
    deliveryCharge: 0,
    finalTotal: 850,
    isDemoSeed: true,
  },
]

function getDefaultStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null
  }
}

export function loadAdminOrders(storage = getDefaultStorage()) {
  if (!storage) return INITIAL_DEMO_ORDERS
  try {
    const raw = storage.getItem(ORDERS_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch {
    // Ignore storage errors in demo mode
  }
  return INITIAL_DEMO_ORDERS
}

export function saveAdminOrders(orders, storage = getDefaultStorage()) {
  if (!storage) return
  try {
    storage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  } catch {
    // Ignore storage errors
  }
}

export function updateOrderStatus(orders, orderNumber, nextStatus) {
  const allowed = new Set([
    ORDER_STATUS.PENDING,
    ORDER_STATUS.ACCEPTED,
    ORDER_STATUS.CANCELLED,
    'CONFIRMED',
  ])
  if (!allowed.has(nextStatus)) return orders

  return orders.map((order) =>
    order.orderNumber === orderNumber
      ? { ...order, orderStatus: nextStatus }
      : order
  )
}

export function getOrderStatusMeta(status) {
  const upper = String(status || 'PENDING').toUpperCase()
  if (upper === 'ACCEPTED' || upper === 'CONFIRMED') {
    return {
      label: upper === 'ACCEPTED' ? 'Accepted' : 'Confirmed',
      className: 'bg-[#E5F4E6] text-[#2E6F40]',
    }
  }
  if (upper === 'CANCELLED') {
    return {
      label: 'Cancelled',
      className: 'bg-[#FDF2F2] text-[#9E3B3B]',
    }
  }
  return {
    label: 'Pending',
    className: 'bg-[#FDEEDB] text-[#B86E22]',
  }
}

export function getPaymentStatusLabel(status) {
  const upper = String(status || '').toUpperCase()
  if (upper === 'DEMO_PAID') return 'Demo Paid'
  if (upper === 'PAID') return 'Paid'
  if (upper === 'FAILED') return 'Failed'
  return status || 'Pending'
}

export function formatOrderDate(order) {
  if (order?.createdAtISO) {
    const d = new Date(order.createdAtISO)
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    }
  }
  return order?.createdAt || '—'
}
