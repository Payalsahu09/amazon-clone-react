# Amazon Clone (React + Vite)

Professional, responsive Amazon-style storefront demo built with **React**, **Vite**, **HTML5**, **CSS3**, and **TypeScript** (TSX).

## Run locally

```bash
cd amazon-clone-react
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Features implemented

- Amazon-style **navbar** (logo, location selector, account/orders, cart counter)
- **Search** (navbar search → filters products)
- **Category filtering** (secondary nav)
- **Hero banner carousel** with auto-slide + controls
- **Product grid** (CSS Grid) with reusable product cards
- **Product details** page
- **Shopping cart** page (quantity selector, remove, subtotal calculation)
- **Responsive UI** for mobile/tablet/desktop with hover effects + transitions

## Folder structure (where each file goes)

All app code lives in `src/`:

- `src/components/`
  - `Navbar/`
    - `Navbar.tsx`: top Amazon-style navbar + search + cart counter
    - `SecondaryNav.tsx`: category links (filters via URL query params)
  - `Hero/`
    - `HeroCarousel.tsx`: promotional banner carousel
  - `Products/`
    - `ProductGrid.tsx`: grid layout wrapper (reusable)
    - `ProductCard.tsx`: product card UI (reusable)
    - `RatingStars.tsx`: star rating renderer (reusable)
  - `Cart/`
    - `QuantitySelect.tsx`: quantity dropdown (reusable)
  - `Footer/`
    - `Footer.tsx`: Amazon-style multi-column footer
  - `ScrollToTop/`
    - `ScrollToTop.tsx`: resets scroll position on route changes

- `src/pages/`
  - `HomePage/HomePage.tsx`: hero + filtered product grid
  - `ProductDetailsPage/ProductDetailsPage.tsx`: product details + add to cart
  - `CartPage/CartPage.tsx`: cart lines, quantity, subtotal
  - `NotFoundPage/NotFoundPage.tsx`: 404

- `src/styles/`
  - `globals.css`: CSS variables, base styles, buttons/utility classes
  - `layout.css`: page/section layout helpers
  - `components.css`: navbar/subnav/hero/product-card/footer styles
  - `pages.css`: cart + product-details page-specific styles

- `src/utils/`
  - `products/`
    - `products.ts`: product seed data
    - `types.ts`: product types
  - `cart/`
    - `CartContext.tsx`: cart state + actions + persistence
    - `cartReducer.ts`: reducer
    - `cartSelectors.ts`: derived totals/count/lines
    - `cartStorage.ts`: localStorage load/save
    - `cartTypes.ts`: cart types
  - `banners.ts`: hero carousel banner data

- `src/assets/`
  - Place images/icons here (see `src/assets/README.md`).

## Notes

- **Search & category filters** are stored in the URL (`/?q=...&cat=...`) so they’re shareable and work with back/forward navigation.
- The cart is persisted in `localStorage` for a nicer demo experience.


