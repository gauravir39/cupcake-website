import {
  BESTSELLER_PRODUCT_IDS,
  getStartingPrice,
  hasAnyStock,
} from '../data/products.js'

export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-300', label: 'Under ₹300', min: 0, max: 299 },
  { id: '300-800', label: '₹300 – ₹800', min: 300, max: 800 },
  { id: 'above-800', label: 'Above ₹800', min: 801, max: Infinity },
]

export const DIET_OPTIONS = [
  { id: 'all', label: 'All Dietary' },
  { id: 'eggless', label: 'Eggless' },
  { id: 'egg', label: 'With Egg' },
]

export const AVAILABILITY_OPTIONS = [
  { id: 'all', label: 'All Availability' },
  { id: 'in-stock', label: 'In Stock' },
  { id: 'out-of-stock', label: 'Out of Stock' },
]

export const SORT_OPTIONS = [
  { id: 'default', label: 'Default' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'name-asc', label: 'Name: A to Z' },
  { id: 'bestsellers', label: 'Bestsellers' },
]

export function filterAndSortProducts(
  products,
  {
    query = '',
    categories = [],
    priceRange = 'all',
    flavours = [],
    diet = 'all',
    availability = 'all',
    sort = 'default',
  } = {}
) {
  const normalizedQuery = query.trim().toLowerCase()
  const activePrice =
    PRICE_RANGES.find((r) => r.id === priceRange) || PRICE_RANGES[0]
  const bestsellerRank = new Map(
    BESTSELLER_PRODUCT_IDS.map((id, idx) => [id, idx])
  )

  const filtered = products.filter((product) => {
    // 1. Search by name, category, or flavour (case-insensitive)
    if (normalizedQuery) {
      const searchTarget = [
        product.name,
        product.category,
        ...(product.flavours || []),
      ]
        .join(' ')
        .toLowerCase()
      if (!searchTarget.includes(normalizedQuery)) return false
    }

    // 2. Category filter (supports multiple selected categories)
    if (categories.length > 0 && !categories.includes(product.category)) {
      return false
    }

    // 3. Price range filter (using starting price)
    const price = getStartingPrice(product)
    if (price < activePrice.min || price > activePrice.max) {
      return false
    }

    // 4. Flavour filter (matches if product has any selected flavour)
    if (flavours.length > 0) {
      const productFlavours = product.flavours || []
      if (!flavours.some((f) => productFlavours.includes(f))) {
        return false
      }
    }

    // 5. Egg or Eggless filter
    if (diet === 'eggless' && !product.egglessOnly && !product.egglessSupported) {
      return false
    }
    if (diet === 'egg' && product.egglessOnly) {
      return false
    }

    // 6. Product availability filter
    const inStock = hasAnyStock(product)
    if (availability === 'in-stock' && !inStock) return false
    if (availability === 'out-of-stock' && inStock) return false

    return true
  })

  // Sorting
  const sorted = [...filtered]
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => getStartingPrice(a) - getStartingPrice(b))
      break
    case 'price-desc':
      sorted.sort((a, b) => getStartingPrice(b) - getStartingPrice(a))
      break
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'bestsellers':
      sorted.sort((a, b) => {
        const ra = bestsellerRank.has(a.id) ? bestsellerRank.get(a.id) : 999
        const rb = bestsellerRank.has(b.id) ? bestsellerRank.get(b.id) : 999
        if (ra !== rb) return ra - rb
        return a.name.localeCompare(b.name)
      })
      break
    default:
      break
  }

  return sorted
}
