export default function AnnouncementBar({
  items = [
    'A little whisk of happiness',
    'Ready-made cakes, cupcakes & daily delights',
    'Eggless options & personalised cake messages available',
  ],
}) {
  return (
    <div
      role="region"
      aria-label="Bakery announcement"
      className="bg-cocoa text-cream"
    >
      <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-center px-4 py-1.5 text-center sm:px-8 lg:px-12">
        <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[11px] font-medium tracking-[0.04em] sm:text-xs">
          {items.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-2.5">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-1 rounded-full bg-blush sm:inline-block"
                />
              )}
              <span
                className={
                  idx === 0
                    ? 'font-serif italic text-blush tracking-normal text-xs sm:text-[13px]'
                    : idx === 2
                      ? 'hidden md:inline text-cream/90'
                      : 'text-cream'
                }
              >
                {item}
              </span>
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
