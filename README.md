<div align="center">

# little whisk.

*A little whisk of happiness.*

A single-brand boutique bakery storefront prototype built with **React**, **Vite**, and **Tailwind CSS** — featuring ready-made celebration cakes, frosted cupcakes, glazed donuts, croissants, brownies, and baked cheesecakes.

![React](https://img.shields.io/badge/React-19-6B4A3A?style=flat-square&logo=react&logoColor=FFF1E4)
![Vite](https://img.shields.io/badge/Vite-6-EDBECA?style=flat-square&logo=vite&logoColor=6B4A3A)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-FFD6DC?style=flat-square&logo=tailwindcss&logoColor=6B4A3A)

</div>

---

## Preview

![The Little Whisk — Hero Preview](docs/preview-hero.jpg)

<p align="center">
  <img src="docs/preview-categories.jpg" alt="The Little Whisk — Shop by Category Preview" width="100%" />
</p>

---

## What's Inside

- **Cinematic Hero** — Full-width, edge-to-edge muted autoplay bakery video with centered serif typography and quick CTAs (`Order Now`, `Explore Menu`).
- **Shop by Category** — Six clickable bakery categories in a continuous smooth marquee loop: *Cakes*, *Cupcakes*, *Donuts*, *Croissants*, *Brownies*, and *Cheesecakes*.
- **Signature Collection & Little Delights** — Distinct editorial product sections showcasing cakes & cupcakes alongside donuts, croissants, brownies, and cheesecakes, with live `500 g` / `1 kg` / `2 kg` cake weight selection.
- **Bestsellers & Brand Story** — Soft-arch bestseller showcase, editorial "Why Choose Us" section, demo newsletter sign-up, and clean four-column footer.
- **Full Shop & Category Pages** — Reusable `/shop` and `/shop/:categorySlug` routes with URL-synced search (name, category, flavour), multi-filter controls (category, price range, flavour, egg/eggless, availability), and sorting.
- **Dynamic Product Details (`/products/:productId`)** — Real-life bakery photography, live price calculations, cake weights (`500 g`, `1 kg`, `2 kg`), eggless toggle, optional personalised cake message (up to 40 chars), single piece or box of `4` / `6` / `12` for cupcakes & donuts, and stock validation.
- **Persistent Shopping Cart (`/cart` & Drawer)** — React Context + `localStorage` persistence, merges identical configurations while keeping different variants/messages separate, enforces stock limits, and updates navbar cart count instantly.
- **Guest Checkout (`/checkout`)** — No login required. Validates customer details, complete delivery address, 6-digit PIN code, non-past delivery dates, and preferred time slots, while preserving cart and form draft when returning to the cart.

---

## Brand Palette & Typography

| Token | Hex | Role |
| --- | --- | --- |
| Dusty Rose | `#EDBECA` | Accents & active highlights |
| Soft Blush Pink | `#FFD6DC` | Soft badges & tinted surfaces |
| Vanilla Cream | `#FFF1E4` | Primary page canvas |
| Cocoa Brown | `#6B4A3A` | Primary text, wordmark & CTAs |
| Supporting Cocoa | `#8A6A5A` | Secondary captions & labels |

**Typography:** `Fraunces` (display & wordmark) paired with `Plus Jakarta Sans` (UI & body copy).

---

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4
- **Routing:** React Router DOM 7
- **Icons:** Lucide React
- **State & Storage:** React Context API, `localStorage` (cart), `sessionStorage` (checkout draft)

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## Project Structure

```text
src/
├── components/   # Navbar, Hero, Category marquee, Collection cards, CartDrawer, Footer
├── context/      # CartContext (localStorage persistence + cross-tab sync)
├── data/         # Shared sample product catalog (SAMPLE_PRODUCTS)
├── pages/        # HomePage, ShopPage, CatalogPage, ProductDetailPage, CartPage, CheckoutPage
├── utils/        # Pure helpers for cart, filtering/sorting, and checkout validation
├── App.jsx       # Route configuration
└── index.css     # Tailwind theme tokens & animations
public/
├── images/       # Genuine real-life bakery photographs
└── videos/       # Hero bakery video
docs/             # Storefront preview screenshots for this README
```

---

## Current Status

This repository currently hosts the **frontend storefront prototype** using sample product data and local browser persistence. Backend APIs, database integration, real payment processing, and the admin dashboard are planned for subsequent stages.
