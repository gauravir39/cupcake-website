import {
  BESTSELLER_PRODUCT_IDS,
  COLLECTIONS,
  SAMPLE_PRODUCTS,
} from '../data/products.js'

export function normalizeInitialProducts(sourceProducts = SAMPLE_PRODUCTS) {
  const bestsellerSet = new Set(BESTSELLER_PRODUCT_IDS)
  return sourceProducts.map((p) => ({
    ...p,
    available: p.available !== false,
    isBestseller:
      typeof p.isBestseller === 'boolean'
        ? p.isBestseller
        : bestsellerSet.has(p.id),
  }))
}

export function getCollectionForCategory(category) {
  const col = COLLECTIONS.find((c) => c.categories.includes(category))
  return col || COLLECTIONS[0]
}

export function getProductTotalStock(product) {
  if (!product?.variants || product.variants.length === 0) return 0
  return product.variants.reduce((sum, v) => sum + Math.max(0, Number(v.stock || 0)), 0)
}

export function getProductBasePrice(product) {
  if (!product?.variants || product.variants.length === 0) return 0
  return Math.min(...product.variants.map((v) => Number(v.price || 0)))
}

export function isProductCurrentlyAvailable(product) {
  if (!product || product.available === false) return false
  return getProductTotalStock(product) > 0
}

export function slugifyProductId(name, existingProducts = []) {
  const base =
    String(name || 'product')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'product'

  const existingIds = new Set(existingProducts.map((p) => p.id))
  if (!existingIds.has(base)) return base

  let counter = 2
  while (existingIds.has(`${base}-${counter}`)) {
    counter += 1
  }
  return `${base}-${counter}`
}

export function validateProductForm(form) {
  const errors = {}
  if (!String(form.name || '').trim()) {
    errors.name = 'Please enter a product name.'
  }
  if (!String(form.description || '').trim()) {
    errors.description = 'Please enter a product description.'
  }
  if (!String(form.category || '').trim()) {
    errors.category = 'Please choose a category.'
  }
  const price = Number(form.price)
  if (!Number.isFinite(price) || price <= 0) {
    errors.price = 'Please enter a valid price greater than 0.'
  }
  const stock = Number(form.stock)
  if (!Number.isFinite(stock) || stock < 0 || !Number.isInteger(stock)) {
    errors.stock = 'Stock must be a whole number (0 or higher).'
  }
  return errors
}

function defaultVariantsForCategory(category, price, stock) {
  const cleanPrice = Math.max(1, Math.round(Number(price)))
  const cleanStock = Math.max(0, Math.floor(Number(stock)))

  if (category === 'Cakes') {
    return [
      { id: '500g', label: '500 g', price: cleanPrice, stock: cleanStock },
      { id: '1kg', label: '1 kg', price: Math.round(cleanPrice * 1.8), stock: cleanStock },
      { id: '2kg', label: '2 kg', price: Math.round(cleanPrice * 3.4), stock: cleanStock },
    ]
  }
  if (category === 'Cupcakes' || category === 'Donuts') {
    return [
      { id: 'single', label: 'Single Piece', boxSize: 1, price: cleanPrice, stock: cleanStock },
      { id: 'box-4', label: 'Box of 4', boxSize: 4, price: Math.round(cleanPrice * 3.7), stock: cleanStock },
      { id: 'box-6', label: 'Box of 6', boxSize: 6, price: Math.round(cleanPrice * 5.3), stock: cleanStock },
      { id: 'box-12', label: 'Box of 12', boxSize: 12, price: Math.round(cleanPrice * 10), stock: cleanStock },
    ]
  }
  return [{ id: 'single', label: 'Single Serving', price: cleanPrice, stock: cleanStock }]
}

export function buildProductFromForm(form, existingProduct = null, allProducts = []) {
  const name = String(form.name || '').trim()
  const description = String(form.description || '').trim()
  const category = String(form.category || '').trim()
  const price = Math.max(1, Math.round(Number(form.price)))
  const stock = Math.max(0, Math.floor(Number(form.stock)))
  const available = Boolean(form.available)
  const isBestseller = Boolean(form.isBestseller)
  const image = String(form.image || '').trim()
  const collection = getCollectionForCategory(category)

  if (existingProduct) {
    const firstPrice = getProductBasePrice(existingProduct)
    const priceDiff = price - firstPrice
    const updatedVariants =
      existingProduct.category === category && existingProduct.variants?.length > 0
        ? existingProduct.variants.map((v, idx) => ({
            ...v,
            price: idx === 0 ? price : Math.max(1, Number(v.price) + priceDiff),
            stock: idx === 0 ? stock : Number(v.stock),
          }))
        : defaultVariantsForCategory(category, price, stock)

    return {
      ...existingProduct,
      name,
      description,
      category,
      collectionSlug: collection.slug,
      collectionName: collection.name,
      image: image || existingProduct.image,
      imageAlt: name,
      available,
      isBestseller,
      supportsCakeMessage: category === 'Cakes',
      variants: updatedVariants,
    }
  }

  return {
    id: slugifyProductId(name, allProducts),
    name,
    description,
    category,
    collectionSlug: collection.slug,
    collectionName: collection.name,
    flavours: [],
    image: image || '/images/cake-chocolate-truffle.jpg',
    imageAlt: name,
    optionHint:
      category === 'Cakes'
        ? '500 g · 1 kg · 2 kg'
        : category === 'Cupcakes' || category === 'Donuts'
          ? 'Single piece · Boxes of 4, 6 or 12'
          : 'Single serving',
    egglessSupported: true,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: category === 'Cakes',
    featuredHome: false,
    available,
    isBestseller,
    variants: defaultVariantsForCategory(category, price, stock),
  }
}

export function addProductRecord(products, form) {
  const newProduct = buildProductFromForm(form, null, products)
  return [newProduct, ...products]
}

export function updateProductRecord(products, productId, form) {
  return products.map((p) =>
    p.id === productId ? buildProductFromForm(form, p, products) : p
  )
}

export function deleteProductRecord(products, productId) {
  return products.filter((p) => p.id !== productId)
}
