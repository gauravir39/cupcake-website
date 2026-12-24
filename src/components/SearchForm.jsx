import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'

export default function SearchForm({
  placeholder = 'Search cakes, cupcakes, brownies...',
  className = '',
  inputClassName = '',
  showSubmitButton = false,
  autoFocus = false,
  onSubmitted,
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const [query, setQuery] = useState(
    () => new URLSearchParams(location.search).get('q') || ''
  )

  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get('q') || '')
  }, [location.search])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop')
    if (onSubmitted) onSubmitted()
  }

  return (
    <form onSubmit={handleSubmit} className={`relative flex items-center gap-2 ${className}`}>
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-muted"
          aria-hidden="true"
        />
        <input
          type="text"
          inputMode="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Search bakery products"
          className={`w-full rounded-full border border-cocoa/18 bg-white pl-9 pr-8 text-sm text-cocoa placeholder:text-cocoa-muted transition-all focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-rose/60 ${inputClassName}`}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search query"
            className="absolute right-2.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-cocoa-muted hover:bg-blush/60 hover:text-cocoa cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {showSubmitButton && (
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-cocoa px-5 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep cursor-pointer"
        >
          Search
        </button>
      )}
    </form>
  )
}
