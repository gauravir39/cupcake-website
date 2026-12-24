import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { formatPrice, SAMPLE_PRODUCTS } from '../data/products'

// Temporary sample offers for visual prototype review only.
// Replace with confirmed promotional pricing once actual offers are approved.
const SAMPLE_OFFERS = [
  {
    productId: 'crimson-red-velvet-cake',
    variantId: '1kg',
    badge: 'Sample Offer',
    label: 'Celebration Cake Preview',
    note: 'Sample preview pricing on the 1 kg Crimson Red Velvet Cake.',
    discountedPrice: 1420,
    imageOverride: '/images/offer-red-velvet.jpg',
    imageAltOverride: 'Two-tier red velvet cake frosted in smooth cream cheese icing on a glass stand',
  },
  {
    productId: 'madagascar-vanilla-cream-cake',
    variantId: '500g',
    badge: 'Sample Offer',
    label: 'Fresh Cream Cake Preview',
    note: 'Sample preview pricing on a 500 g cake.',
    discountedPrice: 695,
  },
  {
    productId: 'toasted-almond-croissant',
    variantId: 'single',
    badge: 'Sample Offer',
    label: 'Patisserie Preview',
    note: 'Sample preview pricing on a single pastry.',
    discountedPrice: 195,
  },
]

function resolveOffer(offer) {
  const product = SAMPLE_PRODUCTS.find((p) => p.id === offer.productId)
  if (!product) return null
  const variant =
    product.variants.find((v) => v.id === offer.variantId) || product.variants[0]
  return { ...offer, product, variant }
}

export default function SpecialOffersSection({ offers = SAMPLE_OFFERS }) {
  const resolved = offers.map(resolveOffer).filter(Boolean)
  const [featured, ...secondary] = resolved

  if (!featured) return null

  return (
    <section
      aria-labelledby="special-offers-heading"
      className="bg-cream py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-full bg-rose/50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
              Sample Offers
            </span>
            <h2
              id="special-offers-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
            >
              Special Offers
            </h2>
            <p className="mt-2 max-w-xl text-sm text-cocoa/85 sm:text-base">
              Preview sample promotional pricing on selected bakery favourites.
              Final offers will be updated when confirmed.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-full border border-cocoa/25 bg-white px-5 text-sm font-semibold text-cocoa transition-colors hover:border-rose hover:bg-blush/55 sm:self-auto"
          >
            <span>Browse Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Promotional Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Offer Feature Panel */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border border-rose/60 bg-white sm:flex-row lg:col-span-7">
            <Link
              to={`/products/${featured.product.id}`}
              className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-blush/20 sm:aspect-auto sm:w-1/2"
            >
              <img
                src={featured.imageOverride || featured.product.image}
                alt={featured.imageAltOverride || featured.product.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="inline-block rounded-full bg-blush px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa">
                  {featured.badge}
                </span>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-cocoa-muted">
                  {featured.product.category} &middot; {featured.variant.label}
                </p>

                <Link
                  to={`/products/${featured.product.id}`}
                  className="mt-1.5 block focus-visible:outline-none focus-visible:underline"
                >
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-cocoa hover:text-cocoa-deep">
                    {featured.product.name}
                  </h3>
                </Link>

                <p className="mt-2.5 text-sm leading-relaxed text-cocoa-muted">
                  {featured.note}
                </p>
              </div>

              <div className="mt-6 border-t border-cocoa/10 pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-cocoa tabular-nums">
                    {formatPrice(featured.discountedPrice)}
                  </span>
                  <span className="text-sm font-medium text-cocoa-muted line-through tabular-nums">
                    {formatPrice(featured.variant.price)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-cocoa-muted">
                  Illustrative sample price only
                </p>

                <Link
                  to={`/products/${featured.product.id}`}
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-cocoa px-6 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
                >
                  <span>View Offer Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* Secondary Stacked Editorial Offer List */}
          <div className="flex flex-col justify-between rounded-3xl border border-rose/50 bg-blush/40 p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-cocoa/12 pb-3">
              <h3 className="font-serif text-xl font-medium text-cocoa">
                More Sample Offers
              </h3>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cocoa/75">
                Preview Pricing
              </span>
            </div>

            <div className="divide-y divide-cocoa/12">
              {secondary.map((item) => (
                <article
                  key={item.product.id}
                  className="group flex items-center gap-4 py-5 first:pt-5 last:pb-0"
                >
                  <Link
                    to={`/products/${item.product.id}`}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-cocoa/10 bg-white sm:h-24 sm:w-24"
                  >
                    <img
                      src={item.imageOverride || item.product.image}
                      alt={item.imageAltOverride || item.product.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-cocoa/75">
                      {item.product.category} &middot; {item.variant.label}
                    </p>
                    <Link
                      to={`/products/${item.product.id}`}
                      className="mt-0.5 block focus-visible:outline-none focus-visible:underline"
                    >
                      <h4 className="font-serif text-lg font-medium leading-snug text-cocoa hover:text-cocoa-deep line-clamp-2">
                        {item.product.name}
                      </h4>
                    </Link>

                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-bold text-cocoa tabular-nums">
                          {formatPrice(item.discountedPrice)}
                        </span>
                        <span className="text-xs font-medium text-cocoa/70 line-through tabular-nums">
                          {formatPrice(item.variant.price)}
                        </span>
                      </div>

                      <Link
                        to={`/products/${item.product.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-cocoa underline decoration-rose decoration-2 underline-offset-4 hover:text-cocoa-deep"
                      >
                        <span>Shop</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

