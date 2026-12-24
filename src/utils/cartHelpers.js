export function normalizeCakeMessage(cakeMessage = '') {
  return String(cakeMessage).trim().replace(/\s+/g, ' ')
}

export function buildCartKey({ productId, variantId, isEggless, cakeMessage = '' }) {
  const cleanMsg = normalizeCakeMessage(cakeMessage)
  return `${productId}__${variantId}__${isEggless ? 'eggless' : 'classic'}__${cleanMsg}`
}

export function calculateUnitPrice(product, variant, isEggless) {
  const surcharge =
    isEggless && !product.egglessOnly ? Number(product.egglessSurcharge || 0) : 0
  return Number(variant.price) + surcharge
}

export function addCartItem(
  items,
  { product, variant, isEggless = false, cakeMessage = '', quantity = 1 }
) {
  if (!product || !variant) return items
  const availableStock = Number(variant.stock || 0)
  if (availableStock <= 0) return items

  const requestedQty = Math.max(1, Math.floor(Number(quantity) || 1))
  const effectiveEggless = Boolean(product.egglessOnly ? true : isEggless)
  const cleanMsg = product.supportsCakeMessage
    ? normalizeCakeMessage(cakeMessage)
    : ''
  const cartKey = buildCartKey({
    productId: product.id,
    variantId: variant.id,
    isEggless: effectiveEggless,
    cakeMessage: cleanMsg,
  })
  const unitPrice = calculateUnitPrice(product, variant, effectiveEggless)

  const existingIndex = items.findIndex((item) => item.cartKey === cartKey)
  if (existingIndex >= 0) {
    const updated = [...items]
    const current = updated[existingIndex]
    const nextQty = Math.min(availableStock, current.quantity + requestedQty)
    updated[existingIndex] = {
      ...current,
      unitPrice,
      stock: availableStock,
      quantity: nextQty,
    }
    return updated
  }

  return [
    ...items,
    {
      cartKey,
      productId: product.id,
      name: product.name,
      category: product.category,
      collectionName: product.collectionName,
      image: product.image,
      variantId: variant.id,
      variantLabel: variant.label,
      isEggless: effectiveEggless,
      cakeMessage: cleanMsg,
      unitPrice,
      stock: availableStock,
      quantity: Math.min(availableStock, requestedQty),
    },
  ]
}

export function updateCartItemQuantity(items, cartKey, nextQuantity) {
  const numericQty = Math.floor(Number(nextQuantity) || 1)
  return items.map((item) => {
    if (item.cartKey !== cartKey) return item
    if (item.stock <= 0) return item
    const clamped = Math.max(1, Math.min(item.stock, numericQty))
    return { ...item, quantity: clamped }
  })
}

export function removeCartItem(items, cartKey) {
  return items.filter((item) => item.cartKey !== cartKey)
}

export function calculateCartTotals(items) {
  const totalItems = items.reduce((acc, item) => acc + Number(item.quantity || 0), 0)
  const subtotal = items.reduce(
    (acc, item) => acc + Number(item.unitPrice || 0) * Number(item.quantity || 0),
    0
  )
  return { totalItems, subtotal }
}

export function sanitizeStoredCart(raw, catalogProducts = []) {
  if (!Array.isArray(raw)) return []
  const productMap = new Map(catalogProducts.map((p) => [p.id, p]))
  const sanitized = []

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    if (!entry.productId || !entry.variantId) continue

    const product = productMap.get(entry.productId)
    const variant = product?.variants?.find((v) => v.id === entry.variantId)

    if (product && variant) {
      if (variant.stock <= 0) continue
      const merged = addCartItem(sanitized, {
        product,
        variant,
        isEggless: Boolean(entry.isEggless),
        cakeMessage: entry.cakeMessage || '',
        quantity: entry.quantity || 1,
      })
      sanitized.length = 0
      sanitized.push(...merged)
      continue
    }

    // Fallback for valid stored entries if not matched in current catalogue
    const stock = Math.floor(Number(entry.stock) || 0)
    const quantity = Math.max(1, Math.min(stock, Math.floor(Number(entry.quantity) || 1)))
    const unitPrice = Number(entry.unitPrice)
    if (stock <= 0 || !Number.isFinite(unitPrice) || unitPrice < 0) continue

    const cartKey =
      typeof entry.cartKey === 'string' && entry.cartKey
        ? entry.cartKey
        : buildCartKey({
            productId: entry.productId,
            variantId: entry.variantId,
            isEggless: Boolean(entry.isEggless),
            cakeMessage: entry.cakeMessage || '',
          })

    sanitized.push({
      ...entry,
      cartKey,
      stock,
      quantity,
      unitPrice,
    })
  }

  return sanitized
}
