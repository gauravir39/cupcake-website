import { Link } from 'react-router-dom'
import { toCategorySlug } from '../data/products'

const SHOP_CATEGORIES = [
  {
    name: 'Cakes',
    subtitle: '500 g · 1 kg · 2 kg',
    image: '/images/cat-cakes.jpg',
    imageAlt: 'Rich dark chocolate cake finished with fluffy white frosting on a crisp white plate',
  },
  {
    name: 'Cupcakes',
    subtitle: 'Boxes of 4, 6 or 12',
    image: '/images/cat-cupcakes.jpg',
    imageAlt: 'Tiered bakery stand filled with freshly frosted vanilla, cocoa, and red velvet cupcakes',
  },
  {
    name: 'Donuts',
    subtitle: 'Boxes of 4, 6 or 12',
    image: '/images/cat-donuts.jpg',
    imageAlt: 'Fresh chocolate-glazed yeast donut topped with pastel sprinkles',
  },
  {
    name: 'Croissants',
    subtitle: 'Golden & flaky',
    image: '/images/cat-croissants.jpg',
    imageAlt: 'Golden laminated croissants and flaky puff pastries arranged on a white plate',
  },
  {
    name: 'Brownies',
    subtitle: 'Rich cocoa fudge',
    image: '/images/brownie-cafe.jpg',
    imageAlt: 'Dark chocolate fudge brownies drizzled with glossy cocoa ganache',
  },
  {
    name: 'Cheesecakes',
    subtitle: 'Creamy baked slices',
    image: '/images/cat-cheesecakes.jpg',
    imageAlt: 'Classic creamy baked cheesecake slice with golden biscuit crust on a light plate',
  },
]

export function CategoryMedallion({ category, isDuplicate = false }) {
  return (
    <Link
      to={`/shop/${toCategorySlug(category.name)}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="group flex w-[148px] shrink-0 flex-col items-center rounded-2xl py-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-4 focus-visible:ring-offset-cream sm:w-[164px]"
    >
      <div className="w-full max-w-[164px] rounded-full bg-white p-1.5 ring-1 ring-cocoa/12 transition-all duration-300 ease-out group-hover:bg-blush/65 group-hover:ring-rose group-hover:shadow-[var(--shadow-bakery)]">
        <div className="aspect-square w-full overflow-hidden rounded-full bg-blush/25">
          <img
            src={category.image}
            alt={isDuplicate ? '' : category.imageAlt}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.06]"
          />
        </div>
      </div>

      <h3 className="mt-4 font-serif text-lg font-medium tracking-[-0.01em] text-cocoa transition-colors group-hover:text-cocoa-deep sm:text-xl">
        {category.name}
      </h3>
      <p className="mt-0.5 text-xs font-medium text-cocoa/80">
        {category.subtitle}
      </p>
      <span
        aria-hidden="true"
        className="mt-2 h-[2px] w-0 rounded-full bg-rose transition-all duration-300 group-hover:w-8"
      />
    </Link>
  )
}

export default function ShopByCategorySection({ categories = SHOP_CATEGORIES }) {
  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="bg-cream py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-block rounded-full bg-blush/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
            Explore Our Bakery
          </span>
          <h2
            id="shop-by-category-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
          >
            Shop by Category
          </h2>
          <p className="mt-2 text-sm text-cocoa/85 sm:text-base">
            Choose from six ready-made bakery favourites crafted fresh every day.
          </p>
        </div>

        <div className="group/marquee relative mt-8 overflow-hidden py-2">
          {/* Subtle edge fade matching Vanilla Cream canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-cream to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-cream to-transparent sm:w-14"
          />

          <div className="animate-category-marquee flex w-max group-hover/marquee:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            <div className="marquee-primary flex shrink-0 items-start gap-6 pr-6 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10">
              {categories.map((category) => (
                <CategoryMedallion key={category.name} category={category} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="marquee-duplicate flex shrink-0 items-start gap-6 pr-6 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10"
            >
              {categories.map((category) => (
                <CategoryMedallion
                  key={`dup-${category.name}`}
                  category={category}
                  isDuplicate
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
