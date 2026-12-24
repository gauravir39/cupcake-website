import { Star } from 'lucide-react'

// Intentionally empty until authentic, verified customer reviews are available.
// Do not populate with fabricated names, testimonials, or ratings.
export default function CustomerReviewsSection({ reviews = [] }) {
  if (!Array.isArray(reviews) || reviews.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="bg-cream py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-block rounded-full bg-blush/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
            Guest Notes
          </span>
          <h2
            id="customer-reviews-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
          >
            Customer Reviews
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl border border-cocoa/12 bg-white p-6"
            >
              {typeof review.rating === 'number' && review.rating > 0 && (
                <div
                  className="flex items-center gap-0.5 text-cocoa"
                  aria-label={`Rated ${review.rating} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < Math.round(review.rating)
                          ? 'fill-cocoa text-cocoa'
                          : 'text-cocoa/25'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              )}

              <p className="mt-4 flex-1 text-sm leading-relaxed text-cocoa/90 sm:text-base">
                &ldquo;{review.comment}&rdquo;
              </p>

              <div className="mt-5 border-t border-cocoa/10 pt-3.5">
                <p className="font-serif text-base font-medium text-cocoa">
                  {review.authorName}
                </p>
                {(review.productName || review.date) && (
                  <p className="mt-0.5 text-xs text-cocoa-muted">
                    {[review.productName, review.date]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
