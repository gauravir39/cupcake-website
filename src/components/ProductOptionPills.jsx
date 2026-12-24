import { Minus, Plus } from 'lucide-react'

export function VariantPillGroup({
  label,
  options,
  selectedId,
  onSelect,
  renderMeta,
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-cocoa">{label}</span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-2.5" role="radiogroup" aria-label={label}>
        {options.map((opt) => {
          const isSelected = opt.id === selectedId
          const isOut = opt.stock === 0

          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isOut}
              onClick={() => onSelect(opt.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all cursor-pointer ${
                isOut
                  ? 'border border-dashed border-cocoa/20 bg-cream/60 text-cocoa-muted line-through cursor-not-allowed'
                  : isSelected
                    ? 'bg-cocoa text-cream ring-2 ring-rose ring-offset-2 ring-offset-cream'
                    : 'border border-cocoa/25 bg-white text-cocoa hover:border-cocoa hover:bg-blush/35'
              }`}
            >
              <span>{opt.label}</span>
              {renderMeta ? renderMeta(opt, isSelected) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function QuantityStepper({
  value,
  max,
  onChange,
  size = 'md',
}) {
  const heightClass = size === 'sm' ? 'h-9' : 'h-11'
  const btnWidth = size === 'sm' ? 'w-9' : 'w-11'

  return (
    <div
      className={`inline-flex items-center rounded-full border border-cocoa/25 bg-white ${heightClass}`}
      role="group"
      aria-label="Quantity selector"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className={`inline-flex h-full ${btnWidth} items-center justify-center rounded-l-full text-cocoa transition-colors hover:bg-blush/40 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[2.25rem] text-center text-sm font-bold text-cocoa tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`inline-flex h-full ${btnWidth} items-center justify-center rounded-r-full text-cocoa transition-colors hover:bg-blush/40 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

export function CakeWeightPills({
  variants,
  selectedId,
  onSelect,
  centered = false,
}) {
  return (
    <div
      className={`flex flex-wrap gap-1.5 ${centered ? 'justify-center' : ''}`}
      role="radiogroup"
      aria-label="Select cake weight"
    >
      {variants.map((opt) => {
        const isSelected = opt.id === selectedId
        const isOut = opt.stock === 0

        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={isOut}
            onClick={() => onSelect(opt.id)}
            className={`inline-flex min-h-[30px] items-center rounded-full px-3 text-[11px] font-semibold transition-colors cursor-pointer ${
              isOut
                ? 'border border-dashed border-cocoa/20 bg-cream/60 text-cocoa-muted line-through cursor-not-allowed'
                : isSelected
                  ? 'bg-cocoa text-cream'
                  : 'border border-cocoa/25 bg-white text-cocoa hover:border-cocoa hover:bg-blush/35'
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
