function parseOrderDate(order) {
  if (order?.createdAtISO) {
    const d = new Date(order.createdAtISO)
    if (!Number.isNaN(d.getTime())) return d
  }
  if (order?.orderNumber) {
    // Matches TLW-YYYYMMDD-XXXXXX
    const match = String(order.orderNumber).match(/TLW-(\d{4})(\d{2})(\d{2})-/)
    if (match) {
      const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
      if (!Number.isNaN(d.getTime())) return d
    }
  }
  if (order?.createdAt) {
    const d = new Date(order.createdAt)
    if (!Number.isNaN(d.getTime())) return d
  }
  return null
}

function formatShortDate(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function computeAdminDashboardStats(products = [], orders = []) {
  const totalProducts = products.length
  const totalOrders = orders.length
  const pendingOrders = orders.filter((order) => {
    const status = String(order?.orderStatus || '').toUpperCase()
    return status === 'PENDING' || status === 'CONFIRMED' || status === 'PREPARING'
  }).length
  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order?.finalTotal ?? order?.subtotal ?? 0),
    0
  )

  return {
    totalProducts,
    totalOrders,
    pendingOrders,
    totalRevenue,
  }
}

export function buildDecemberRevenueSeries(
  orders = [],
  range = 'Since Dec 01',
  referenceDate = new Date()
) {
  const today = startOfDay(referenceDate)
  const decStart = new Date(today.getFullYear(), 11, 1) // December 1 of current year

  let start = decStart
  if (range === 'Last 7 Days') {
    const d = new Date(today)
    d.setDate(d.getDate() - 6)
    start = d < decStart ? decStart : d
  } else if (range === 'Last 14 Days') {
    const d = new Date(today)
    d.setDate(d.getDate() - 13)
    start = d < decStart ? decStart : d
  }

  // Ensure start never precedes December 1
  if (today < decStart) {
    start = decStart
  }

  const end = today < start ? start : today
  const totalDays = Math.max(1, Math.round((end - start) / 86400000))
  const bucketCount = Math.min(5, totalDays + 1)

  const buckets = []
  for (let i = 0; i < bucketCount; i++) {
    const offsetDays = Math.round((i / Math.max(1, bucketCount - 1)) * totalDays)
    const d = new Date(start)
    d.setDate(start.getDate() + offsetDays)
    buckets.push({
      date: d,
      label: formatShortDate(d),
      value: 0,
    })
  }

  for (const order of orders) {
    const orderDate = parseOrderDate(order)
    if (!orderDate) continue
    const day = startOfDay(orderDate)
    if (day < start || day > end) continue

    const amount = Number(order?.finalTotal ?? order?.subtotal ?? 0)
    // Assign to the closest bucket at or after the order date
    let targetIdx = buckets.length - 1
    for (let i = 0; i < buckets.length; i++) {
      if (day <= buckets[i].date) {
        targetIdx = i
        break
      }
    }
    buckets[targetIdx].value += amount
  }

  // Cumulative revenue from start of range so the trend shows growth cleanly
  let running = 0
  const points = buckets.map((b) => {
    running += b.value
    return {
      label: b.label,
      value: running,
      bucketRevenue: b.value,
    }
  })

  const maxData = Math.max(...points.map((p) => p.value), 0)
  const yMax =
    maxData === 0
      ? 4000
      : Math.ceil(maxData / 1000) * 1000 + (maxData % 1000 === 0 ? 1000 : 0)

  return {
    points,
    yMax,
    hasRevenue: maxData > 0,
    startLabel: formatShortDate(start),
  }
}
