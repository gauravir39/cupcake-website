export function EgglessBadge({ label = 'Eggless', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-eggless-bg px-2.5 py-1 text-xs font-medium text-eggless ${className}`}
    >
      <span
        className="h-2 w-2 rounded-full bg-eggless"
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  )
}

export function EggBadge({ label = 'Contains Egg', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-amber-bg px-2.5 py-1 text-xs font-medium text-amber-warn ${className}`}
    >
      <span
        className="h-2 w-2 rounded-full bg-amber-warn"
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  )
}

export function OutOfStockBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-cocoa border border-cocoa/15 ${className}`}
    >
      Out of Stock
    </span>
  )
}
