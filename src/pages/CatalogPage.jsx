import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'
import {
  ALL_CATEGORIES,
  COLLECTIONS,
} from '../data/products'

export default function CatalogPage() {
  const { collectionSlug } = useParams()
  const { products: allProducts } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()

  const searchQuery = searchParams.get('q') || ''
  const selectedCategory = searchParams.get('category') || 'All'
  const egglessOnly = searchParams.get('eggless') === 'true'
  const activeCollectionSlug = collectionSlug || searchParams.get('collection') || 'all'

  const activeCollection = COLLECTIONS.find(
    (c) => c.slug === activeCollectionSlug
  )

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'All' || v === 'all' || v === false) {
        next.delete(k)
      } else {
        next.set(k, String(v))
      }
    })
    setSearchParams(next, { replace: true })
  }

  const availableCategories = activeCollection
    ? activeCollection.categories
    : ALL_CATEGORIES

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allProducts.filter((p) => {
      if (
        activeCollectionSlug !== 'all' &&
        p.collectionSlug !== activeCollectionSlug
      ) {
        return false
      }
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false
      }
      if (egglessOnly && !p.egglessSupported && !p.egglessOnly) {
        return false
      }
      if (q) {
        const hay = `${p.name} ${p.description} ${p.category} ${p.collectionName}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [activeCollectionSlug, selectedCategory, egglessOnly, searchQuery])

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'All' ||
    egglessOnly ||
    (!collectionSlug && activeCollectionSlug !== 'all')

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true })
  }

  return (
    <div className="bg-cream min-h-[75vh]">
      {/* Compact Editorial Header */}
      <section className="border-b border-cocoa/10 bg-blush/35 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-cocoa-muted">
            <Link to="/" className="hover:text-cocoa">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-cocoa">
              {activeCollection ? activeCollection.name : 'All Treats'}
            </span>
          </nav>

          <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-cocoa sm:text-4xl">
                {activeCollection
                  ? activeCollection.name
                  : selectedCategory !== 'All'
                    ? selectedCategory
                    : 'All Ready-Made Treats'}
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-cocoa/85">
                {activeCollection
                  ? activeCollection.tagline
                  : 'Browse Signature Collection cakes & cupcakes alongside Little Delights donuts, croissants, brownies & cheesecakes.'}
              </p>
            </div>
            <p className="text-sm font-semibold text-cocoa tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'treat' : 'treats'} found
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-cocoa/12 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => updateParams({ q: e.target.value })}
                placeholder="Search by flavour or item name..."
                aria-label="Search products"
                className="h-11 w-full rounded-xl border border-cocoa/20 bg-white pl-10 pr-4 text-sm text-cocoa placeholder:text-cocoa-muted focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/60"
              />
            </div>

            {/* Collection Switcher (when on /products) + Eggless Filter */}
            <div className="flex flex-wrap items-center gap-2">
              {!collectionSlug && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      updateParams({ collection: 'all', category: 'All' })
                    }
                    className={`h-10 rounded-full px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      activeCollectionSlug === 'all'
                        ? 'bg-cocoa text-cream'
                        : 'bg-cream text-cocoa hover:bg-blush/60'
                    }`}
                  >
                    All Collections
                  </button>
                  {COLLECTIONS.map((col) => (
                    <button
                      key={col.slug}
                      type="button"
                      onClick={() =>
                        updateParams({ collection: col.slug, category: 'All' })
                      }
                      className={`h-10 rounded-full px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        activeCollectionSlug === col.slug
                          ? 'bg-cocoa text-cream'
                          : 'bg-cream text-cocoa hover:bg-blush/60'
                      }`}
                    >
                      {col.name}
                    </button>
                  ))}
                </>
              )}

              <button
                type="button"
                aria-pressed={egglessOnly}
                onClick={() => updateParams({ eggless: !egglessOnly })}
                className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  egglessOnly
                    ? 'border-eggless bg-eggless-bg text-eggless'
                    : 'border-cocoa/20 bg-white text-cocoa hover:border-cocoa/40'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    egglessOnly ? 'bg-eggless' : 'bg-cocoa-muted/50'
                  }`}
                  aria-hidden="true"
                />
                <span>Eggless Available</span>
              </button>
            </div>
          </div>

          {/* Category Filter Row */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto border-t border-cocoa/10 pt-4 pb-1">
            <button
              type="button"
              onClick={() => updateParams({ category: 'All' })}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-rose text-cocoa ring-1 ring-cocoa/20'
                  : 'bg-cream/80 text-cocoa/80 hover:bg-blush/50 hover:text-cocoa'
              }`}
            >
              All Categories
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => updateParams({ category: cat })}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-rose text-cocoa ring-1 ring-cocoa/20'
                    : 'bg-cream/80 text-cocoa/80 hover:bg-blush/50 hover:text-cocoa'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-cocoa/10 pt-3">
              <span className="text-xs font-medium text-cocoa-muted">
                Active filters:
              </span>
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => updateParams({ q: '' })}
                  className="inline-flex items-center gap-1 rounded-full bg-blush/60 px-3 py-1 text-xs font-semibold text-cocoa cursor-pointer"
                >
                  <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => updateParams({ category: 'All' })}
                  className="inline-flex items-center gap-1 rounded-full bg-blush/60 px-3 py-1 text-xs font-semibold text-cocoa cursor-pointer"
                >
                  <span>{selectedCategory}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              {egglessOnly && (
                <button
                  type="button"
                  onClick={() => updateParams({ eggless: false })}
                  className="inline-flex items-center gap-1 rounded-full bg-eggless-bg px-3 py-1 text-xs font-semibold text-eggless cursor-pointer"
                >
                  <span>Eggless</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={clearAllFilters}
                className="ml-auto text-xs font-semibold text-cocoa underline underline-offset-4 hover:text-cocoa-deep cursor-pointer"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-cocoa/12 bg-white px-6 py-16 text-center">
            <h2 className="font-serif text-2xl font-medium text-cocoa">
              No baked goods matched your selection
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-cocoa-muted">
              Try clearing one of your active filters or explore our full
              Signature Collection and Little Delights menu.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex h-11 items-center rounded-full bg-cocoa px-6 text-sm font-semibold text-cream hover:bg-cocoa-deep cursor-pointer"
              >
                Clear Filters
              </button>
              {collectionSlug && (
                <Link
                  to="/products"
                  className="inline-flex h-11 items-center rounded-full border border-cocoa/25 bg-white px-6 text-sm font-semibold text-cocoa hover:bg-blush/35"
                >
                  View All Treats
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
