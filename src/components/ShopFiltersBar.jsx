import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { ALL_CATEGORIES, ALL_FLAVOURS } from '../data/products'
import {
  AVAILABILITY_OPTIONS,
  DIET_OPTIONS,
  PRICE_RANGES,
  SORT_OPTIONS,
} from '../utils/catalogFilters'

export default function ShopFiltersBar({
  routeCategory,
  query,
  selectedCategories,
  priceRange,
  selectedFlavours,
  diet,
  availability,
  sort,
  resultCount,
  onQueryChange,
  onToggleCategory,
  onPriceChange,
  onToggleFlavour,
  onDietChange,
  onAvailabilityChange,
  onSortChange,
  onRemoveChip,
  onResetAll,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const activeChips = []
  if (query.trim()) {
    activeChips.push({ key: 'q', value: '', label: `Search: “${query.trim()}”` })
  }
  if (!routeCategory) {
    selectedCategories.forEach((cat) =>
      activeChips.push({ key: 'category', value: cat, label: cat })
    )
  }
  if (priceRange !== 'all') {
    const label = PRICE_RANGES.find((r) => r.id === priceRange)?.label || priceRange
    activeChips.push({ key: 'price', value: 'all', label })
  }
  selectedFlavours.forEach((flv) =>
    activeChips.push({ key: 'flavour', value: flv, label: `Flavour: ${flv}` })
  )
  if (diet !== 'all') {
    const label = DIET_OPTIONS.find((d) => d.id === diet)?.label || diet
    activeChips.push({ key: 'diet', value: 'all', label })
  }
  if (availability !== 'all') {
    const label =
      AVAILABILITY_OPTIONS.find((a) => a.id === availability)?.label ||
      availability
    activeChips.push({ key: 'availability', value: 'all', label })
  }

  const filterCount = activeChips.length

  const selectClass =
    'h-10 rounded-xl border border-cocoa/20 bg-white px-3 pr-8 text-xs font-semibold text-cocoa focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/60 cursor-pointer'

  return (
    <div className="rounded-2xl border border-cocoa/12 bg-white p-4 sm:p-5">
      {/* Top Row: Search, Mobile Toggle, Sort, Count */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by name, category or flavour..."
            aria-label="Search products by name, category or flavour"
            className="h-11 w-full rounded-xl border border-cocoa/20 bg-white pl-10 pr-9 text-sm text-cocoa placeholder:text-cocoa-muted focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/60"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-cocoa-muted hover:bg-blush/50 hover:text-cocoa cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Mobile Filters Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-cocoa/20 bg-cream/60 px-3.5 text-xs font-semibold text-cocoa lg:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filters</span>
            {filterCount > 0 && (
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-rose px-1.5 py-0.5 text-[11px] font-bold text-cocoa tabular-nums">
                {filterCount}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="shop-sort"
              className="text-xs font-semibold text-cocoa-muted whitespace-nowrap"
            >
              Sort by
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
              className={selectClass}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <span className="ml-auto text-xs font-semibold text-cocoa tabular-nums lg:ml-2">
            {resultCount} {resultCount === 1 ? 'product' : 'products'}
          </span>
        </div>
      </div>

      {/* Filters Panel (Always visible on lg+, toggled on <lg) */}
      <div
        className={`${
          mobileOpen ? 'block' : 'hidden'
        } mt-4 space-y-4 border-t border-cocoa/10 pt-4 lg:block`}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Price Range Filter */}
          <div>
            <label
              htmlFor="filter-price"
              className="block text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted"
            >
              Price Range
            </label>
            <select
              id="filter-price"
              value={priceRange}
              onChange={(e) => onPriceChange(e.target.value)}
              className={`${selectClass} mt-1.5 w-full`}
            >
              {PRICE_RANGES.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Egg / Eggless Filter */}
          <div>
            <label
              htmlFor="filter-diet"
              className="block text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted"
            >
              Egg / Eggless
            </label>
            <select
              id="filter-diet"
              value={diet}
              onChange={(e) => onDietChange(e.target.value)}
              className={`${selectClass} mt-1.5 w-full`}
            >
              {DIET_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Availability Filter */}
          <div>
            <label
              htmlFor="filter-availability"
              className="block text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted"
            >
              Availability
            </label>
            <select
              id="filter-availability"
              value={availability}
              onChange={(e) => onAvailabilityChange(e.target.value)}
              className={`${selectClass} mt-1.5 w-full`}
            >
              {AVAILABILITY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Multi-Select Product Category Filter (shown on /shop) */}
        {!routeCategory && (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted">
              Category
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {ALL_CATEGORIES.map((category) => {
                const active = selectedCategories.includes(category)
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleCategory(category)}
                    className={`min-h-[34px] rounded-full border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-cocoa bg-cocoa text-cream'
                        : 'border-cocoa/15 bg-cream/65 text-cocoa hover:border-rose hover:bg-blush/50'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Multi-Select Flavour Filter */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa-muted">
            Flavour
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {ALL_FLAVOURS.map((flavour) => {
              const active = selectedFlavours.includes(flavour)
              return (
                <button
                  key={flavour}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onToggleFlavour(flavour)}
                  className={`min-h-[34px] rounded-full border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-rose bg-blush text-cocoa ring-1 ring-cocoa/20'
                      : 'border-cocoa/15 bg-white text-cocoa hover:border-rose hover:bg-blush/35'
                  }`}
                >
                  {flavour}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Active Filter Chips & Reset */}
      {(activeChips.length > 0 || sort !== 'default') && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-cocoa/10 pt-3.5">
          {activeChips.map((chip) => (
            <button
              key={`${chip.key}-${chip.value}`}
              type="button"
              onClick={() => onRemoveChip(chip.key, chip.value)}
              className="inline-flex items-center gap-1.5 rounded-full bg-blush/65 px-3 py-1 text-xs font-semibold text-cocoa transition-colors hover:bg-rose cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}

          {sort !== 'default' && (
            <button
              type="button"
              onClick={() => onSortChange('default')}
              className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-cocoa transition-colors hover:bg-blush/50 cursor-pointer"
            >
              <span>
                Sort: {SORT_OPTIONS.find((s) => s.id === sort)?.label || sort}
              </span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onResetAll}
            className="ml-auto text-xs font-semibold text-cocoa underline decoration-rose decoration-2 underline-offset-4 hover:text-cocoa-deep cursor-pointer"
          >
            Reset all
          </button>
        </div>
      )}
    </div>
  )
}
