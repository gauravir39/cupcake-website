import { useMemo, useState } from 'react'
import { Link, NavLink, useParams, useSearchParams } from 'react-router-dom'
import { Check, ShoppingBag } from 'lucide-react'
import { EggBadge, EgglessBadge, OutOfStockBadge } from '../components/Badge'
import { CakeWeightPills } from '../components/ProductOptionPills'
import ShopFiltersBar from '../components/ShopFiltersBar'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import {
  ALL_CATEGORIES,
  formatPrice,
  getStartingPrice,
  hasAnyStock,
  toCategorySlug,
} from '../data/products'
import { filterAndSortProducts } from '../utils/catalogFilters'

export function ShopProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const inStock = hasAnyStock(product)
  const defaultVariant =
    product.variants.find((v) => v.stock > 0) || product.variants[0]
  const isCake = product.category === 'Cakes' && product.variants.length > 1
  const [selectedVariantId, setSelectedVariantId] = useState(
    () => defaultVariant?.id || ''
  )
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || defaultVariant
  const activeInStock = activeVariant && activeVariant.stock > 0
  const startingPrice = getStartingPrice(product)
  const hasMultiplePrices =
    new Set(product.variants.map((v) => v.price)).size > 1

  const handleAdd = () => {
    if (!activeInStock || !activeVariant) return
    addItem({
      product,
      variant: activeVariant,
      isEggless: product.egglessOnly,
      cakeMessage: '',
      quantity: 1,
    })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cocoa/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cocoa/25 hover:shadow-[var(--shadow-bakery)]">
      {/* Clickable Real-Life Photograph */}
      <Link
        to={`/products/${product.id}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-blush/25"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className={`h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            inStock ? '' : 'opacity-75'
          }`}
        />
        <div className="absolute left-3 top-3">
          {!inStock ? (
            <OutOfStockBadge />
          ) : product.egglessOnly ? (
            <EgglessBadge label="100% Eggless" />
          ) : product.egglessSupported ? (
            <EgglessBadge label="Eggless Option" />
          ) : (
            <EggBadge />
          )}
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted">
            {product.category}
          </span>
          <span
            className={`text-xs font-semibold ${
              inStock ? 'text-eggless' : 'text-berry-error'
            }`}
          >
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mt-1.5 block focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-serif text-xl font-medium leading-snug text-cocoa hover:text-cocoa-deep line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {isCake ? (
          <div className="mt-2.5">
            <CakeWeightPills
              variants={product.variants}
              selectedId={selectedVariantId}
              onSelect={setSelectedVariantId}
            />
          </div>
        ) : (
          <p className="mt-1.5 text-[13px] text-cocoa-muted">
            {product.optionHint}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <p className="text-lg font-bold text-cocoa tabular-nums">
            {!isCake && hasMultiplePrices && (
              <span className="mr-1 text-xs font-medium text-cocoa-muted">
                From
              </span>
            )}
            {formatPrice(isCake ? activeVariant.price : startingPrice)}
          </p>

          <button
            type="button"
            disabled={!activeInStock}
            onClick={handleAdd}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-cocoa px-4 text-xs font-semibold text-cream transition-colors hover:bg-cocoa-deep disabled:bg-cocoa/35 disabled:cursor-not-allowed cursor-pointer"
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function ShopPage() {
  const { categorySlug } = useParams()
  const { products: allProducts } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()

  const activeCategory = categorySlug
    ? ALL_CATEGORIES.find(
        (cat) => toCategorySlug(cat) === categorySlug.toLowerCase()
      )
    : null

  const isInvalidCategory = Boolean(categorySlug && !activeCategory)

  // Read URL-synced search, filter & sort state
  const query = searchParams.get('q') || ''
  const selectedCategories = searchParams.getAll('category')
  const priceRange = searchParams.get('price') || 'all'
  const selectedFlavours = searchParams.getAll('flavour')
  const diet = searchParams.get('diet') || 'all'
  const availability = searchParams.get('availability') || 'all'
  const sort = searchParams.get('sort') || 'default'

  const effectiveCategories = activeCategory
    ? [activeCategory]
    : selectedCategories

  const hasActiveControls =
    Boolean(query.trim()) ||
    (!activeCategory && selectedCategories.length > 0) ||
    priceRange !== 'all' ||
    selectedFlavours.length > 0 ||
    diet !== 'all' ||
    availability !== 'all' ||
    sort !== 'default'

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all' || value === 'default') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  const toggleMultiParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    const current = next.getAll(key)
    next.delete(key)
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]
    updated.forEach((item) => next.append(key, item))
    setSearchParams(next, { replace: true })
  }

  const handleRemoveChip = (key, value) => {
    if (key === 'category' || key === 'flavour') {
      toggleMultiParam(key, value)
    } else {
      updateParam(key, value)
    }
  }

  const handleResetAll = () => {
    setSearchParams({}, { replace: true })
  }

  const matchingProducts = useMemo(() => {
    if (isInvalidCategory) return []
    return filterAndSortProducts(allProducts, {
      query,
      categories: effectiveCategories,
      priceRange,
      flavours: selectedFlavours,
      diet,
      availability,
      sort,
    })
  }, [
    allProducts,
    isInvalidCategory,
    query,
    effectiveCategories,
    priceRange,
    selectedFlavours,
    diet,
    availability,
    sort,
  ])

  const groupedCategories = useMemo(
    () =>
      ALL_CATEGORIES.map((category) => {
        const products = allProducts.filter((p) => p.category === category)
        return {
          category,
          collectionName: products[0]?.collectionName || '',
          products,
        }
      }).filter((group) => group.products.length > 0),
    [allProducts]
  )

  const activeCollectionName =
    (activeCategory &&
      allProducts.find((p) => p.category === activeCategory)
        ?.collectionName) ||
    ''

  const pillClass = ({ isActive }) =>
    `inline-flex min-h-[38px] items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
      isActive
        ? 'border-cocoa bg-cocoa text-cream'
        : 'border-cocoa/15 bg-white text-cocoa hover:border-rose hover:bg-cream'
    }`

  return (
    <div className="bg-cream min-h-[75vh]">
      {/* Page Header */}
      <section className="bg-blush/35 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-cocoa/75"
          >
            <Link to="/" className="hover:text-cocoa">
              Home
            </Link>
            <span className="mx-2">/</span>
            {activeCategory || isInvalidCategory ? (
              <>
                <Link to="/shop" className="hover:text-cocoa">
                  Shop
                </Link>
                <span className="mx-2">/</span>
                <span className="text-cocoa font-semibold">
                  {activeCategory || 'Category'}
                </span>
              </>
            ) : (
              <span className="text-cocoa font-semibold">Shop</span>
            )}
          </nav>

          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-block rounded-full border border-rose bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
                {activeCollectionName || 'Sample Catalogue'}
              </span>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.02em] text-cocoa sm:text-5xl">
                {activeCategory
                  ? activeCategory
                  : isInvalidCategory
                    ? 'Category Not Found'
                    : 'Shop All Treats'}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-cocoa/85 sm:text-base">
                {activeCategory
                  ? `Explore our ready-made ${activeCategory.toLowerCase()} with clear availability and sample pricing.`
                  : isInvalidCategory
                    ? 'This category is not available. Browse all six bakery categories below.'
                    : 'Browse ready-made Cakes, Cupcakes, Donuts, Croissants, Brownies, and Cheesecakes crafted for celebrations and everyday moments.'}
              </p>
            </div>

            <p className="text-sm font-semibold text-cocoa tabular-nums">
              {matchingProducts.length}{' '}
              {matchingProducts.length === 1 ? 'sample product' : 'sample products'}
            </p>
          </div>

          {/* Category Route Navigation */}
          <nav
            aria-label="Shop categories"
            className="mt-7 flex flex-wrap gap-2"
          >
            <NavLink to="/shop" end className={pillClass}>
              All Treats
            </NavLink>
            {ALL_CATEGORIES.map((category) => (
              <NavLink
                key={category}
                to={`/shop/${toCategorySlug(category)}`}
                className={pillClass}
              >
                {category}
              </NavLink>
            ))}
          </nav>
        </div>
      </section>

      {/* Search, Filters & Product Listing */}
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        {!isInvalidCategory && (
          <div className="mb-10">
            <ShopFiltersBar
              routeCategory={activeCategory}
              query={query}
              selectedCategories={selectedCategories}
              priceRange={priceRange}
              selectedFlavours={selectedFlavours}
              diet={diet}
              availability={availability}
              sort={sort}
              resultCount={matchingProducts.length}
              onQueryChange={(val) => updateParam('q', val)}
              onToggleCategory={(cat) => toggleMultiParam('category', cat)}
              onPriceChange={(val) => updateParam('price', val)}
              onToggleFlavour={(flv) => toggleMultiParam('flavour', flv)}
              onDietChange={(val) => updateParam('diet', val)}
              onAvailabilityChange={(val) => updateParam('availability', val)}
              onSortChange={(val) => updateParam('sort', val)}
              onRemoveChip={handleRemoveChip}
              onResetAll={handleResetAll}
            />
          </div>
        )}

        {activeCategory || isInvalidCategory || hasActiveControls ? (
          matchingProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {matchingProducts.map((product) => (
                <ShopProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-cocoa/12 bg-white px-6 py-16 text-center">
              <h2 className="font-serif text-2xl font-medium text-cocoa">
                {isInvalidCategory
                  ? 'We could not find that category'
                  : 'No products matched your search or filters'}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-cocoa-muted">
                {isInvalidCategory
                  ? 'Browse another category above or view all available ready-made treats in our Shop catalogue.'
                  : 'Try adjusting your search keyword, clearing a filter, or resetting all filters to view the full menu.'}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {!isInvalidCategory && hasActiveControls && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex h-12 items-center justify-center rounded-full bg-cocoa px-7 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                )}
                <Link
                  to="/shop"
                  onClick={handleResetAll}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-cocoa/25 bg-white px-7 text-sm font-semibold text-cocoa transition-colors hover:bg-blush/40"
                >
                  Shop All Treats
                </Link>
              </div>
            </div>
          )
        ) : (
          <div className="space-y-16 lg:space-y-20">
            {groupedCategories.map((group) => (
              <section
                key={group.category}
                aria-labelledby={`heading-${toCategorySlug(group.category)}`}
              >
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa/75">
                      {group.collectionName}
                    </p>
                    <h2
                      id={`heading-${toCategorySlug(group.category)}`}
                      className="mt-1 font-serif text-2xl font-medium tracking-[-0.015em] text-cocoa sm:text-3xl"
                    >
                      {group.category}
                    </h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-xs font-semibold text-cocoa/75 tabular-nums">
                      {group.products.length}{' '}
                      {group.products.length === 1 ? 'item' : 'items'}
                    </p>
                    <Link
                      to={`/shop/${toCategorySlug(group.category)}`}
                      className="text-xs font-semibold text-cocoa underline decoration-rose decoration-2 underline-offset-4 hover:text-cocoa-deep"
                    >
                      View {group.category}
                    </Link>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.products.map((product) => (
                    <ShopProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
