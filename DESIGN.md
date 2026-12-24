# Design System & UI/UX Specification (`DESIGN.md`): The Little Whisk

**Document Status:** Design Blueprint v1.0  
**Product Reference:** [PRD.md](./PRD.md) (Version 1.0)  
**Brand Name:** The Little Whisk  
**Wordmark:** `little whisk.`  
**Primary Tagline:** *A little whisk of happiness.*  
**Secondary Tagline:** *Happiness in every bite.*  
**Frontend Stack Target:** React.js, Vite, Tailwind CSS  
**Last Updated:** 2026-12-22  

---

## 1. Creative Direction & Brand Philosophy

### 1.1 Aesthetic Vision: The Boutique Patisserie Experience

**The Little Whisk** must feel like stepping through the warm brass-and-glass doors of an artisanal boutique bakery on a sunny morning—not scrolling through a crowded mass-market food aggregator or a sterile SaaS storefront.

- **Design Personality:** Soft, charming, vibrant, joyful, playful yet premium.
- **Tactile Warmth:** Every surface leans into confectionery materiality—whipped Vanilla Cream backgrounds (`#FFF1E4`), Soft Blush Pink ribbons (`#FFD6DC`), Dusty Rose accents (`#EDBECA`), and rich Cocoa Brown ink (`#6B4A3A`).
- **Food-First Restraint:** Photography and culinary motion are the heroes. Chrome, borders, shadows, and interactive controls step back into quiet refinement so real-life glazes, buttercream swirls, flaky croissant layers, and fudgy brownies command visual appetite.

### 1.2 Competitive Inspiration Without Imitation

The interface draws disciplined UX lessons from **Theobroma**, **Bakingo**, and **Chef Bakers** while establishing a distinct boutique identity:

| Reference | Strategic Design Lesson Applied | Intentional Departure for The Little Whisk |
| :--- | :--- | :--- |
| **Theobroma** | Warm artisanal brand storytelling and unmistakable grouping between celebration cakes and everyday patisserie treats. | Replaces dense utility strips and multi-city popups with a serene Vanilla Cream canvas and generous editorial breathing room. |
| **Bakingo** | Clear, low-friction variant pills (`500 g` / `1 kg` / `2 kg`, `4` / `6` / `12`) and an intuitive inline cake inscription box with character counter. | Replaces rigid utility tables and aggressive upsell banners with soft Cocoa/Rose selector pills and calm hierarchy. |
| **Chef Bakers** | Unmistakable eggless dietary signaling and straightforward delivery date/time selection at checkout. | Strips away promotional clutter, countdown badges, and multi-banner noise in favor of a curated, high-trust guest checkout. |

### 1.3 Anti-Patterns Strictly Prohibited

To preserve boutique authenticity and avoid generic AI-generated UI tropes:
- **No generic SaaS icon-box grids** (e.g., three identical pastel circles bragging *"Fresh Daily / Fast Delivery / Best Quality"*).
- **No dark-mode neon, glassmorphism blobs, 3D hover tilt effects, animated confetti, or floating particle gimmicks.**
- **No fake urgency badges, countdown timers, bloated promo carousels, or cluttered text overlays covering food photography.**
- **No unrequested features** outside [PRD.md](./PRD.md) (no customer login prompts, wishlists, promo code fields, review stars, candle/knife add-on popups, or BI analytics charts in Admin).

---

## 2. Brand Identity & Wordmark System

### 2.1 Wordmark Specification: `little whisk.`

- **Exact Rendering:** Always rendered in lowercase: **`little whisk.`** (including the concluding period, which acts as a subtle, confident visual anchor).
- **Typography:** Set in the brand's primary editorial serif (`Fraunces`), weight `600` (SemiBold), optical size enabled (`opsz`), tight tracking (`-0.025em`), line-height `1.0`.
- **Color Application:**
  - On light backgrounds (`#FFF1E4`, `#FFFFFF`, `#FFD6DC`): **Cocoa Brown (`#6B4A3A`)**.
  - On dark/cocoa backgrounds or the hero video scrim: **Vanilla Cream (`#FFF1E4`)** or crisp **White (`#FFFFFF`)**.
- **Clear Space:** Minimum clear space equal to the height of the lowercase `l` on all sides. Never stretch, rotate, apply drop shadows, or render in all-caps.

### 2.2 Brand Taglines & Verbal Hierarchy

- **Primary Tagline:** *"A little whisk of happiness."* — Used as the hero display headline or primary brand signature.
- **Secondary Tagline:** *"Happiness in every bite."* — Used as supporting hero subheadline, editorial section anchor, or order confirmation warm sign-off.
- **Microcopy Tone:** Warm, inviting, clear, and concise. Avoid robotic system jargon (*"Submit Transaction"*) in favor of natural bakery phrasing (*"Complete Demo Order"*, *"Personalise Your Cake Message"*, *"Freshly Prepared for Your Selected Date"*).

---

## 3. Approved Color Palette & Accessibility Governance

### 3.1 Core Brand Palette

| Swatch Name | Hex | Role & Emotional Character |
| :--- | :--- | :--- |
| **Dusty Rose** | `#EDBECA` | Boutique signature accent: collection highlights, soft editorial dividers, active selection tints, celebratory badges, and subtle hover warmth. |
| **Soft Blush Pink** | `#FFD6DC` | Joyful pastel lift: secondary callout bands, soft category pills, subtle tag fills, and delicate hero/section accents. |
| **Vanilla Cream** | `#FFF1E4` | Primary canvas backdrop: replaces harsh sterile white across storefront pages with inviting whipped-cream warmth. |
| **Cocoa Brown** | `#6B4A3A` | Primary ink & primary action fill: headlines, wordmark, body copy on cream/white, primary CTAs, active borders, and footer grounding. |
| **Muted Cocoa** *(Supporting Text)* | `#8A6A5A` | Supporting copy: secondary metadata, form helper captions, breadcrumb paths, subtle input borders, and inactive tab labels (within contrast rules below). |

### 3.2 Supporting Surface & Semantic Utility Tokens

To ensure WCAG 2.1 AA accessibility across forms, product cards, dietary indicators, and Admin tables without overpowering the approved palette:

| Utility Token | Value | Usage |
| :--- | :--- | :--- |
| **Crisp Cream White** | `#FFFFFF` | Elevated product card frames, input field interiors, cart drawer surface, and checkout/admin panels sitting atop `#FFF1E4`. |
| **Soft Cocoa Hairline** | `rgba(107, 74, 58, 0.14)` | Subtle borders on white/cream cards, dividers, and input strokes (`1px solid`). |
| **Hero Scrim Gradient** | `rgba(107, 74, 58, 0.74)` -> `0%` | Localized warm-cocoa protective gradient behind hero typography only (never a full-frame opaque mask). |
| **Eggless Indicator** *(Dietary)* | `#2E6F40` (Leaf Green dot + `#EDF6EF` subtle tint) | Standard bakery dietary cue paired with explicit text *"Eggless"* (never color alone). |
| **Regular / Contains Egg** | `#8A6A5A` (Neutral warm indicator) | Paired with explicit text *"Classic (With Egg)"* or omitted when fixed per `OQ-03`. |
| **Semantic Success** | `#2E6F40` on `#EDF6EF` | Order confirmed banner and active/in-stock admin status badges. |
| **Semantic Error / Conflict** | `#9E3B3B` on `#FDF2F2` | Form validation messages, stock-conflict alerts, and simulated demo payment failure banners (warm berry-red tuned to Cocoa/Rose rather than neon `#FF0000`). |
| **Semantic Warning / Pending** | `#9C6520` on `#FDF6E9` | Low-stock indicator or `PREPARING` status pill in Admin. |

### 3.3 Verified Contrast & Accessibility Matrix (WCAG 2.1)

Measured luminance contrast ratios govern all text/surface pairings:

| Foreground | Background | Measured Ratio | Permitted Usage |
| :--- | :--- | :--- | :--- |
| **Cocoa Brown (`#6B4A3A`)** | **Crisp White (`#FFFFFF`)** | `7.88 : 1` (AAA) | All text sizes: card titles, prices, form inputs, admin tables. |
| **Cocoa Brown (`#6B4A3A`)** | **Vanilla Cream (`#FFF1E4`)** | `7.11 : 1` (AAA) | All text sizes: page headings, editorial copy, nav links. |
| **Cocoa Brown (`#6B4A3A`)** | **Soft Blush (`#FFD6DC`)** | `5.97 : 1` (AA+) | All text sizes: blush section banners, category chips, secondary buttons. |
| **Cocoa Brown (`#6B4A3A`)** | **Dusty Rose (`#EDBECA`)** | `4.81 : 1` (AA) | All text sizes: rose badges, selected pill fills, highlighted tabs. |
| **Vanilla Cream (`#FFF1E4`)** | **Cocoa Brown (`#6B4A3A`)** | `7.11 : 1` (AAA) | Primary CTA button text, dark footer text, active dark pills. |
| **Crisp White (`#FFFFFF`)** | **Cocoa Brown (`#6B4A3A`)** | `7.88 : 1` (AAA) | High-contrast hero CTAs, primary button labels, dark badges. |
| **Muted Cocoa (`#8A6A5A`)** | **Crisp White (`#FFFFFF`)** | `4.90 : 1` (AA) | Supporting body copy, card subtitles, form helper text inside white surfaces. |
| **Muted Cocoa (`#8A6A5A`)** | **Vanilla Cream (`#FFF1E4`)** | `4.42 : 1` | Large text (`>=18px` bold or `>=24px`), decorative labels, borders—**never** small critical body text (`<18px`) on `#FFF1E4`; use `#6B4A3A` at `85%`+ or `#6B4A3A` instead. |
| **Muted Cocoa (`#8A6A5A`)** | **Soft Blush / Dusty Rose** | `<= 3.71 : 1` | **Prohibited for body text** on `#FFD6DC` or `#EDBECA`. Always use `#6B4A3A` on pink surfaces. |

---

## 4. Typography System

### 4.1 Font Pairing & Rationale

- **Display & Editorial Serif — `Fraunces`** (Google Fonts, optical size `opsz` 9–144, weights `400`, `500`, `600`; CSS fallback: `'Georgia', serif`):
  - *Why it fits:* `Fraunces` possesses subtle, soft-edged serifs and warm organic curves that mirror piped frosting and classic Parisian/artisanal patisserie lettering. It makes the lowercase wordmark **`little whisk.`** unmistakably charming, joyful, and premium without feeling stiff or corporate.
- **UI & Body Sans-Serif — `Plus Jakarta Sans`** (Google Fonts, weights `400`, `500`, `600`, `700`; CSS fallback: `system-ui, -apple-system, sans-serif`):
  - *Why it fits:* Clean geometric openness paired with friendly warmth ensures crisp legibility across small variant pills (`500 g`, `1 kg`, `2 kg`), checkout forms, cake message counters, and dense Admin order tables.
- **Numeric Discipline:** Apply `font-variant-numeric: tabular-nums` on all prices, cart subtotals, stock counters, dates, and order numbers so columns and dynamic price updates never jitter horizontally.

### 4.2 Type Scale (Fluid / Responsive)

| Token | Font Family | Mobile (`375px`) | Desktop (`>=1024px`) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-hero` | `Fraunces` | `36px` (`2.25rem`) | `60px` (`3.75rem`) | `600` | `1.08` | `-0.025em` | Hero primary tagline (*A little whisk of happiness.*) |
| `h1-page` | `Fraunces` | `30px` (`1.875rem`) | `44px` (`2.75rem`) | `600` | `1.15` | `-0.02em` | Collection headers, Product Detail title, Confirmation title |
| `h2-section` | `Fraunces` | `26px` (`1.625rem`) | `34px` (`2.125rem`) | `500` | `1.22` | `-0.015em` | Home section headings (*Signature Collection*, *Little Delights*) |
| `h3-card` | `Fraunces` | `20px` (`1.25rem`) | `22px` (`1.375rem`) | `500` | `1.28` | `-0.01em` | Product card titles, Checkout step headings |
| `lead-copy` | `Plus Jakarta Sans` | `16px` (`1rem`) | `18px` (`1.125rem`) | `400` | `1.6` | `0em` | Hero secondary tagline, collection intros |
| `body-base` | `Plus Jakarta Sans` | `15px` (`0.9375rem`) | `16px` (`1rem`) | `400` | `1.6` | `0em` | Product descriptions, checkout instructions, admin detail copy |
| `ui-label` | `Plus Jakarta Sans` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `600` | `1.4` | `0.01em` | Form labels, button text, navigation items, variant pills |
| `caption-meta` | `Plus Jakarta Sans` | `12px` (`0.75rem`) | `13px` (`0.8125rem`) | `500` | `1.4` | `0.04em` | Collection eyebrows (uppercase tracking), eggless tags, character counters |

---

## 5. Layout Grid, Spacing Rhythm, Radius & Elevation

### 5.1 Responsive Grid & Breakpoints

Following mobile-first Tailwind breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`):
- **Global Content Max-Width:** `1280px` (`max-w-7xl`) centered with generous horizontal gutters:
  - Mobile (`<640px`): `20px` (`px-5`), `4`-column flexible grid (`16px` gutter).
  - Tablet (`768px`): `32px` (`px-8`), `8`-column grid (`24px` gutter).
  - Desktop (`>=1024px`): `48px` (`px-12`), `12`-column grid (`28px`–`32px` gutter).
- **Storefront Product Grids:**
  - Mobile (`375px`): `1` column (or `2` compact columns where card titles remain readable; recommended `1` column featured / `2` columns on `>=480px` or `sm` with clean short titles).
  - Tablet (`768px`): `2` columns.
  - Desktop (`>=1024px`): `3` columns for *Signature Collection* editorial breathing room (or `3`–`4` columns on Catalog browse page `P2`).
- **Admin Dashboard Width:** Fluid up to `1440px` (`max-w-[1440px]`) with fixed `240px` collapsible sidebar on desktop and clean top drawer on mobile/tablet.

### 5.2 Spacing Rhythm (8px Base Scale)

- **Section Vertical Cadence (Storefront):** `64px` (`py-16`) on mobile, `96px` (`py-24`) on desktop between major editorial sections so bakery visuals never feel crowded.
- **Internal Card Padding:** `16px`–`20px` (`p-4` to `p-5`) inside product cards; `24px`–`32px` (`p-6` to `p-8`) inside checkout and admin panels.
- **Control Rhythm:** Minimum `8px` (`gap-2`) between inline pills; minimum `16px` (`gap-4`) between form fields; minimum `44px × 44px` interactive hit target on all mobile buttons, icon actions, and quantity steppers.

### 5.3 Corner Radius & Elevation Philosophy

- **Corner Radius (Soft & Welcoming, Never Blobby):**
  - Product Cards & Checkout Containers: `16px` (`rounded-2xl`) — soft confectionery warmth while maintaining clean grid lines.
  - Product Photography Frames: `12px` (`rounded-xl`) nested cleanly inside cards, or edge-to-edge top image cap matching `16px` top corners.
  - Buttons & Pill Selectors: Full pill (`9999px` / `rounded-full`) for storefront primary/secondary CTAs, variant pills (`500 g`, `1 kg`, `2 kg`, `4`, `6`, `12`), and dietary badges; `12px` (`rounded-xl`) for text inputs, cake message fields, and Admin action controls.
- **Elevation (Flat-First with Whisper-Soft Warm Shadows):**
  - Avoid heavy grey box shadows (`shadow-lg` muddies cream surfaces).
  - Default cards rest at flat `0` elevation with a delicate `1px solid rgba(107, 74, 58, 0.12)` border on Crisp White (`#FFFFFF`).
  - Hover / Active Drawer elevation uses warm Cocoa-tinted diffused shadow: `0 12px 30px -10px rgba(107, 74, 58, 0.14)`.

---

## 6. Motion, Video & Photography Art Direction

### 6.1 Hero Section: Full-Width Cinematic Video Specification

The Home Page (`P1`) opens immediately with an edge-to-edge full-width cinematic hero backed by the **supplied bakery video**:

- **Media Behavior:**
  - `width: 100%` (`100vw`), height `clamp(520px, 82vh, 860px)` on desktop (`clamp(480px, 76vh, 640px)` on mobile) so the bottom edge reveals the start of the storefront content below the fold—inviting immediate scroll.
  - Playback attributes: **`muted`**, **`autoPlay`**, **`loop`**, **`playsInline`**.
  - **Motion Content:** Showcases cupcake frosting swirls, falling sprinkles, and glossy chocolate syrup cascading over donuts and chocolate cake.
  - **Asset Supply Note:** No video file is currently present in the workspace; the actual supplied video file (`.mp4` / `.webm`) plus a crisp high-resolution fallback `poster` frame will be wired into this slot during implementation.
- **Overlay Composition — Protecting the Food:**
  - **Rule:** Never place centered heavy dark boxes or full-screen murky black overlays over the frosting, sprinkles, or syrup pour.
  - **Placement:** Anchor the overlay typography inside a clean **bottom-left editorial zone** (max-width `560px`, padding `48px` desktop / `24px` mobile) occupying roughly the lower-left quadrant, leaving the central and upper-right food action crisp and unobstructed.
  - **Protective Scrim:** Apply a subtle, asymmetric Cocoa Brown gradient (`linear-gradient(75deg, rgba(107, 74, 58, 0.78) 0%, rgba(107, 74, 58, 0.42) 45%, rgba(107, 74, 58, 0) 78%)`) plus a soft bottom edge feather so white/Vanilla Cream typography achieves `> 7:1` contrast without dimming the entire video.
- **Overlay Content Stack:**
  1. Small blush/cream eyebrow label: `ARTISAN READY-MADE BAKERY` (or subtle lowercase wordmark badge if header is transparent at top).
  2. Display Headline (`Fraunces`, `#FFF1E4` / `#FFFFFF`): **A little whisk of happiness.**
  3. Supporting Lead (`Plus Jakarta Sans`, `#FFD6DC` / `#FFF1E4`): **Happiness in every bite.** — paired with a concise one-line invitation to explore ready-made cakes, cupcakes, and daily treats.
  4. Dual Ordering CTAs (stacked on narrow mobile, inline on tablet+):
     - **Primary CTA:** `Explore Signature Collection` (Vanilla Cream `#FFF1E4` fill with Cocoa Brown `#6B4A3A` text on dark hero scrim — high-contrast `7.11:1`, shifts to `#FFD6DC` on hover).
     - **Secondary CTA:** `Shop Little Delights` (Crisp translucent dark-cocoa glass-free outline button: `1.5px solid #FFF1E4`, text `#FFF1E4`, subtle `#6B4A3A` backdrop fill at `35%` opacity for guaranteed legibility).
- **Reduced Motion Accessibility:** Under `@media (prefers-reduced-motion: reduce)`, pause video playback and display the clean static `poster` still frame.

### 6.2 Real-Life Product Photography Standards

- **Authenticity Mandate:** Every catalog product card, collection banner, and detail view must use **genuine, properly licensed real-life bakery photographs** (stored and served via **Cloudinary**). **Never** use AI-generated food renders, plastic 3D illustrations, or watermarked stock imagery.
- **Photographic Aesthetic:**
  - Warm natural bakery daylight, appetizing texture detail (crumb, ganache sheen, buttercream peaks, flaky lamination, dusted cocoa).
  - Backgrounds in photography should favor warm parchment, linen, soft marble, muted timber, or gentle blush/cream surfaces that complement `#FFF1E4` and `#6B4A3A`.
- **Aspect Ratio & Framing Consistency:**
  - Storefront Product Cards (`P1`, `P2`): Uniform `4:5` portrait (or `1:1` square—consistent site-wide; `4:5` recommended to give tall celebration cakes and layered cupcakes generous headroom) with `object-cover` and centered focal framing.
  - Product Detail Page (`P3`): `1:1` or `4:5` high-resolution showcase image with clean `16px` rounded frame.
  - Cloudinary Delivery Optimization: Request responsive widths with `f_auto, q_auto` transformations so imagery stays razor-sharp on Retina screens without slowing mobile checkout.
- **Zero Visual Clutter Over Photos:** Maximum **one** compact dietary/stock pill positioned subtly in a corner (`12px` inset) when needed—no multi-badge stacks, price ribbons, or text descriptions stamped across the photograph.

### 6.3 Motion & Micro-Interaction Restraint

- **Allowed Transitions:** Subtle `180ms–220ms cubic-bezier(0.22, 1, 0.36, 1)` transitions on button backgrounds, border highlights, and cart drawer slide-over (`250ms` ease-out).
- **Card Image Hover:** Gentle `transform: scale(1.03)` (`300ms` ease-out) inside `overflow-hidden` frame without shifting card layout bounds.
- **Prohibited Effects:** No scroll-triggered bounce animations, no spring-wobble on cards, no continuous pulsing buttons.

---

## 7. Navigation & Global Chrome

### 7.1 Storefront Top Navigation Bar

- **Height & Positioning:** Sticky top bar (`height: 72px` desktop, `64px` mobile).
  - On the Home Page (`P1`) over the top of the Hero video, begins softly translucent (`rgba(255, 241, 228, 0.92)` with subtle bottom hairline, or crisp `#FFF1E4` solid bar—solid `#FFF1E4` with `backdrop-blur-md` at `95%` opacity guarantees zero nav-link contrast failures against changing video frames!).
- **Desktop Layout (`>=1024px`):** Three balanced zones inside `max-w-7xl`:
  1. **Left — Wordmark:** `little whisk.` (links to `/`).
  2. **Center — Primary Links (strictly aligned to `PRD.md`):**
     - `Signature Collection` (`/collections/signature-collection`)
     - `Little Delights` (`/collections/little-delights`)
     - `All Treats` (`/products`)
     - Active route marked with a crisp `2px` Dusty Rose / Cocoa Brown underline (`#6B4A3A` text, `#EDBECA` or `#6B4A3A` underline).
  3. **Right — Search & Cart:**
     - Compact inline search bar or expandable search input (`Search cakes, cupcakes, brownies...`) routing to `/products?q=...`.
     - **Cart Button:** Shopping bag SVG icon + dynamic item-count pill badge (`#EDBECA` fill with `#6B4A3A` bold number when `count > 0`).
  - **Strict Omission:** Zero customer Login / Sign-Up / Account icons per `PRD.md` V1 scope.
- **Mobile Navigation (`<1024px`):**
  - Left: Hamburger menu button (`44px × 44px` hit target) opening a clean Vanilla Cream slide-out menu listing *Signature Collection* (with *Cakes*, *Cupcakes* quick links), *Little Delights* (with *Donuts*, *Croissants*, *Brownies*, *Cheesecakes* quick links), and *All Products*.
  - Center: `little whisk.` wordmark.
  - Right: Search toggle icon + Cart icon with count badge.
  - Expanding search bar slides cleanly below the mobile header when tapped so the top bar never wraps.

### 7.2 Storefront Footer

- **Background:** Deep **Cocoa Brown (`#6B4A3A`)** with **Vanilla Cream (`#FFF1E4`)** typography and **Soft Blush (`#FFD6DC`)** muted accents—creating a rich, grounded bookend at the bottom of the cream page.
- **Content (Strictly Scoped to `PRD.md`):**
  - Brand column: `little whisk.` wordmark in `#FFF1E4`, *"A little whisk of happiness."* / *"Happiness in every bite."*
  - Collection links column: *Signature Collection* (Cakes, Cupcakes) and *Little Delights* (Donuts, Croissants, Brownies, Cheesecakes).
  - Legal/Utility row: Copyright notice and optional subtle Admin Portal link (`OQ-22` pending stakeholder confirmation—omit from public footer if direct URL access only is preferred).
  - **Omitted:** No newsletter signup forms, no dummy social-media bloat unless real brand handles exist, no store locator links.

### 7.3 Admin Navigation Shell (`P8`)

- **Aesthetic Shift:** Retains The Little Whisk brand DNA (`#FFF1E4` sidebar/canvas tint, `#6B4A3A` typography, `#FFFFFF` workspace cards) while prioritizing **clarity, scanability, and operational speed** over decorative editorial spacing.
- **Layout:**
  - **Left Sidebar (`240px` fixed on desktop, slide-over drawer on mobile):** `little whisk.` wordmark + `ADMIN` pill badge (`#FFD6DC` / `#6B4A3A`), navigation links for:
    - Overview (`/admin`)
    - Products, Pricing & Inventory (`/admin/products`)
    - Orders (`/admin/orders`)
  - **Top Utility Bar (`64px`):** Current page title, authenticated admin identifier, and **Log Out** button.

---

## 8. Component Library Specifications

### 8.1 Buttons & Calls to Action

All buttons use `Plus Jakarta Sans` `14px`–`15px` `font-semibold`, minimum height `44px` (`48px` for primary checkout/PDP CTAs), `rounded-full` on storefront (`rounded-xl` inside dense admin tables), and `cursor-pointer`.

| Variant | Default State | Hover / Active State | Disabled State | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary CTA** | Background `#6B4A3A` (Cocoa Brown), Text `#FFF1E4` | Background `#55392B` (deepened cocoa), subtle lift; `2px` `#EDBECA` outer focus ring on `:focus-visible` | Background `rgba(107, 74, 58, 0.35)`, Text `#FFF1E4`, `cursor-not-allowed` | Add to Cart, Proceed to Checkout, Place Demo Order, Save Product |
| **Secondary CTA** | Background `#FFD6DC` (Soft Blush Pink), Text `#6B4A3A`, Border `1px solid #EDBECA` | Background `#EDBECA` (Dusty Rose), Text `#6B4A3A` | Opacity `50%` | Browse Collection, Secondary Hero action, Quick Edit |
| **Outline / Ghost** | Transparent fill, Border `1.5px solid #6B4A3A`, Text `#6B4A3A` | Background `rgba(237, 190, 202, 0.25)` | Opacity `45%` | Clear Filters, Cancel modal, Continue Shopping |
| **Hero Primary** *(Dark Video Context)* | Background `#FFF1E4`, Text `#6B4A3A` | Background `#FFD6DC`, Text `#6B4A3A` | N/A | Primary ordering CTA over Hero video |
| **Destructive / Deactivate** | Background `#FDF2F2`, Border `1px solid #D99B9B`, Text `#9E3B3B` | Background `#F9E1E1` | Opacity `45%` | Remove item, Deactivate product, Cancel order |

### 8.2 Product Cards (`P1`, `P2`)

Designed for instant appetite appeal and zero cognitive clutter:

- **Container:** `#FFFFFF` Crisp White fill, `1px solid rgba(107, 74, 58, 0.12)` border, `rounded-2xl` (`16px`), subtle hover shadow (`0 12px 30px -10px rgba(107, 74, 58, 0.14)`). Entire card links to Product Detail Page (`P3`).
- **Top Media Region (`aspect-[4/5]`):**
  - Edge-to-edge rounded top (`rounded-t-2xl`), `overflow-hidden`, crisp real-life Cloudinary photograph.
  - **Single Optional Corner Pill:**
    - Top-left: Compact **Eggless** pill (`#EDF6EF` fill, green dot + `#2E6F40` text, `12px` medium) when item is inherently eggless or eggless-featured (subject to `OQ-03`).
    - If Out of Stock (`stock === 0`): Subtle centered or top-right neutral Vanilla Cream pill (`#FFF1E4` fill, `#6B4A3A` text: *Out of Stock*) with gentle `opacity-75` on image—never harsh red ribbons.
- **Card Body (`p-4` / `16px`–`20px`):**
  1. **Eyebrow:** Category label (`CAKES`, `CUPCAKES`, `DONUTS`, etc.) in `11px` uppercase `tracking-[0.08em]` `#8A6A5A`.
  2. **Product Title:** `Fraunces` `20px` `#6B4A3A`, clamped cleanly to max 2 lines.
  3. **Short Descriptor / Option Hint:** Single subtle line in `13px` `#8A6A5A` (e.g., *500 g · 1 kg · 2 kg* for Cakes, *Boxes of 4, 6 or 12* for Cupcakes/Donuts) — strictly informational, never crowded.
  4. **Bottom Price & Action Row:**
     - Left: Authoritative price formatted cleanly with `tabular-nums` in `16px` bold `#6B4A3A` (prefixed *"From "* when multiple weights/box sizes exist; currency per `OQ-01`).
     - Right: Compact `Select Options` pill affordance (`#FFD6DC` hover -> `#EDBECA` `#6B4A3A`) signaling click-through to configure weight, box size, eggless choice, or cake message on `P3`.

### 8.3 Variant Selectors, Eggless Control, Cake Message & Stepper (`P3`)

- **Option Selector Pills (Cake Weights `500 g`, `1 kg`, `2 kg` & Box Sizes `Box of 4`, `Box of 6`, `Box of 12`):**
  - Horizontal wrapped flex group (`gap-2.5`).
  - **Unselected:** `#FFFFFF` fill, `1.5px solid rgba(107, 74, 58, 0.22)`, Text `#6B4A3A`, `min-h-[44px] px-5 rounded-full`.
  - **Selected:** `#EDBECA` (Dusty Rose) or `#6B4A3A` (Cocoa Brown) fill — recommended **`#6B4A3A` fill with `#FFF1E4` text** and `2px` `#EDBECA` offset ring for unmistakable clarity even for color-blind users!
  - **Unavailable Variant (`stock === 0`):** Dashed border `rgba(107, 74, 58, 0.2)`, `#8A6A5A` muted text with subtle *"Out of Stock"* caption or diagonal strikethrough, disabled (`aria-disabled="true"`).
- **Eggless Option Control (Subject to `OQ-03`):**
  - Segmented two-pill toggle (`Classic` vs `Eggless` with green dietary dot) styled identically to variant pills, OR crisp badge (`100% Eggless`) when product-level fixed.
- **Short Personalised Cake Message Field (Cakes; `OQ-07`, `OQ-08`):**
  - Styled container in `#FFF1E4` / `#FFFFFF` with `1px solid rgba(107, 74, 58, 0.22)` `rounded-xl`.
  - Explicit visible label: *"Personalised Message on Cake (Optional)"*.
  - Helpful placeholder example (e.g., *"e.g., Happy Birthday Maya"*).
  - Live right-aligned character counter (`0 / [MAX]` in `tabular-nums`, `#8A6A5A`, turning `#9E3B3B` if limit approached/exceeded).
- **Quantity Stepper:**
  - Compact rounded-full pill control (`h-[44px]`) with `-`, numeric count (`tabular-nums`), and `+` buttons (`44px` hit width each), disabled `-` at `1` and disabled `+` at available variant stock limit.

### 8.4 Forms, Validation & Interactive Feedback

- **Form Surfaces:** Inputs sit on Crisp White (`#FFFFFF`) with `1.5px solid rgba(107, 74, 58, 0.22)` border, `rounded-xl`, `min-h-[46px]`, `px-4`, Cocoa Brown (`#6B4A3A`) text, and `#8A6A5A` placeholder/helper text (`4.90:1` contrast verified!).
- **Focus Ring:** `border-[#6B4A3A]` paired with `ring-3 ring-[#EDBECA]/60` (soft Dusty Rose glow—high visibility, tactile warmth).
- **Validation Error State:** Border shifts to `#9E3B3B`, accompanied by an inline SVG warning icon + clear text error message directly beneath the input (`#9E3B3B`, `13px`). Never rely on border color alone.
- **Date & Time Selectors (`P5`):**
  - Preferred Delivery Date: Clean native/accessible calendar picker highlighting unavailable/past dates as disabled per `OQ-14`.
  - Preferred Delivery Time: Tactile radio-pill slot cards (`#FFFFFF` default -> `#FFD6DC` + `#6B4A3A` border selected) if slots are confirmed, or clean styled time input per `OQ-14`.
- **Feedback Banners:**
  - **Demo Payment Notice (`P5`):** Soft Blush (`#FFD6DC`) banner with Cocoa (`#6B4A3A`) border/icon explicitly reading: *"Demo Payment Mode — Simulated checkout for preview purposes. No real money is charged."*
  - **Stock / Price Conflict Alert (`P5`):** Warm amber/berry alert card pinpointing affected cart items without clearing filled delivery address inputs.

---

## 9. Page-by-Page Design Specifications (`P1`–`P10`)

Every page specification below maps strictly to its corresponding requirement in [PRD.md Section 5](./PRD.md#L172-L281).

### P1: Storefront Home Page (`/`)

**Layout Flow (Vertical Rhythm):**
1. **Hero Section (Full-Width Cinematic Video):**
   - Edge-to-edge looping muted bakery video (cupcake frosting, falling sprinkles, chocolate syrup over donuts and chocolate cake).
   - Bottom-left overlay with `A little whisk of happiness.`, `Happiness in every bite.`, and primary/secondary collection CTAs.
2. **Signature Collection Showcase (`#FFF1E4` Vanilla Cream Band, `py-16 lg:py-24`):**
   - Editorial header block: Dusty Rose eyebrow pill (`THE CLASSICS`), `Fraunces` H2 (`Signature Collection`), brief description highlighting ready-made **Cakes** (`500 g`, `1 kg`, `2 kg`, optional personalised messages) and **Cupcakes** (boxes of `4`, `6`, `12`), plus *"View All Signature Collection ->"* link.
   - Asymmetric or clean `3`-column showcase grid featuring real-life Cake & Cupcake photography cards + two clear category entry cards (**Cakes** / **Cupcakes**) linking directly to filtered views.
3. **Little Delights Showcase (`#FFD6DC`/35 Soft Blush Editorial Band, `py-16 lg:py-24`):**
   - Editorial header block: `Fraunces` H2 (`Little Delights`), concise intro introducing **Donuts** (boxes of `4`, `6`, `12`), **Croissants**, **Brownies**, and **Cheesecakes**, plus *"Explore Little Delights ->"* link.
   - Clean `4`-column category preview strip (or `4`-card featured product row) displaying genuine, appetizing real-life photography of Donuts, Croissants, Brownies, and Cheesecakes with high-craft framing.
4. **Boutique Brand Closing Strip (`#FFF1E4` Band, `py-16`):**
   - Quiet editorial centerpiece featuring the lowercase wordmark `little whisk.`, secondary tagline *"Happiness in every bite."*, and a centered primary CTA (`Browse Full Menu`) to funnel shoppers straight to `/products`. *(Kept strictly brand/catalog-focused without inventing unrequested newsletter or testimonial widgets.)*

### P2: Catalog, Search & Filter Page (`/products`, `/collections/:collectionSlug`)

- **Top Collection Banner:** Compact `#FFD6DC`/45 or `#FFF1E4` editorial header (not a tall banner that pushes products off-screen) showing Collection/Category name, brief subtitle, and breadcrumb.
- **Sticky/Unified Search & Filter Bar:**
  - Desktop: Clean horizontal toolbar atop the grid featuring Search input, Collection tabs (`All`, `Signature Collection`, `Little Delights`), Category pills (`Cakes`, `Cupcakes`, `Donuts`, `Croissants`, `Brownies`, `Cheesecakes`), and **Eggless** filter toggle (`#EDF6EF` green dot + `#6B4A3A` text).
  - Mobile (`<768px`): Full-width Search input + horizontally scrollable Category pills + compact *"Filters"* button opening a clean bottom sheet for Collection/Eggless selection.
- **Active Filter Chips & Count:** Displays matching result count and dismissible active filter chips (`Category: Cakes ×`, `Eggless ×`) with *"Clear all"* link.
- **Product Grid & States:**
  - Responsive `1` / `2` / `3`–`4` column grid of Product Cards (`Section 8.2`).
  - **Loading State:** Warm `#FFD6DC`/40 shimmer skeletons matching exact card dimensions (`aspect-[4/5]` + text lines) to prevent CLS.
  - **Empty State:** Centered warm illustration/icon, clear copy (*"No treats matched your search."*), and *"View All Products"* Cocoa Brown button.

### P3: Product Detail Page (`/products/:productId`)

- **Two-Column Asymmetric Split (`>=1024px`):**
  - **Left Column (`55%` width, sticky on scroll):** Large `rounded-2xl` real-life Cloudinary product image (`aspect-[4/5]` or `1:1`) on `#FFFFFF` card pad.
  - **Right Column (`45%` width):**
    1. Breadcrumb (`Home / Signature Collection / Cakes`) in `#8A6A5A`.
    2. Product Title (`Fraunces` `h1-page` `#6B4A3A`) + inline Eggless badge if applicable.
    3. Authoritative Dynamic Price (`24px` bold `Plus Jakarta Sans`, `tabular-nums`, updates live when weight/box/eggless changes) + Stock status indicator.
    4. Concise product description (`15px`–`16px` `#6B4A3A`, readable `max-w-[54ch]`).
    5. Subtle hairline divider (`rgba(107, 74, 58, 0.14)`).
    6. **Conditional Configuration Stack (strictly per `PRD.md` Section 6.2):**
       - *Cakes:* Weight selector pills (`500 g`, `1 kg`, `2 kg`) -> Eggless toggle (`OQ-03`) -> Optional Personalised Cake Message input with character counter -> Quantity Stepper + Add to Cart button.
       - *Cupcakes & Donuts:* Box size selector pills (`Box of 4`, `Box of 6`, `Box of 12`) -> Eggless toggle (`OQ-03`) -> Quantity Stepper + Add to Cart button.
       - *Croissants, Brownies & Cheesecakes:* Eggless toggle (per `OQ-03`) + unit/weight if applicable (`OQ-26`) -> Quantity Stepper + Add to Cart button.
- **Mobile Sticky Action Bar (`<768px`):** Optional compact sticky bottom bar showing selected price + **Add to Cart** button (`min-h-[48px]`) if scrolled past the configuration controls, padded cleanly for iOS safe-area insets.

### P4: Shopping Cart (`/cart` and Slide-Over Drawer)

- **Slide-Over Cart Drawer (on Add to Cart) + Dedicated `/cart` Route:**
  - Drawer (`max-w-[440px]`, `#FFF1E4` background with `#FFFFFF` line-item cards) gives instant tactile feedback without losing browse context; `/cart` renders a clean 2-column desktop view (Items List `65%` + Order Summary `35%`).
- **Line-Item Card Anatomy:**
  - Compact `72px × 84px` `rounded-xl` real-life thumbnail.
  - Product name (`Fraunces` `17px` `#6B4A3A`), configuration tags (`1 kg`, `Eggless`, or `Box of 6`), and **italicised quoted cake message** rendered inside a subtle Soft Blush (`#FFD6DC`/45) pill if entered (clearly verifying personalisation before checkout!).
  - Compact `36px`–`44px` quantity stepper, line total (`tabular-nums`), and subtle text/trash remove trigger.
- **Empty Cart State:** Warm, uncluttered Vanilla Cream card with delicate bakery line icon, *"Your treat box is currently empty"*, and **Explore Signature Collection** CTA.

### P5: Guest Checkout & Demo Payment (`/checkout`)

- **Distraction-Free Header:** Minimal top bar with `little whisk.` wordmark and discreet *"<- Back to Cart"* link so guests complete checkout without navigation leaks.
- **Two-Column Desktop Layout (`60%` Left Form / `40%` Sticky Summary):**
  1. **Step 1 — Guest Contact & Delivery Address (`#FFFFFF` card, `p-6 lg:p-8`, `rounded-2xl`):**
     - Clear subheading (`1. Delivery Details`), clean 2-column field rows on desktop (Full Name + Phone, Email if mandatory per `OQ-15`, Street Address, Landmark, City + Postal/PIN Code).
  2. **Step 2 — Preferred Delivery Date & Time (`#FFFFFF` card, `p-6 lg:p-8`):**
     - Clear subheading (`2. Preferred Delivery Schedule`), accessible date picker + time slot pills / time control (`OQ-14`).
  3. **Step 3 — Demo Payment Simulation (`#FFFFFF` card with Soft Blush `#FFD6DC` Demo Banner):**
     - Unmistakable visual banner stating no real payment is processed.
     - Clean demo payment controls (`OQ-17`) and full-width Primary Cocoa CTA (**Place Demo Order**).
  4. **Right Column — Order Summary Panel (`#FFFFFF` card, sticky top):**
     - Compact scrollable review of every item (showing weight/box, eggless badge, and cake message), subtotal/total (`tabular-nums`), and stock/price conflict alert slot.

### P6: Order Confirmation (`/order-confirmation/:orderNumber`)

- **Centered Editorial Receipt Layout (`max-w-[760px]`, `#FFFFFF` card over `#FFF1E4` canvas):**
  - Top celebratory blush accent band (`#FFD6DC`) with Soft Cocoa check icon, `Fraunces` heading (*"Thank you! Your treats are confirmed."*), and warm sign-off tagline (*"Happiness in every bite."*).
  - Prominent copyable **Order Reference Number** pill (`#FFF1E4` + `#6B4A3A` monospace/tabular text) alongside timestamp, Order Status badge (`CONFIRMED`), and `DEMO PAID` badge + mock transaction ID.
  - Structured two-column summary box: **Delivery Address** (left) + **Preferred Date & Time** (right).
  - Itemised order table cleanly listing Product, Configuration (`500 g` / `Box of 6` / `Eggless`), **Personalised Cake Message**, Qty, Unit Price, and Line Total.
  - Bottom CTA: **Continue Shopping** (Primary Cocoa Brown pill button returning to `/`).

### P7–P10: Password-Protected Admin Portal (`/admin/**`)

Admin screens preserve brand cohesion (`#FFF1E4` soft backdrop, `#6B4A3A` typography, `#FFFFFF` structured panels) while prioritizing **dense readability, crisp borders, and zero wasted decorative space**:

- **P7 — Admin Login (`/admin/login`):**
  - Centered `#FFFFFF` card (`max-w-[420px]`) over `#FFF1E4` canvas.
  - `little whisk.` wordmark + *"Bakery Admin Portal"* subtitle, Username and Password (with show/hide eye icon) inputs, generic error banner on failed auth, and full-width Cocoa Brown **Sign In** button.
- **P8 — Admin Shell (`/admin`):**
  - Clean `240px` left navigation rail (`Products & Pricing & Inventory`, `Orders`) + top utility bar with **Log Out** action. Optional operational summary counter cards strictly gated by `OQ-25` (no charts).
- **P9 — Admin Product, Price & Inventory Management (`/admin/products`):**
  - Top action bar: Search input, Collection/Category/Stock status filters, and **+ Add New Product** Primary Cocoa button.
  - Structured table (`#FFFFFF`): Cloudinary thumbnail (`48×48px rounded-lg`), Product Name, Collection & Category badges, Price / Variant summary (`tabular-nums`), Stock indicator (highlighting `0` Out of Stock in `#9E3B3B` berry pill), Active switch/badge, and **Edit** / **Quick Stock & Price** triggers.
  - **Create / Edit Product Drawer or Page:** Clean form sections for (1) Product Details & Taxonomy (enforcing Collection-Category pairing), (2) **Cloudinary Image Upload Dropzone** with instant image preview, replace button, and upload progress state, and (3) **Variant Price & Stock Matrix** (rows/inputs for `500 g`, `1 kg`, `2 kg` or `4`, `6`, `12` and eggless settings per `OQ-02`, `OQ-03`, `OQ-10`).
- **P10 — Admin Order Management (`/admin/orders`):**
  - Filter toolbar: Search by Order Ref / Customer Name / Phone, filter by Order Status (`CONFIRMED`, `PREPARING`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED`), and filter by Preferred Delivery Date.
  - Clean data table sorted newest-first (`tabular-nums` for dates, totals, and references) with color-coded yet muted status pills.
  - **Order Detail Slide-Over / View:** Prominent **Fulfillment Status Selector** at top, Delivery Address & Scheduled Date/Time panel, Demo Payment record, and a high-clarity **Kitchen / Bakery Prep Line-Item List** emphasizing **Weight / Box Size**, **Eggless Status** (bold green badge so bakers never miss dietary requirements), and highlighted **Personalised Cake Messages** in quoted callout boxes.

---

## 10. Asset Dependencies & Open Design Alignment

1. **Supplied Hero Video (`P1`):** Implementation requires the supplied `.mp4`/`.webm` video (cupcake frosting, falling sprinkles, chocolate syrup over donuts and chocolate cake) plus a compressed still fallback poster image. Text overlay placement (`bottom-left`) should be visually verified against the actual video focal framing once supplied.
2. **Licensed Product Photography (`P1`, `P2`, `P3`, `P9`):** All initial seed catalog photography and admin uploads stored in **Cloudinary** must be genuine, properly licensed real-life bakery photographs.
3. **Alignment with `PRD.md` Open Questions (`OQ-01`–`OQ-26`):** Exact currency symbol formatting (`OQ-01`), eggless card badge behavior (`OQ-03`), cake message max character count (`OQ-07`), delivery time slots vs picker (`OQ-14`), cart drawer vs `/cart` emphasis, demo payment UI controls (`OQ-17`), and admin overview counter cards (`OQ-25`) will lock final micro-copy and token bindings once resolved by stakeholders.
