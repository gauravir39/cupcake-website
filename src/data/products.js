export const COLLECTIONS = [
  {
    slug: 'signature-collection',
    name: 'Signature Collection',
    eyebrow: 'The Classics',
    tagline: 'Celebration cakes & frosted cupcakes crafted for joyful gatherings.',
    categories: ['Cakes', 'Cupcakes'],
  },
  {
    slug: 'little-delights',
    name: 'Little Delights',
    eyebrow: 'Everyday Indulgence',
    tagline: 'Glazed donuts, flaky croissants, rich brownies & creamy cheesecakes.',
    categories: ['Donuts', 'Croissants', 'Brownies', 'Cheesecakes'],
  },
]

export const ALL_CATEGORIES = [
  'Cakes',
  'Cupcakes',
  'Donuts',
  'Croissants',
  'Brownies',
  'Cheesecakes',
]

export const CATEGORY_CARDS = [
  {
    category: 'Cakes',
    collectionSlug: 'signature-collection',
    subtitle: '500 g · 1 kg · 2 kg',
    image: '/images/cake-chocolate-truffle.jpg',
  },
  {
    category: 'Cupcakes',
    collectionSlug: 'signature-collection',
    subtitle: 'Boxes of 4, 6 or 12',
    image: '/images/cupcakes-assorted.jpg',
  },
  {
    category: 'Donuts',
    collectionSlug: 'little-delights',
    subtitle: 'Boxes of 4, 6 or 12',
    image: '/images/donuts-glazed-duo.jpg',
  },
  {
    category: 'Croissants',
    collectionSlug: 'little-delights',
    subtitle: 'Laminated & golden',
    image: '/images/croissant-butter.jpg',
  },
  {
    category: 'Brownies',
    collectionSlug: 'little-delights',
    subtitle: 'Dense cocoa fudge',
    image: '/images/brownie-walnut.jpg',
  },
  {
    category: 'Cheesecakes',
    collectionSlug: 'little-delights',
    subtitle: 'Velvety baked slices',
    image: '/images/cheesecake-strawberry.jpg',
  },
]

export const SAMPLE_PRODUCTS = [
  // SIGNATURE COLLECTION — CAKES
  {
    id: 'belgian-chocolate-truffle-cake',
    name: 'Belgian Chocolate Truffle Cake',
    collectionSlug: 'signature-collection',
    collectionName: 'Signature Collection',
    category: 'Cakes',
    flavours: ['Chocolate'],
    description:
      'Rich dark cocoa sponge layered with silky Belgian chocolate ganache, finished with piped truffle rosettes and glossy cocoa drizzle.',
    image: '/images/cake-chocolate-truffle.jpg',
    imageAlt: 'Belgian dark chocolate layer cake finished with piped truffle rosettes and glossy cocoa drizzle',
    optionHint: '500 g · 1 kg · 2 kg',
    egglessSupported: true,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: true,
    featuredHome: true,
    variants: [
      { id: '500g', label: '500 g', price: 790, stock: 9 },
      { id: '1kg', label: '1 kg', price: 1450, stock: 6 },
      { id: '2kg', label: '2 kg', price: 2750, stock: 3 },
    ],
  },
  {
    id: 'crimson-red-velvet-cake',
    name: 'Crimson Red Velvet Cake',
    collectionSlug: 'signature-collection',
    collectionName: 'Signature Collection',
    category: 'Cakes',
    flavours: ['Red Velvet', 'Chocolate'],
    description:
      'Tender cocoa-kissed red velvet sponge frosted in smooth cream cheese icing and finished with crimson velvet crumbs and white chocolate shards.',
    image: '/images/cake-red-velvet.jpg',
    imageAlt: 'Smooth white-frosted red velvet cake coated in crimson velvet crumbs',
    optionHint: '500 g · 1 kg · 2 kg',
    egglessSupported: true,
    egglessOnly: true,
    egglessSurcharge: 0,
    supportsCakeMessage: true,
    featuredHome: true,
    variants: [
      { id: '500g', label: '500 g', price: 850, stock: 7 },
      { id: '1kg', label: '1 kg', price: 1580, stock: 4 },
      { id: '2kg', label: '2 kg', price: 2950, stock: 0 },
    ],
  },
  {
    id: 'madagascar-vanilla-cream-cake',
    name: 'Strawberry Fresh Cream Celebration Cake',
    collectionSlug: 'signature-collection',
    collectionName: 'Signature Collection',
    category: 'Cakes',
    flavours: ['Strawberry', 'Vanilla'],
    description:
      'Light Madagascar vanilla sponge layered with whipped dairy cream and crowned with fresh ripe strawberries.',
    image: '/images/cake-vanilla-cream.jpg',
    imageAlt: 'Whole white whipped-cream cake topped with fresh red strawberries',
    optionHint: '500 g · 1 kg · 2 kg',
    egglessSupported: true,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: true,
    featuredHome: false,
    variants: [
      { id: '500g', label: '500 g', price: 780, stock: 8 },
      { id: '1kg', label: '1 kg', price: 1420, stock: 5 },
      { id: '2kg', label: '2 kg', price: 2650, stock: 2 },
    ],
  },
  {
    id: 'spanish-delight-praline-cake',
    name: 'Chocolate Raspberry Mousse Cake',
    collectionSlug: 'signature-collection',
    collectionName: 'Signature Collection',
    category: 'Cakes',
    flavours: ['Chocolate', 'Raspberry', 'Vanilla'],
    description:
      'Velvety vanilla and dark chocolate mousse finished in a mirror cocoa glaze with fresh raspberry accents.',
    image: '/images/cake-spanish-delight.jpg',
    imageAlt: 'Chocolate-glazed vanilla and dark chocolate mousse cake topped with a fresh raspberry',
    optionHint: '500 g · 1 kg · 2 kg',
    egglessSupported: false,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: true,
    featuredHome: false,
    variants: [
      { id: '500g', label: '500 g', price: 890, stock: 5 },
      { id: '1kg', label: '1 kg', price: 1650, stock: 4 },
      { id: '2kg', label: '2 kg', price: 3050, stock: 2 },
    ],
  },

  // SIGNATURE COLLECTION — CUPCAKES
  {
    id: 'assorted-berry-buttercream-cupcakes',
    name: 'Blackberry Rose & Vanilla Cupcakes',
    collectionSlug: 'signature-collection',
    collectionName: 'Signature Collection',
    category: 'Cupcakes',
    flavours: ['Blackberry', 'Vanilla'],
    description:
      'Golden vanilla bean cupcakes crowned with soft berry-rose buttercream swirls and fresh whole blackberries.',
    image: '/images/cupcakes-assorted.jpg',
    imageAlt: 'Vanilla cupcakes piped with magenta berry buttercream swirls and fresh blackberries',
    optionHint: 'Single piece · Boxes of 4, 6 or 12',
    egglessSupported: true,
    egglessOnly: true,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: true,
    variants: [
      { id: 'single', label: 'Single Piece', boxSize: 1, price: 130, stock: 20 },
      { id: 'box-4', label: 'Box of 4', boxSize: 4, price: 480, stock: 10 },
      { id: 'box-6', label: 'Box of 6', boxSize: 6, price: 690, stock: 8 },
      { id: 'box-12', label: 'Box of 12', boxSize: 12, price: 1320, stock: 4 },
    ],
  },
  {
    id: 'midnight-cocoa-cupcakes',
    name: 'Cocoa & Vanilla Drizzle Cupcakes',
    collectionSlug: 'signature-collection',
    collectionName: 'Signature Collection',
    category: 'Cupcakes',
    flavours: ['Chocolate', 'Vanilla'],
    description:
      'Rich dark cocoa cupcakes topped with whipped ivory buttercream swirls, glossy chocolate ganache drizzle, and toasted coconut.',
    image: '/images/cupcakes-dark-chocolate.jpg',
    imageAlt: 'Dark chocolate cupcakes topped with ivory buttercream, dark ganache drizzle, and toasted coconut',
    optionHint: 'Single piece · Boxes of 4, 6 or 12',
    egglessSupported: false,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: false,
    variants: [
      { id: 'single', label: 'Single Piece', boxSize: 1, price: 125, stock: 18 },
      { id: 'box-4', label: 'Box of 4', boxSize: 4, price: 460, stock: 9 },
      { id: 'box-6', label: 'Box of 6', boxSize: 6, price: 660, stock: 7 },
      { id: 'box-12', label: 'Box of 12', boxSize: 12, price: 1250, stock: 5 },
    ],
  },

  // LITTLE DELIGHTS — DONUTS
  {
    id: 'silky-choco-vanilla-donuts',
    name: 'Belgian & Vanilla Glazed Donuts',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Donuts',
    flavours: ['Chocolate', 'Vanilla', 'Almond'],
    description:
      'Pillow-soft brioche rings hand-dipped in glossy dark chocolate and silky white vanilla glaze with toasted almond accents.',
    image: '/images/donuts-glazed-duo.jpg',
    imageAlt: 'Fresh donuts finished with glossy dark chocolate, white vanilla icing, and sliced nuts',
    optionHint: 'Single piece · Boxes of 4, 6 or 12',
    egglessSupported: true,
    egglessOnly: true,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: true,
    variants: [
      { id: 'single', label: 'Single Piece', boxSize: 1, price: 115, stock: 24 },
      { id: 'box-4', label: 'Box of 4', boxSize: 4, price: 420, stock: 12 },
      { id: 'box-6', label: 'Box of 6', boxSize: 6, price: 610, stock: 8 },
      { id: 'box-12', label: 'Box of 12', boxSize: 12, price: 1150, stock: 4 },
    ],
  },
  {
    id: 'signature-glazed-donut-box',
    name: 'Classic Patisserie Donut Assortment',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Donuts',
    flavours: ['Chocolate'],
    description:
      'Warm-baked rings coated in artisan glazes, chocolate drizzle, and delicate pastry toppings packaged fresh in our bakery box.',
    image: '/images/donuts-box-six.jpg',
    imageAlt: 'Open bakery box filled with six freshly glazed assorted donuts',
    optionHint: 'Single piece · Boxes of 4, 6 or 12',
    egglessSupported: false,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: false,
    variants: [
      { id: 'single', label: 'Single Piece', boxSize: 1, price: 120, stock: 18 },
      { id: 'box-4', label: 'Box of 4', boxSize: 4, price: 440, stock: 9 },
      { id: 'box-6', label: 'Box of 6', boxSize: 6, price: 640, stock: 6 },
      { id: 'box-12', label: 'Box of 12', boxSize: 12, price: 1190, stock: 3 },
    ],
  },

  // LITTLE DELIGHTS — CROISSANTS
  {
    id: 'french-butter-croissant',
    name: 'Classic French Butter Croissant',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Croissants',
    flavours: ['Butter'],
    description:
      '27-layer laminated pastry made with cultured butter for a shattering golden crust and honeycomb tender crumb.',
    image: '/images/croissant-butter.jpg',
    imageAlt: 'Golden flaky freshly baked French butter croissants',
    optionHint: 'Freshly baked single',
    egglessSupported: true,
    egglessOnly: true,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: true,
    variants: [{ id: 'single', label: 'Single Pastry', price: 180, stock: 16 }],
  },
  {
    id: 'toasted-almond-croissant',
    name: 'Toasted Almond Frangipane Croissant',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Croissants',
    flavours: ['Almond', 'Butter'],
    description:
      'Twice-baked flaky croissant filled with almond frangipane cream and topped with toasted flaked almonds.',
    image: '/images/croissant-almond.jpg',
    imageAlt: 'Flaky almond croissants topped with toasted sliced almonds',
    optionHint: 'Freshly baked single',
    egglessSupported: false,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: false,
    variants: [{ id: 'single', label: 'Single Pastry', price: 220, stock: 11 }],
  },

  // LITTLE DELIGHTS — BROWNIES
  {
    id: 'dark-chocolate-walnut-brownie',
    name: 'Fudge Chocolate Walnut Brownie',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Brownies',
    flavours: ['Chocolate', 'Walnut'],
    description:
      'Crackly-top dark chocolate brownie folded with slow-roasted walnuts, white chocolate chips, and cocoa drizzle.',
    image: '/images/brownie-walnut.jpg',
    imageAlt: 'Dark chocolate walnut fudge brownie squares with chocolate drizzle',
    optionHint: 'Single square',
    egglessSupported: true,
    egglessOnly: true,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: true,
    variants: [{ id: 'single', label: 'Single Square', price: 160, stock: 18 }],
  },
  {
    id: 'overload-ganache-brownie',
    name: 'Belgian Ganache Overload Brownie',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Brownies',
    flavours: ['Chocolate'],
    description:
      'Dense double-cocoa brownie finished with a silky pour of warm dark chocolate ganache.',
    image: '/images/brownie-cafe.jpg',
    imageAlt: 'Warm Belgian dark chocolate brownie drizzled with glossy ganache and topped with vanilla bean scoops',
    optionHint: 'Single square',
    egglessSupported: false,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: false,
    variants: [{ id: 'single', label: 'Single Square', price: 175, stock: 10 }],
  },

  // LITTLE DELIGHTS — CHEESECAKES
  {
    id: 'strawberry-compote-cheesecake',
    name: 'Strawberry Compote Baked Cheesecake',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Cheesecakes',
    flavours: ['Strawberry', 'Vanilla'],
    description:
      'Slow-baked vanilla cream cheesecake over a buttery biscuit crust, topped with bright homemade strawberry compote.',
    image: '/images/cheesecake-strawberry.jpg',
    imageAlt: 'Slice of creamy baked cheesecake glazed with strawberry fruit topping',
    optionHint: 'Classic slice',
    egglessSupported: true,
    egglessOnly: true,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: true,
    variants: [{ id: 'slice', label: 'Classic Slice', price: 290, stock: 9 }],
  },
  {
    id: 'classic-new-york-cheesecake',
    name: 'Caramelised Basque Baked Cheesecake',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Cheesecakes',
    flavours: ['Caramel', 'Vanilla'],
    description:
      'Creamy high-heat baked Basque cheesecake with a signature caramelised top and rich custardy centre.',
    image: '/images/cheesecake-classic.jpg',
    imageAlt: 'Slice of creamy golden-caramelised Basque baked cheesecake on a plate',
    optionHint: 'Classic slice',
    egglessSupported: false,
    egglessOnly: false,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: false,
    variants: [{ id: 'slice', label: 'Classic Slice', price: 270, stock: 7 }],
  },

  // LITTLE DELIGHTS — CREAM ROLLS
  {
    id: 'classic-vanilla-cream-rolls',
    name: 'Classic Vanilla Cream Rolls',
    collectionSlug: 'little-delights',
    collectionName: 'Little Delights',
    category: 'Cream Rolls',
    flavours: ['Vanilla', 'Butter'],
    description:
      'Golden flaky sugar-dusted puff pastry horns generously piped with velvety vanilla whipped cream.',
    image: '/images/cream-rolls.jpg',
    imageAlt: 'Golden flaky puff pastry cream rolls filled with piped chocolate cream and topped with cherries',
    optionHint: 'Single piece · Boxes of 4 or 6',
    egglessSupported: true,
    egglessOnly: true,
    egglessSurcharge: 0,
    supportsCakeMessage: false,
    featuredHome: true,
    variants: [
      { id: 'single', label: 'Single Piece', boxSize: 1, price: 110, stock: 16 },
      { id: 'box-4', label: 'Box of 4', boxSize: 4, price: 390, stock: 10 },
      { id: 'box-6', label: 'Box of 6', boxSize: 6, price: 560, stock: 8 },
    ],
  },
]

export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}

export function getStartingPrice(product) {
  return Math.min(...product.variants.map((v) => v.price))
}

export function hasAnyStock(product) {
  return product.variants.some((v) => v.stock > 0)
}

export function toCategorySlug(category) {
  return String(category).trim().toLowerCase()
}

export const BESTSELLER_PRODUCT_IDS = [
  'spanish-delight-praline-cake',
  'midnight-cocoa-cupcakes',
  'signature-glazed-donut-box',
  'classic-new-york-cheesecake',
]

export const ALL_FLAVOURS = Array.from(
  new Set(SAMPLE_PRODUCTS.flatMap((p) => p.flavours || []))
).sort()
