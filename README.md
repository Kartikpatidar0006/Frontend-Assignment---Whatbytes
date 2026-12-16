# Whatbytes Store

A responsive storefront prototype for browsing products, managing URL-based filters, and keeping a shopping cart in local storage.

## Live Demo

https://whatbytes-one-phi.vercel.app/

## Screenshots

- Home: `screenshots/home.png` (placeholder)
- Product page: `screenshots/product.png` (placeholder)
- Cart: `screenshots/cart.png` (placeholder)

## Features

- Responsive product listing with category, price, and brand filters.
- Debounced product search with filters synchronized to URL parameters.
- Product detail pages with image galleries, reviews, and related products.
- Cart quantities, subtotal, shipping, and tax summary.
- Cart persistence in local storage with cross-tab synchronization.
- Responsive layouts for desktop, tablet, and mobile.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- lucide-react
- React Context

## Project Structure

```text
src/
├── app/
│   ├── cart/page.tsx
│   ├── product/[id]/page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── icons/
│   ├── CartView.tsx
│   ├── FilterSidebar.tsx
│   ├── Header.tsx
│   ├── ProductCard.tsx
│   ├── ProductDetails.tsx
│   ├── ProductGallery.tsx
│   ├── ProductGrid.tsx
│   └── ...
├── context/CartContext.tsx
├── data/products.ts
├── lib/
│   ├── filters.ts
│   └── pricing.ts
└── types/product.ts
```

## Getting Started

```bash
git clone <repository-url>
cd whatbytes-store
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app. Build a production version with:

```bash
npm run build
```

## URL Filter Examples

```text
/?category=electronics&price=0-500&brand=Sony&q=head
```

## Design Decisions

- The URL is the source of truth for category, price, brand, and search filters so links, reloads, and browser history preserve the current listing.
- Cart state stores only product IDs and quantities; product details and prices are looked up from the catalog.
- Cart state begins empty during server rendering and hydrates from local storage after mount to prevent hydration mismatches.
- Product images are stored under `public/products/`. SVG placeholders remain stable and unoptimized; local JPG, PNG, and WebP files use the Next.js image optimizer.

### Replacing Placeholder Images

Replace these files with real product images using the same filenames, or update each product's image path in `src/data/products.ts`:

`backpack.svg`, `coffee-maker.svg`, `desk-lamp.svg`, `digital-camera.svg`, `hoodie.svg`, `running-shoes.svg`, `smartphone.svg`, `smartwatch.svg`, `sunglasses.svg`, `t-shirt.svg`, `table-fan.svg`, `wireless-headphones.svg`.
