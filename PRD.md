# Product Requirements Document (PRD): The Little Whisk

**Document Status:** Draft v1.0 (Pending Resolution of Open Questions)  
**Product Name:** The Little Whisk  
**Release Scope:** Version 1.0 (MVP Storefront & Admin Dashboard)  
**Last Updated:** 2026-12-22  

---

## 1. Executive Summary & Context

**The Little Whisk** is a single-brand bakery e-commerce web application designed to allow customers to browse ready-made baked goods, configure item-specific options (such as cake weights, cupcake/donut box sizes, eggless preferences, and short personalised cake messages), place orders through a frictionless guest checkout using demo payments, and allow bakery administrators to manage products, inventory, pricing, and orders from a password-protected admin dashboard.

Version 1.0 focuses strictly on ready-made catalog commerce and core operational management. Customer authentication, bespoke/customised cake requests, and live payment gateway integrations are explicitly excluded from Version 1.0.

### 1.1 Competitive & UX References

Design and usability patterns for The Little Whisk are informed by established bakery e-commerce experiences—specifically [Theobroma](https://theobroma.in/), [Bakingo](https://www.bakingo.com/), and [Chef Bakers](https://chefbakers.com/):

| Reference Pattern Adopted in V1 | Reference Inspiration | Strict V1 Boundary (Not Adopted in V1) |
| :--- | :--- | :--- |
| Collection-led catalog merchandising separating celebration items from everyday treats | Theobroma | Store locator / multi-city branch selection, add-on upsells (candles, knives), WhatsApp ordering |
| Clean inline selectors on Product Detail Pages for weight (`500 g`, `1 kg`, `2 kg`), box counts (`4`, `6`, `12`), dietary/eggless indicator, and short cake message input | Bakingo, Chef Bakers | Designer/photo custom cakes, midnight-delivery surcharges, 60-minute express promises, pincode availability popups (unless confirmed via `OQ-13`) |
| Structured delivery date and preferred time selection during checkout | Bakingo, Chef Bakers | Promo/coupon code fields, loyalty wallets, customer account history |

### 1.2 Technology Stack & System Architecture

| Layer | Technology | Role in Version 1.0 |
| :--- | :--- | :--- |
| **Frontend (Storefront & Admin UI)** | React.js, Vite, Tailwind CSS | Single-page responsive web application serving both public storefront routes and protected `/admin` routes. |
| **Backend Application** | Java Spring Boot, Hibernate, Spring Data JPA | Business logic, server-side pricing/stock validation, order creation, and REST API endpoints. |
| **Database** | MySQL | Relational persistence for catalog, variants/pricing, inventory, orders, order snapshots, and admin credentials. |
| **Authentication & Authorization** | Spring Security | Protects all admin API endpoints (`/api/admin/**`); public storefront and guest checkout endpoints remain unauthenticated. |
| **Media Storage** | Cloudinary | Cloud storage and optimized image delivery (`URL` + `public_id` persisted in MySQL) for product imagery. |
| **API Layer** | REST APIs (JSON over HTTP/HTTPS) | Stateless/session-backed contract connecting the React client and Spring Boot backend. |

```mermaid
flowchart LR
    Guest["Guest Customer Browser (React + Vite + Tailwind)"] -->|"Public Catalog & Guest Checkout REST APIs"| API["Spring Boot REST APIs"]
    Admin["Admin User Browser (React + Vite + Tailwind)"] -->|"Protected Admin REST APIs (Spring Security)"| API
    API -->|"Hibernate / Spring Data JPA"| DB["MySQL Database"]
    API <-->|"Product Image Upload & Asset Management"| Cloud["Cloudinary"]
    Guest -->|"Direct Optimized Image Delivery"| Cloud
```

---

## 2. Product Objectives & Success Metrics

### 2.1 Product Objectives

1. **Frictionless Ready-Made Bakery Ordering:** Enable shoppers to discover products across *Signature Collection* and *Little Delights*, configure exact product preferences (weight, box size, eggless choice, short personalised message), and complete a guest order in minimal steps without mandatory account registration.
2. **Accurate Catalog & Variant Configuration:** Eliminate ambiguity at ordering time by enforcing category-appropriate selectors (`500 g` / `1 kg` / `2 kg` for cakes; boxes of `4` / `6` / `12` for cupcakes and donuts; eggless preferences).
3. **Operational Control for Store Staff:** Give bakery administrators a secure, single-pane dashboard to create and update products with Cloudinary imagery, maintain real-time inventory counts and prices, and process incoming customer orders through fulfillment.
4. **Safe End-to-End Validation via Demo Payments:** Support a verifiable end-to-end checkout and order confirmation workflow using simulated/demo payments prior to investing in real payment gateway onboarding in a future release.

### 2.2 Success Metrics (KPIs)

> **Note:** Numeric launch targets depend on store capacity and baseline traffic and are marked `[TBD]` until stakeholder sign-off (see Section 9).

| Objective Area | Metric | Measurement Signal | V1 Target |
| :--- | :--- | :--- | :--- |
| **Discovery & Conversion** | Browse-to-Cart Rate | % of sessions viewing a product detail page that add at least one item to cart | `[TBD]` |
| **Checkout Completion** | Guest Checkout Completion Rate | % of initiated guest checkouts that reach Order Confirmation via successful demo payment | `[TBD]` |
| **Catalog Accuracy** | Out-of-Stock Rejection Rate | % of checkout attempts blocked due to stale stock or overselling conflicts (target: near zero via atomic stock checks) | `< 1%` `[TBD]` |
| **Operational Efficiency** | Admin Catalog & Order Processing | Time taken by admin to publish a new product or transition an order status in dashboard | `[TBD]` |
| **System Reliability** | API Availability & Error Rate | 5xx server error rate on catalog and checkout REST endpoints | `[TBD]` |

---

## 3. Product Scope (Version 1.0)

### 3.1 In Scope (Version 1.0)

1. **Product Catalog & Merchandising Taxonomy:**
   - Single-brand storefront for **The Little Whisk**.
   - Six ready-made product categories organized into two mandatory collections:
     - **Signature Collection:** Cakes, Cupcakes
     - **Little Delights:** Donuts, Croissants, Brownies, Cheesecakes
2. **Product Discovery:**
   - Browsing by collection and category.
   - Keyword search across product catalog.
   - Filtering by collection, category, and eggless availability (plus additional filter/sort options pending `OQ-06`).
3. **Product Configuration:**
   - Quantity selection across all purchasable items.
   - Cake weight selection (`500 g`, `1 kg`, `2 kg`).
   - Eggless option selection / indication (applicability and pricing rules subject to `OQ-03`).
   - Short personalised cake message input (character limits and category scope subject to `OQ-07`–`OQ-09`).
   - Box size selection of `4`, `6`, or `12` pieces for Cupcakes and Donuts (single-flavour vs assorted and individual unit rules subject to `OQ-04`, `OQ-05`).
4. **Shopping Cart & Guest Checkout:**
   - Persistent shopping cart (within guest session/browser) supporting add, update quantity, and remove item.
   - Guest checkout form capturing customer contact details (`OQ-15`), delivery address, and preferred delivery date and time.
   - Simulated/demo payment step with no real monetary transaction.
   - Order confirmation screen displaying order reference ID, full itemised breakdown, delivery details, and demo payment summary.
5. **Password-Protected Admin Dashboard:**
   - Admin login and logout protected via Spring Security.
   - **Product Management:** Create, view, edit, activate/deactivate/archive products, assign collection/category, manage variant configurations, and upload/replace product images stored in Cloudinary.
   - **Inventory Management:** View and update available stock levels and out-of-stock status; atomic stock deduction upon confirmed order placement.
   - **Price Management:** Configure and update product/variant prices without altering historical order snapshots.
   - **Order Management:** View incoming guest orders, inspect full delivery/item/cake-message details, filter/search orders, and update fulfillment statuses.

### 3.2 Explicitly Out of Scope (Version 1.0 Non-Goals)

To prevent scope creep and protect Version 1.0 delivery timelines, the following are **strictly excluded**:

- **Customer Authentication & Accounts:** No customer sign-up, login, password reset, saved delivery addresses, or authenticated customer order history portal.
- **Customised Cake Requests:** No bespoke cake builder, custom tier/shape/flavour requests, reference image uploads from customers, or quote/inquiry forms.
- **Real Payment Gateway Integration:** No Razorpay, Stripe, PayU, live UPI/card processing, payment webhooks, or automated financial refunds.
- **Unrequested E-Commerce Features:** No discount/coupon codes, gift cards, loyalty points, product reviews/ratings, wishlists, add-on upsell items (candles, knives, greeting cards), multi-branch/store-pickup routing, live map tracking, automated WhatsApp/SMS/email marketing, or BI analytics charts (see `OQ-18` regarding transactional confirmation emails only).

---

## 4. Target Personas & User Journeys

### 4.1 Personas

| Persona | Description | Primary Goals in V1 |
| :--- | :--- | :--- |
| **Guest Shopper** | An online customer purchasing ready-made cakes for an upcoming celebration or pastries/treats for personal enjoyment or gifting. | Quickly find fresh items, select exact weight/box/eggless options and cake message, choose delivery date/time, and check out without creating an account. |
| **Bakery Admin** | The store owner or operations manager responsible for The Little Whisk's online menu and daily order fulfillment. | Securely log in, keep product photos, prices, and stock accurate, and view/update customer orders with exact delivery and cake inscription details. |

### 4.2 User Journeys

#### Journey 1: Storefront Discovery (Browse, Search & Filter)
1. Guest lands on the **Home Page (`/`)** and views hero branding plus featured groupings for **Signature Collection** (Cakes, Cupcakes) and **Little Delights** (Donuts, Croissants, Brownies, Cheesecakes).
2. Guest either clicks a collection/category link (e.g., *Signature Collection -> Cakes*) or enters a keyword (e.g., "Belgian Chocolate") into the search bar.
3. On the **Catalog Page**, guest narrows results using filters (e.g., *Category: Cakes*, *Eggless only*).
4. If matching products exist, the grid renders product cards with Cloudinary thumbnails, title, collection/category label, dietary/eggless indicator, price, and stock status.
5. **Alternate Flow (No Matches):** System displays an empty-state message ("No baked goods match your search/filters") with a one-click "Clear Filters" action.

#### Journey 2: Configuring & Adding a Cake to Cart
1. Guest opens a Cake's **Product Detail Page**.
2. Guest selects weight (`500 g`, `1 kg`, or `2 kg`); displayed price and stock availability update accordingly.
3. Guest selects the **Eggless** option (if applicable per `OQ-03`).
4. Guest optionally types a short personalised cake message (e.g., *"Happy Birthday Maya"*) within the enforced character limit.
5. Guest chooses desired **Quantity** (bounded by available stock) and clicks **Add to Cart**.
6. System adds the configured line item to the cart and confirms addition via cart badge update / cart drawer feedback.
7. **Alternate Flow (Out of Stock):** If the selected variant has `0` stock, the **Add to Cart** button is disabled and displays *Out of Stock*.

#### Journey 3: Configuring Cupcake/Donut Boxes & Little Delights
1. Guest opens a **Cupcake** (*Signature Collection*) or **Donut** (*Little Delights*) Product Detail Page.
2. Guest selects box size: **Box of 4**, **Box of 6**, or **Box of 12**; displayed price updates to reflect the chosen box size.
3. Guest selects the eggless preference (if applicable) and box quantity, then adds to cart.
4. For **Croissants**, **Brownies**, and **Cheesecakes** (*Little Delights*), guest opens the Product Detail Page, selects eggless preference (if applicable) and quantity (plus unit/weight if confirmed in `OQ-26`), and adds to cart.

#### Journey 4: Cart Review, Guest Checkout, Demo Payment & Confirmation
1. Guest opens the **Shopping Cart**, verifies item configurations (weights, box sizes, eggless flags, cake messages), adjusts quantities or removes unwanted items, and clicks **Proceed to Checkout**.
2. On **Guest Checkout**, guest enters contact details, complete **Delivery Address**, and chooses **Preferred Delivery Date** and **Preferred Delivery Time**.
3. Guest reviews the itemised Order Summary and proceeds to the **Demo Payment** section (clearly labeled as simulated payment).
4. Guest initiates demo payment (`Simulate Payment Success`).
5. Backend validates live product availability, recalculates totals authoritatively from MySQL prices, atomically decrements inventory, persists the order and immutable order item snapshots, and returns a unique **Order Reference Number**.
6. Frontend clears the cart and navigates to the **Order Confirmation Page**, displaying the complete order summary, delivery date/time, and demo payment reference.

#### Journey 5: Checkout Error Recovery (Stock Conflict or Demo Payment Failure)
1. **Stock/Price Drift:** If another shopper purchases the last remaining unit or an admin updates price/availability before checkout submission, the backend rejects order placement with a clear conflict message detailing the affected item(s) so the guest can review/adjust their cart.
2. **Simulated Payment Failure:** If the guest tests/triggers a failed demo payment (`OQ-17`), no order is confirmed, inventory is NOT deducted, the cart remains intact, and the guest sees an error message with an option to retry demo payment.

#### Journey 6: Admin Authentication & Catalog/Inventory/Price Management
1. Admin navigates to `/admin` (unauthenticated requests redirect to `/admin/login`).
2. Admin submits credentials; Spring Security verifies the password hash and establishes an authenticated admin session/token.
3. Admin opens **Products Management** to add a new product: enters name, description, assigns Collection (*Signature Collection* or *Little Delights*) and Category, configures weights (`500 g`, `1 kg`, `2 kg`) or box options (`4`, `6`, `12`) and eggless availability, sets prices and initial stock counts, and uploads a product image to **Cloudinary**.
4. Admin can later search/select any existing product to edit prices, adjust stock counts (e.g., restock or mark `0` / out-of-stock), swap the Cloudinary image, or deactivate a discontinued product.

#### Journey 7: Admin Order Management
1. Admin opens **Orders Management** in the dashboard to review newly placed guest orders sorted newest-first.
2. Admin filters by status or delivery date, or searches by Order Reference ID / customer name.
3. Admin opens an order detail view to verify the delivery address, preferred delivery date/time, demo payment status, and line-item instructions (weights, box sizes, eggless requirements, and personalised cake messages).
4. As the bakery bakes and dispatches the order, the admin updates the order status through the fulfillment lifecycle (e.g., `CONFIRMED` -> `PREPARING` -> `OUT_FOR_DELIVERY` -> `DELIVERED`, or `CANCELLED`).

---

## 5. Information Architecture & Page Requirements

### 5.1 Route Map

| Page ID | Page Name | Suggested Route | Access |
| :--- | :--- | :--- | :--- |
| **P1** | Storefront Home Page | `/` | Public |
| **P2** | Catalog, Search & Filter Page | `/products`, `/collections/:collectionSlug` | Public |
| **P3** | Product Detail Page (PDP) | `/products/:productId` | Public |
| **P4** | Shopping Cart (Page and/or Slide-over Drawer) | `/cart` | Public |
| **P5** | Guest Checkout & Demo Payment | `/checkout` | Public |
| **P6** | Order Confirmation | `/order-confirmation/:orderNumber` | Public |
| **P7** | Admin Login | `/admin/login` | Public (Redirects if authenticated) |
| **P8** | Admin Dashboard Workspace / Overview | `/admin` | Protected (Spring Security) |
| **P9** | Admin Product, Price & Inventory Management | `/admin/products` | Protected (Spring Security) |
| **P10** | Admin Order Management | `/admin/orders` | Protected (Spring Security) |

### 5.2 Storefront Page Requirements

#### Global Storefront Shell (Header & Footer)
- **Header:** Brand logo/wordmark (*The Little Whisk*), top-level navigation links (*Signature Collection*, *Little Delights*, *All Products*), inline search input, and **Cart icon with live item count badge**. (Explicitly **no** Login/Sign-Up customer link.)
- **Footer:** Brand tagline, quick links to collections and categories, and subtle admin portal link (optional per UX preference; see `OQ-22`).

#### P1: Storefront Home Page (`/`)
- **Purpose:** Communicate brand personality and funnel shoppers quickly into the two core collections and six product categories.
- **Required Elements:**
  - Hero banner featuring brand introduction and primary CTA to explore catalog.
  - **Signature Collection** section highlighting **Cakes** and **Cupcakes** with featured product cards and "View All Signature Collection" CTA.
  - **Little Delights** section highlighting **Donuts**, **Croissants**, **Brownies**, and **Cheesecakes** with category shortcuts and featured product cards.
- **States:** Skeleton loading state for featured items; graceful fallback if API is temporarily unreachable.

#### P2: Catalog, Search & Filter Page (`/products`, `/collections/:collectionSlug`)
- **Purpose:** Enable full browsing, keyword searching, and attribute filtering across all active products.
- **Required Elements:**
  - Collection/Category header and breadcrumb.
  - Search input (live/debounced or submit-triggered) synced with URL query params for shareable/refresh-safe state.
  - Filter panel/bar: Collection (`All`, `Signature Collection`, `Little Delights`), Category (`Cakes`, `Cupcakes`, `Donuts`, `Croissants`, `Brownies`, `Cheesecakes`), Eggless filter (`All`, `Eggless`), plus any additional confirmed filters (`OQ-06`).
  - Active filter chips + "Clear all filters" control.
  - Responsive Product Grid (cards displaying Cloudinary image, product name, collection & category label, eggless/dietary badge, display price, and out-of-stock overlay/badge when unavailable).
- **States:** Loading skeletons; empty search/filter state with reset action; error banner with retry.

#### P3: Product Detail Page (`/products/:productId`)
- **Purpose:** Present full product information and capture all required item configuration before adding to cart.
- **Required Elements:**
  - High-resolution Cloudinary product image (optimized via responsive sizing).
  - Product title, Collection badge, Category label, full description, and eggless/dietary indicator.
  - Dynamic price readout reflecting the currently selected configuration (weight / box size / eggless choice).
  - **Conditional Option Controls (per product category):**
    - **Cakes:** Weight selector pills (`500 g`, `1 kg`, `2 kg`), Eggless selector/toggle (`OQ-03`), Optional short personalised cake message text input with live character counter (`OQ-07`), Quantity selector.
    - **Cupcakes & Donuts:** Box size selector pills (`Box of 4`, `Box of 6`, `Box of 12`), Eggless selector/toggle (`OQ-03`), Quantity selector.
    - **Croissants, Brownies & Cheesecakes:** Eggless selector/toggle (`OQ-03`), Quantity selector (and weight/pack selector if confirmed via `OQ-26`).
  - Stock status indicator and **Add to Cart** CTA (disabled with clear messaging when out of stock or quantity exceeds remaining inventory).
- **States:** Loading state; 404/Product Not Found / Inactive product state linking back to catalog.

#### P4: Shopping Cart (`/cart` + optional Cart Drawer)
- **Purpose:** Allow guests to inspect, adjust, and validate their selected items before checkout.
- **Required Elements:**
  - List of cart line items showing thumbnail, product name, selected weight or box size, eggless choice, personalised cake message (if entered), unit price, quantity stepper (`-` / `+`), remove item button, and line subtotal.
  - Cart Summary displaying total item count, order subtotal, and **Proceed to Checkout** CTA.
  - **Empty State:** Friendly empty-cart view with CTA to browse *Signature Collection* / *Little Delights*.

#### P5: Guest Checkout & Demo Payment (`/checkout`)
- **Purpose:** Capture delivery details, preferred schedule, and execute simulated payment cleanly in one structured flow.
- **Required Elements:**
  - **Redirect/Guard:** Redirects or shows empty-cart prompt if navigated directly with an empty cart.
  - **Guest & Delivery Address Section:** Customer full name, phone number, email (`OQ-15`), address lines, city, postal/PIN code, landmark/instructions (`OQ-13`). Inline field-level validation errors.
  - **Preferred Delivery Date & Time Section:** Date picker (enforcing lead-time rules per `OQ-14`) and preferred time selector (slots or time window per `OQ-14`).
  - **Order Summary Panel:** Read-only itemized breakdown (including configurations & cake messages) and total payable amount.
  - **Demo Payment Section:** Prominent visual indicator ("Demo Payment Mode — No Real Payment Processed"), demo payment controls (`OQ-17`), and **Place Order / Pay (Demo)** submit button with loading/disabled double-submit protection.
  - **Conflict/Error Banner:** Surfaces server-side stock shortages, deactivated items, price changes, or simulated payment failures clearly without wiping typed address fields.

#### P6: Order Confirmation (`/order-confirmation/:orderNumber`)
- **Purpose:** Provide authoritative proof of completed demo order submission.
- **Required Elements:**
  - Success confirmation header with unique **Order Reference Number**, order timestamp, and current order status (`CONFIRMED`).
  - Demo payment badge & simulated transaction reference.
  - Delivery summary (recipient name, full delivery address, preferred delivery date and time).
  - Itemised receipt table (product name, weight/box size, eggless choice, cake message, quantity, unit price, line total, order total).
  - **Continue Shopping** CTA (post-session order access/print/email subject to `OQ-18`).

### 5.3 Admin Dashboard Page Requirements

#### P7: Admin Login (`/admin/login`)
- **Purpose:** Authenticate authorized bakery administrators via Spring Security.
- **Required Elements:** Username/email field, password field (masked with show/hide toggle), Submit button, invalid-credentials error alert (generic message without leaking whether username exists), and redirect to `/admin` on success.

#### P8: Admin Dashboard Shell (`/admin`)
- **Purpose:** Provide a protected operational workspace with clear navigation across all four management responsibilities.
- **Required Elements:**
  - Persistent sidebar/topbar navigation: **Products & Pricing & Inventory** (`/admin/products`) and **Orders** (`/admin/orders`) (or separate tabs/pages for Inventory & Price bulk updates if preferred by admin workflow), plus logged-in admin identifier and **Logout** button.
  - Optional operational summary counters (e.g., Pending Orders, Out-of-Stock items) pending `OQ-25` — strictly excluding BI analytics/charts.

#### P9: Admin Product, Price & Inventory Management (`/admin/products`)
- **Purpose:** Central interface for managing catalog items, Cloudinary images, pricing, and stock levels.
- **Required Elements:**
  - Search and filter controls (by Collection, Category, Active/Inactive status, Stock status).
  - Product List Table showing thumbnail, name, collection, category, price range/unit price, stock summary, active toggle, and Edit / Manage Variants actions.
  - **Create / Edit Product Form (Modal or Dedicated Sub-route):**
    - Core fields: Product Name, Description, Collection (`Signature Collection` / `Little Delights`), Category (`Cakes`, `Cupcakes`, `Donuts`, `Croissants`, `Brownies`, `Cheesecakes`), Active visibility toggle.
    - Image Manager: Upload image file to Cloudinary, preview thumbnail, replace existing image.
    - Configuration, Price & Inventory Matrix: Manage pricing and stock quantities per applicable variant (Weights `500 g`, `1 kg`, `2 kg` for Cakes; Box sizes `4`, `6`, `12` for Cupcakes/Donuts; Eggless option availability/pricing/stock per `OQ-03` & `OQ-10`).
  - Quick Inventory / Price update capability so staff can rapidly adjust stock counts (e.g., daily bake quantities) and prices without re-uploading images.

#### P10: Admin Order Management (`/admin/orders`)
- **Purpose:** Enable bakery staff to view, verify, and fulfill guest orders.
- **Required Elements:**
  - Order queue table sorted by newest first, displaying Order Reference, Timestamp, Customer Name, Preferred Delivery Date & Time, Total Amount, Demo Payment Status, and Order Status badge.
  - Filter by Order Status and Preferred Delivery Date; search by Order Reference or customer name/phone.
  - **Order Detail Drawer/View:** Complete customer & delivery address, preferred delivery date/time, demo payment reference, full line-item list prominently highlighting **Weight / Box Size**, **Eggless flag**, and **Personalised Cake Message**, and Status Update dropdown/action control.

---

## 6. Functional Requirements

### 6.1 Storefront Browsing, Search & Filtering

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-101** | The storefront shall organize all products under two collections: **Signature Collection** (Cakes, Cupcakes) and **Little Delights** (Donuts, Croissants, Brownies, Cheesecakes). | P0 |
| **FR-102** | Inactive/archived products (`isActive = false`) shall never be returned on public browsing, search, or filter endpoints. | P0 |
| **FR-103** | Users shall be able to browse all products, browse by Collection, and browse by any of the 6 Categories. | P0 |
| **FR-104** | Users shall be able to search products by keyword (matching product name and optionally description) via REST API query parameters. | P0 |
| **FR-105** | Users shall be able to filter products by Collection, Category, and Eggless availability (`OQ-03`, `OQ-06`), with filters combinable alongside keyword search. | P0 |
| **FR-106** | Each product card shall display its Cloudinary thumbnail, product name, collection/category context, dietary/eggless indicator, price, and an out-of-stock indicator when no purchasable stock remains. | P0 |

### 6.2 Product Configuration & Category Rules

| Category | Collection | Weight (`500 g`, `1 kg`, `2 kg`) | Box Size (`4`, `6`, `12`) | Eggless Option | Short Personalised Cake Message | Quantity Selection |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Cakes** | Signature Collection | Required selection | Not applicable | Supported (`OQ-03`) | Optional input (`OQ-07`) | Supported |
| **Cupcakes** | Signature Collection | Not applicable | Required selection (`OQ-04`, `OQ-05`) | Supported (`OQ-03`) | Not specified (`OQ-08`) | Supported (box count) |
| **Donuts** | Little Delights | Not applicable | Required selection (`OQ-04`, `OQ-05`) | Supported (`OQ-03`) | Not applicable | Supported (box count) |
| **Croissants** | Little Delights | Not applicable | Not applicable | Pending `OQ-03` | Not applicable | Supported |
| **Brownies** | Little Delights | Not applicable (`OQ-26`) | Not applicable (`OQ-26`) | Pending `OQ-03` | Not applicable | Supported |
| **Cheesecakes** | Little Delights | Pending `OQ-26` | Not applicable | Pending `OQ-03` | Pending `OQ-08` | Supported |

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-201** | For **Cakes**, the user must select a weight from the product's available weights (`500 g`, `1 kg`, `2 kg`) before adding to cart, and displayed price/stock shall update dynamically per weight (`OQ-02`). | P0 |
| **FR-202** | For **Cupcakes** and **Donuts**, the user must select a box size of **4**, **6**, or **12** pieces (`OQ-04`, `OQ-05`), and displayed price/stock shall update dynamically per box size. | P0 |
| **FR-203** | Products supporting **eggless options** shall allow clear selection/indication of Eggless vs Regular (or display inherent Eggless status per `OQ-03`), updating pricing/stock if applicable. | P0 |
| **FR-204** | For **Cakes**, users shall be able to enter an optional short personalised cake message with client- and server-side character length validation (`OQ-07`). | P0 |
| **FR-205** | Quantity selection shall default to `1`, enforce minimum `1`, and prevent selecting a quantity greater than available stock for the chosen variant (`OQ-10`). | P0 |

### 6.3 Shopping Cart

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-301** | Guests shall be able to add configured items to a persistent shopping cart without logging in (`OQ-16`). | P0 |
| **FR-302** | Adding an identical configuration (same product, variant/weight/box, eggless option, and normalised cake message) shall increment quantity rather than duplicating the row; a different cake message on the same cake shall create a separate line item (`OQ-09`). | P0 |
| **FR-303** | Guests shall be able to increment/decrement line-item quantities (bounded by stock) and remove individual line items from the cart. | P0 |
| **FR-304** | Cart totals displayed in the UI are preview estimates; authoritative unit prices and order totals shall always be computed by the Spring Boot backend at checkout. | P0 |

### 6.4 Guest Checkout, Delivery Scheduling & Demo Payments

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-401** | Checkout shall operate purely in **Guest Mode** without requiring user registration, login, or password creation. | P0 |
| **FR-402** | Checkout shall require guest contact info (`OQ-15`), full delivery address (street address, city, postal/PIN code; `OQ-13`), preferred delivery date, and preferred delivery time (`OQ-14`). | P0 |
| **FR-403** | Before order confirmation, the backend shall validate that every cart item is active, in stock for the requested quantity, and matches current server-side pricing (surfacing clear discrepancy notices if price or stock changed). | P0 |
| **FR-404** | The checkout shall include a clearly badged **Demo Payment** step that performs no real payment gateway calls and allows simulating payment completion (`OQ-17`). | P0 |
| **FR-405** | Upon successful demo payment simulation, the backend shall execute a single database transaction that creates the order, records immutable price/configuration snapshots on each order item, records the demo payment reference/status, and atomically decrements inventory. | P0 |
| **FR-406** | If inventory is insufficient at the instant of order submission (concurrent purchase), the transaction shall roll back cleanly, decrement zero stock, and return HTTP `409 Conflict` with item-level details. | P0 |
| **FR-407** | If demo payment fails (`OQ-17`), inventory shall not be decremented, the guest's cart shall remain intact, and the guest may retry. | P0 |

### 6.5 Order Confirmation

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-501** | Following successful order placement, the frontend shall clear the cart and display the **Order Confirmation** page with a unique human-readable Order Reference Number. | P0 |
| **FR-502** | The confirmation view shall display order timestamp, status, demo payment status/reference, recipient & delivery address, preferred delivery date and time, and complete itemised breakdown (including weight/box size, eggless choice, cake message, quantity, unit price, and total). | P0 |

### 6.6 Admin Authentication & Security (Spring Security)

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-601** | All `/api/admin/**` REST endpoints (except login) shall require authentication enforced by **Spring Security**; unauthenticated calls shall return HTTP `401 Unauthorized`. | P0 |
| **FR-602** | Admin passwords shall be stored using strong one-way adaptive hashing (e.g., BCrypt) in MySQL—never plaintext. | P0 |
| **FR-603** | Admins shall be able to log in via `/admin/login` and log out (invalidating session/token per `OQ-19`). | P0 |
| **FR-604** | Public customer routes (`/api/products/**`, `/api/orders/**`) shall allow unauthenticated guest access while remaining strictly isolated from admin privileges. | P0 |

### 6.7 Admin Product, Cloudinary Media, Price & Inventory Management

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-701** | Admins shall be able to create, view, edit, and deactivate/archive products assigned to a Collection and Category (`OQ-12`). | P0 |
| **FR-702** | Admins shall be able to upload, preview, and replace product images stored in **Cloudinary**, with the backend persisting Cloudinary URLs and public IDs (`OQ-21`). | P0 |
| **FR-703** | Replacing or deleting a product image shall safely clean up or update the Cloudinary reference without leaving broken storefront thumbnails. | P0 |
| **FR-704** | Admins shall be able to create and update prices (base and/or variant-level for cake weights `500 g`/`1 kg`/`2 kg`, boxes `4`/`6`/`12`, and eggless options per `OQ-02`, `OQ-03`) with non-negative/positive numeric validation. | P0 |
| **FR-705** | Price updates shall apply prospectively to new carts/orders and shall **never** mutate unit prices or totals on previously placed orders. | P0 |
| **FR-706** | Admins shall be able to view current stock quantities and update inventory levels (`>= 0`); products/variants at `0` stock shall automatically reflect as Out of Stock on the storefront. | P0 |

### 6.8 Admin Order Management

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-801** | Admins shall be able to view a paginated list of orders sorted newest-first, searchable by Order Reference or customer name/phone, and filterable by order status and preferred delivery date. | P0 |
| **FR-802** | Admins shall be able to inspect complete order details including delivery address, preferred delivery date/time, demo payment record, and every item's weight/box size, eggless choice, and personalised cake message. | P0 |
| **FR-803** | Admins shall be able to update an order's fulfillment status through defined lifecycle states (e.g., `CONFIRMED`, `PREPARING`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED` — exact rules per `OQ-23`, `OQ-11`). | P0 |

### 6.9 Logical REST API Surface & Security Controls

| Endpoint Domain | Access Level | Core Responsibilities |
| :--- | :--- | :--- |
| `GET /api/products`, `GET /api/products/{id}` | Public (Guest) | List/search/filter active catalog items; fetch full product + variant pricing/stock detail. |
| `POST /api/orders` | Public (Guest) | Validate live cart items/prices/stock, execute demo payment, atomically deduct inventory, create confirmed order, return order confirmation payload. |
| `POST /api/admin/auth/login`, `POST /api/admin/auth/logout`, `GET /api/admin/auth/me` | Public (Login) / Admin | Authenticate admin via Spring Security, check session, and log out. |
| `GET/POST/PUT/PATCH /api/admin/products/**` | Admin (Spring Security) | Create/update/deactivate products, configure weights/box variants, upload/manage Cloudinary media, update pricing and inventory. |
| `GET/PATCH /api/admin/orders/**` | Admin (Spring Security) | List/filter/search orders, inspect full details, and update fulfillment status. |

- **Security & Integrity Controls:**
  - Server-side input sanitization and output encoding (especially on `cakeMessage`, `customerName`, and `deliveryAddress`) to prevent Stored XSS inside the Admin Dashboard.
  - CORS policy restricted to configured Vite/React frontend origin(s).
  - Bean Validation (`@Valid`) across all REST request DTOs with consistent structured error responses (`400`, `401`, `404`, `409`).

---

## 7. Data Requirements (MySQL, Hibernate / Spring Data JPA & Cloudinary)

### 7.1 Conceptual Data Model

```mermaid
erDiagram
    ADMIN_USER {
        bigint id PK
        varchar username UK
        varchar password_hash
        boolean is_active
        timestamp created_at
    }
    PRODUCT {
        bigint id PK
        varchar name
        varchar slug UK
        text description
        varchar collection_type
        varchar category
        varchar cloudinary_url
        varchar cloudinary_public_id
        boolean supports_eggless_choice
        boolean is_always_eggless
        boolean supports_cake_message
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }
    PRODUCT_VARIANT {
        bigint id PK
        bigint product_id FK
        varchar weight_label
        int box_size
        boolean is_eggless
        decimal price
        int stock_quantity
        boolean is_active
    }
    CUSTOMER_ORDER {
        bigint id PK
        varchar order_number UK
        varchar customer_name
        varchar customer_phone
        varchar customer_email
        varchar address_line1
        varchar address_line2
        varchar landmark
        varchar city
        varchar postal_code
        date preferred_delivery_date
        varchar preferred_delivery_time
        varchar order_status
        varchar demo_payment_status
        varchar demo_payment_ref
        decimal subtotal_amount
        decimal total_amount
        timestamp created_at
        timestamp updated_at
    }
    ORDER_ITEM {
        bigint id PK
        bigint order_id FK
        bigint product_id FK
        bigint variant_id FK
        varchar product_name_snapshot
        varchar category_snapshot
        varchar weight_label_snapshot
        int box_size_snapshot
        boolean is_eggless_snapshot
        varchar cake_message
        int quantity
        decimal unit_price_snapshot
        decimal line_total
    }

    PRODUCT ||--o{ PRODUCT_VARIANT : "has configurations"
    CUSTOMER_ORDER ||--|{ ORDER_ITEM : "contains"
    PRODUCT ||--o{ ORDER_ITEM : "referenced by"
    PRODUCT_VARIANT ||--o{ ORDER_ITEM : "referenced by"
```

> **Modeling Note:** Using `PRODUCT_VARIANT` unifies pricing and stock across cake weights (`500 g`, `1 kg`, `2 kg`), cupcake/donut box sizes (`4`, `6`, `12`), single-unit Little Delights items (where weight/box size are null), and eggless variations. Exact cardinality depends on resolving `OQ-03` (eggless surcharge/separate stock) and `OQ-10` (piece-level vs variant-level stock).

### 7.2 Entity & Attribute Specifications

1. **Product (`PRODUCT`)**
   - `id`: Primary key.
   - `name`, `slug` (unique URL-friendly identifier), `description`.
   - `collection_type`: Constrained enum (`SIGNATURE_COLLECTION`, `LITTLE_DELIGHTS`) enforced to match `category`:
     - `CAKES`, `CUPCAKES` -> `SIGNATURE_COLLECTION`
     - `DONUTS`, `CROISSANTS`, `BROWNIES`, `CHEESECAKES` -> `LITTLE_DELIGHTS`
   - `category`: Constrained enum (`CAKES`, `CUPCAKES`, `DONUTS`, `CROISSANTS`, `BROWNIES`, `CHEESECAKES`).
   - `cloudinary_url`, `cloudinary_public_id`: Stored reference to product asset in Cloudinary (`OQ-21`).
   - `supports_cake_message`: Boolean (true for `CAKES`; confirm `OQ-08`).
   - `is_active`: Boolean soft-visibility flag so deactivated items disappear from the storefront without breaking `ORDER_ITEM` foreign keys.

2. **Product Variant (`PRODUCT_VARIANT`)**
   - `product_id`: Foreign key to `PRODUCT`.
   - `weight_label`: Nullable enum (`500_G`, `1_KG`, `2_KG`) — required for `CAKES`.
   - `box_size`: Nullable integer (`4`, `6`, `12`) — required for `CUPCAKES` and `DONUTS` (`OQ-04`).
   - `is_eggless`: Boolean (`OQ-03`).
   - `price`: `DECIMAL(10, 2)`, non-negative (`> 0`).
   - `stock_quantity`: Integer `>= 0` (`OQ-10`).
   - `is_active`: Boolean allowing an admin to disable a specific variant (e.g., temporarily disable `2 kg` without hiding the whole cake).
   - **Uniqueness Constraint:** Composite unique constraint on `(product_id, weight_label, box_size, is_eggless)` (handling nullable columns safely in MySQL via sentinel defaults or normalized fields).

3. **Order (`CUSTOMER_ORDER`)**
   - `order_number`: Unique human-readable identifier (e.g., `TLW-20261222-0001`).
   - Guest & Delivery fields: `customer_name`, `customer_phone`, `customer_email` (nullability per `OQ-15`), `address_line1`, `address_line2`, `landmark`, `city`, `postal_code`.
   - Scheduling fields: `preferred_delivery_date` (`DATE`), `preferred_delivery_time` (`VARCHAR` slot or time string per `OQ-14`).
   - Status & Demo Payment: `order_status` (`CONFIRMED`, `PREPARING`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED` — per `OQ-23`), `demo_payment_status` (`PAID_DEMO`, `FAILED_DEMO`), `demo_payment_ref`.
   - Monetary totals: `subtotal_amount`, `total_amount` (`DECIMAL(10, 2)` — shipping/tax fields added only if confirmed in `OQ-01` / `OQ-13`).

4. **Order Item (`ORDER_ITEM`)**
   - References `order_id`, `product_id`, `variant_id`.
   - **Immutable Snapshot Fields:** `product_name_snapshot`, `category_snapshot`, `weight_label_snapshot`, `box_size_snapshot`, `is_eggless_snapshot`, `unit_price_snapshot`, `line_total`. Ensuring historical orders remain 100% accurate even if admins edit or rename products later.
   - `cake_message`: Nullable `VARCHAR` bounded by `OQ-07` length limit.
   - `quantity`: Integer `>= 1`.

5. **Admin User (`ADMIN_USER`)**
   - `username` (unique), `password_hash` (BCrypt), `is_active`, `created_at` (multi-admin vs single admin per `OQ-19`).

### 7.3 Cloudinary Media Requirements

- Product images are stored externally in **Cloudinary**; MySQL never stores binary image BLOBs.
- Both the delivery URL (`secure_url`) and Cloudinary `public_id` must be stored so the backend can delete or overwrite assets in Cloudinary when an admin replaces an image (`OQ-21`).
- Frontend renders images using responsive Cloudinary transformations (auto-format, auto-quality) for fast mobile/desktop loading.

### 7.4 Data Integrity, Concurrency & Privacy Rules

- **Concurrency Control:** Order placement must use atomic database locking (e.g., JPA pessimistic write lock or conditional atomic SQL update `WHERE stock_quantity >= :qty`) so two simultaneous guests cannot purchase the last cake or box.
- **Guest PII Protection:** Because guest names, phone numbers, and street addresses are stored in `CUSTOMER_ORDER`, public REST endpoints must never expose list/lookup access to other users' orders (`OQ-18`). Only the protected Admin API (`Spring Security`) and the immediate checkout response may return full order details.

---

## 8. Acceptance Criteria

### 8.1 Catalog, Browsing, Search & Filtering
- **AC-01 (Collection Grouping):** Given active products across all 6 categories, when a user views *Signature Collection*, only **Cakes** and **Cupcakes** appear; when a user views *Little Delights*, only **Donuts**, **Croissants**, **Brownies**, and **Cheesecakes** appear.
- **AC-02 (Search & Filter):** Given a catalog of active and inactive products, when a user searches by keyword and applies a category or eggless filter, only active matching products are returned; inactive products never appear.
- **AC-03 (Empty Results):** Given a search term or filter combination with zero matches, the UI renders a clear empty state and a working filter-reset action.

### 8.2 Product Configuration & Cart
- **AC-04 (Cake Options):** Given a Cake product page, the user can select a weight (`500 g`, `1 kg`, `2 kg`), choose the eggless option (per `OQ-03`), optionally enter a short personalised cake message within the max character limit, choose quantity, and add to cart; displayed price updates immediately on option change.
- **AC-05 (Cupcake & Donut Boxes):** Given a Cupcake or Donut product page, the user can select box sizes of `4`, `6`, or `12`, choose the eggless option (per `OQ-03`), choose quantity, and add to cart with accurate box pricing.
- **AC-06 (Cart Line-Item Separation):** Given a cake already in the cart with message *"Happy Birthday Sam"*, when the user adds the same cake configuration with message *"Congrats Alex"*, the cart stores two distinct line items rather than merging the messages.
- **AC-07 (Out-of-Stock Guard):** Given a variant with `stock_quantity = 0`, the storefront marks it Out of Stock and prevents adding it to the cart or incrementing cart quantity past available stock.

### 8.3 Guest Checkout, Scheduling, Demo Payments & Order Confirmation
- **AC-08 (Guest Flow):** A user with zero authentication cookies/tokens can complete the entire journey from browsing to order confirmation without being prompted to register or log in.
- **AC-09 (Validation):** Submitting checkout with missing required address fields, invalid preferred delivery date/time (`OQ-14`), or empty cart is blocked with clear inline errors.
- **AC-10 (Authoritative Server Pricing):** Even if client cart state holds an outdated price, order submission computes totals from current MySQL variant prices (or surfaces a price-change confirmation error per FR-403).
- **AC-11 (Atomic Stock Deduction & Demo Payment Success):** Given variant stock = `3` and a guest ordering quantity `2` with successful demo payment, MySQL commits the order with status `CONFIRMED` and `PAID_DEMO`, decrements variant stock to `1`, clears the cart, and displays the Order Confirmation page with a unique Order Reference Number and all configured options (including cake message).
- **AC-12 (Demo Payment Failure & Concurrency Conflict):** Given a simulated demo payment failure OR insufficient stock (`stock < requested_qty`), zero order is confirmed, stock remains unchanged, the cart is preserved, and the UI displays an actionable error message.

### 8.4 Admin Authentication & Dashboard Management
- **AC-13 (Spring Security Boundary):** Unauthenticated requests to `/api/admin/**` return `401 Unauthorized`, and navigating to `/admin/**` in the browser redirects to `/admin/login`.
- **AC-14 (Admin Auth):** Valid admin credentials grant access to the dashboard; invalid credentials show an error without granting access; logging out revokes access immediately.
- **AC-15 (Product & Cloudinary CRUD):** An authenticated admin can create a product with a Cloudinary image, assign its collection/category and variants, edit it, replace its image, or deactivate it—with storefront visibility updating immediately.
- **AC-16 (Price & Snapshot Integrity):** After an admin updates a cake's `1 kg` price from `P1` to `P2`, new storefront views and new orders use `P2`, while previously placed orders in Admin Order Management still display `P1`.
- **AC-17 (Inventory Updates):** When an admin updates a product/variant stock to `0` or >`0`, the storefront immediately reflects Out of Stock / In Stock state.
- **AC-18 (Admin Order Lifecycle):** An authenticated admin can filter/search orders, inspect full delivery address, preferred date/time, and cake messages, and update order status (e.g., `CONFIRMED` -> `PREPARING` -> `OUT_FOR_DELIVERY` -> `DELIVERED`), with persisted changes visible after page reload.

---

## 9. Unresolved Requirements & Open Questions

Before UI design finalization and backend/frontend implementation begin, stakeholders must resolve the following requirements. **No assumptions have been baked into functional commitments where marked open below.**

| ID | Category | Open Question / Ambiguity | Impacted Area |
| :--- | :--- | :--- | :--- |
| **OQ-01** | Commercial & Tax | What **currency** (e.g., INR `₹`, USD `$`) should be used across storefront, admin, and MySQL precision? Are product prices **tax-inclusive** or is tax (e.g., GST) calculated separately at checkout? | UI display, Data schema, Checkout totals |
| **OQ-02** | Cake Variants | Must **every cake** support all three weights (`500 g`, `1 kg`, `2 kg`), or can admins selectively enable a subset per cake? Are variant prices individually authored by admins or computed from a base price? | Admin Product Form, Variant schema |
| **OQ-03** | Eggless Model | Does **eggless** apply to all 6 categories or a subset? Should each product let the user toggle `Regular` vs `Eggless` (with optional price difference and separate stock), or is eggless a fixed attribute per SKU (`is_always_eggless`)? | Product Card, PDP, Variant schema, Inventory |
| **OQ-04** | Cupcake & Donut Boxes | Can **Cupcakes** and **Donuts** *only* be bought in boxes of `4`, `6`, or `12`, or can customers also buy single pieces (`1`)? | PDP selectors, Pricing, Variant schema |
| **OQ-05** | Box Composition | Are Cupcake/Donut boxes of `4`, `6`, or `12` **single-flavour** (same product) or **assorted / mix-and-match** across multiple flavours? | PDP UI, Cart/Order item schema, Inventory |
| **OQ-06** | Search & Filtering | Which exact filter and sort options are required in V1 beyond Collection, Category, and Eggless (e.g., price range filter, in-stock-only toggle, sort by price/newest)? | Catalog Page (`P2`), Search REST API |
| **OQ-07** | Cake Message Rules | What is the exact **maximum character limit** (e.g., 30, 40, or 60 chars) and allowed character set (e.g., ASCII text vs emojis) for short personalised cake messages? Is there any charge? | PDP (`P3`), Validation, Order receipt |
| **OQ-08** | Message Scope | Are personalised messages restricted strictly to **Cakes**, or should **Cupcakes** / **Cheesecakes** also offer a message field? | PDP (`P3`), Cart/Order schema |
| **OQ-09** | Cart Line-Item Merge | Confirm whether adding the exact same cake configuration with *different* personalised messages should create distinct cart lines (recommended) or prompt the user. | Cart logic (`FR-302`) |
| **OQ-10** | Inventory Granularity | Is stock tracked **per variant** (e.g., separate count for `500 g` vs `1 kg`, or `Box of 4` vs `Box of 6`), or as a **shared piece pool** (especially for Cupcake/Donut boxes where 1 Box of 6 deducts 6 pieces)? | Admin Inventory UI, Atomic deduction logic |
| **OQ-11** | Cancellation Restock | When an admin marks an order `CANCELLED`, should inventory be **automatically restored** or adjusted manually? | Admin Order Management, Stock logic |
| **OQ-12** | Product Deletion | Should Admin Product Delete perform a **soft-delete / archive** (`is_active = false`) only, or allow hard-delete when a product has zero historical orders? | Admin Product Management, FK constraints |
| **OQ-13** | Delivery Geography & Fees | Are there **serviceable city / PIN code restrictions**, delivery fees, free-delivery order thresholds, or minimum order values in V1? Which exact address fields are mandatory? | Checkout Form (`P5`), Pricing |
| **OQ-14** | Date & Time Rules | What is the **earliest deliverable date/lead time** (same-day with cutoff hour vs next-day)? How far in advance can orders be placed? Should **preferred delivery time** be predefined slots (e.g., 2–3 hour windows) or a free time picker, and do slots have order caps? | Checkout Date/Time picker (`P5`), Validation |
| **OQ-15** | Guest Contact Fields | Which guest contact fields are mandatory at checkout (`Full Name` + `Phone` only, or `Email` as well)? | Checkout Form (`P5`), `CUSTOMER_ORDER` schema |
| **OQ-16** | Cart Persistence | Should the guest cart live purely in browser **`localStorage`** (validated on checkout) or via an anonymous backend cart token stored in MySQL? | Frontend Cart, Backend API |
| **OQ-17** | Demo Payment UX | Should demo payment be a single **"Confirm Demo Payment"** action, or allow choosing mock payment methods (Card/UPI/COD) and/or a **"Simulate Failed Payment"** control for testing? | Checkout (`P5`), Order Confirmation (`P6`) |
| **OQ-18** | Post-Checkout Access | Since there is no customer login, is Order Confirmation visible **only immediately after checkout**, or is a printable receipt / temporary guest lookup URL / receipt email (`SMTP`) expected? *(Note: Email/SMS provider is not in the stated stack.)* | Order Confirmation (`P6`), Privacy |
| **OQ-19** | Admin Auth Strategy | Will V1 have a **single seeded admin credential** or **multiple admin accounts**? Should **Spring Security** use stateful **HttpOnly Session Cookies** or stateless **JWT**? What session timeout is required? | Spring Security config, React Auth |
| **OQ-20** | Admin Password Management | Are admin credentials provisioned strictly via seed/environment configuration in V1, or does the admin dashboard need an in-app **Change Password** screen? | Admin Dashboard |
| **OQ-21** | Cloudinary Integration | Should images upload **via Spring Boot multipart API** to Cloudinary or directly from React using backend-signed Cloudinary upload signatures? Is each product limited to **1 primary image** or a **multi-image gallery**? What are max file size and allowed formats? | Admin Product Form (`P9`), Backend API |
| **OQ-22** | Admin Entry Link | Should the public storefront footer contain a link to `/admin/login`, or should `/admin/login` be accessed directly by URL only? | Storefront Footer |
| **OQ-23** | Order Status Lifecycle | Confirm exact allowed order statuses and state transitions (e.g., can an order move backward, or be cancelled after `OUT_FOR_DELIVERY`?). Can admins modify a guest's delivery date/time on an order? | Admin Order Management (`P10`), State machine |
| **OQ-24** | Browser & Device Targets | Confirm priority viewport breakpoints (mobile-first responsive targets) and accessibility compliance targets (e.g., WCAG AA). | Tailwind CSS UI, QA |
| **OQ-25** | Admin Overview Cards | Should `/admin` land directly on Order Management / Product Management, or display simple operational count cards (e.g., Pending Orders, Out-of-Stock count) without analytics charts? | Admin Dashboard (`P8`) |
| **OQ-26** | Little Delights Units | How are **Croissants**, **Brownies**, and **Cheesecakes** sold—single unit/slice only, fixed pack sizes, or do Cheesecakes also offer weight options (`500 g`, `1 kg`, `2 kg`)? | PDP (`P3`), Variant schema |

---

## 10. Future Scope (Post-Version 1.0 Roadmap)

The following capabilities are explicitly **deferred beyond Version 1.0** and should not be built during V1 implementation:

1. **Customer Authentication & Accounts:** Registration, login, saved delivery addresses, order history, one-click reorder, and authenticated order tracking.
2. **Customised Cake Requests:** Interactive custom cake inquiry/configurator (multi-tier options, theme/colour selection, reference photo uploads, custom pricing/quote approval workflow).
3. **Real Payment Gateway Integration:** Production payment processing (e.g., Razorpay / Stripe / UPI / Cards), cryptographic signature & webhook verification, automated payment capture, and refund workflows.
4. **Operational & Marketing Enhancements (Future Candidates):**
   - Transactional email / SMS / WhatsApp order confirmations and status alerts.
   - Assorted / Build-Your-Own multi-flavour Cupcake and Donut boxes.
   - Add-on items (candles, cake toppers, greeting cards).
   - Promo codes, seasonal discounts, and loyalty rewards.
   - Delivery zone / PIN-code serviceability engine and slot capacity management.
   - Sales and inventory reporting/analytics dashboards and CSV exports.
