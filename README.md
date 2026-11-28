# Nova Market: Product Catalog & Mini Storefront

A polished, fully client-side storefront built with **Next.js 14 (App Router)**, **TypeScript**, **Formik + Yup** and **Framer Motion**.
You can add, edit and delete products, search and filter the catalog, and fill a persistent cart with a demo checkout. There is no backend: everything runs in the browser and is saved to `localStorage`.

**[Live demo](https://abdullah-alam-dev.github.io/product-catalog-app/)** · [Source](https://github.com/abdullah-alam-dev/product-catalog-app)

![Nova Market home page](screenshots/desktop-home.png)

## Screenshots

| Catalog grid (3D tilt on hover) | Product details |
| --- | --- |
| ![Catalog grid](screenshots/catalog-grid.png) | ![Product detail modal](screenshots/product-detail.png) |
| **Add / edit form with live preview** | **Cart drawer** |
| ![Add product form](screenshots/add-product-form.png) | ![Cart drawer](screenshots/cart-drawer.png) |

<p align="center">
  <img src="screenshots/mobile-home.png" alt="Mobile home" width="260" />
  &nbsp;&nbsp;
  <img src="screenshots/mobile-catalog.png" alt="Mobile catalog" width="260" />
</p>

## Features

**Catalog management**
- Add, edit and delete products. One Formik form handles both create and edit.
- Yup validation for title, price (positive, at most two decimals), category, description and an `http(s)` image URL. Errors appear after a field is touched, focus moves to the first invalid field on submit, and character counters warn you before you hit a limit.
- A live preview card updates as you type, and a "Use a sample image" helper means you can try the form without hunting for a URL.
- Deleting asks for confirmation first, and the toast that follows has an **Undo** button that puts the product back in its old position (and back in the cart).
- Images that fail to load fall back to a local placeholder.

**Shopping**
- Instant search across titles, descriptions and categories. Press <kbd>/</kbd> anywhere to jump to it.
- Category filter chips with live counts and an animated active pill, plus sorting by newest, price (both directions) or name.
- Separate empty states for an empty catalog (with a one-click "Restore samples") and for searches with no results.
- A cart drawer with quantity steppers, line totals, subtotal and a header badge with the item count. Removing a line can be undone.
- A demo checkout with a loading state and an animated "Order placed" confirmation.

**Persistence**
- Products and cart are saved to `localStorage`, validated when loaded and synced across browser tabs.
- On the first visit the catalog is seeded with 12 sample products, so the demo never starts empty.
- The cart stores only product IDs and quantities, so editing a product's price or title updates the cart right away.

**Motion & accessibility**
- Cards get a 3D tilt, a moving glare and image parallax driven by Framer Motion springs. The tilt is switched off on touch devices and when the OS asks for reduced motion (`MotionConfig reducedMotion="user"` plus CSS fallbacks).
- Modals and the drawer use `role="dialog"` / `alertdialog` with `aria-modal`. Escape closes them, Tab and Shift+Tab stay trapped inside, focus returns to the button that opened them, and the page behind stops scrolling. Stacked dialogs are supported.
- Toasts are announced through an `aria-live` region and pause while hovered or focused.
- The layout is responsive down to 320px wide. On phones, dialogs become bottom sheets and the filter chips scroll sideways.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 14.2 (App Router, static export) |
| Language | TypeScript (strict) |
| UI | React 18, hand-written CSS with design tokens (no UI kit) |
| Forms | Formik + Yup |
| Animation | Framer Motion |
| Quality | ESLint (`next/core-web-vitals`) |
| Hosting | GitHub Pages via GitHub Actions |

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Fonts, metadata, providers
│   ├── page.tsx            # Renders the storefront
│   ├── providers.tsx       # MotionConfig + ToastProvider
│   ├── globals.css         # Design tokens and all styles
│   └── icon.svg            # Favicon
├── components/
│   ├── Storefront.tsx      # Page orchestration: state, filters, modals
│   ├── SiteHeader.tsx      # Sticky header with the cart badge
│   ├── Hero.tsx
│   ├── CatalogToolbar.tsx  # Search, sort and category chips
│   ├── ProductCard.tsx     # 3D tilt card
│   ├── ProductDetailModal.tsx
│   ├── ProductForm.tsx     # Formik form with live preview (add + edit)
│   ├── ConfirmDialog.tsx
│   ├── CartDrawer.tsx
│   ├── QuantityStepper.tsx
│   ├── EmptyState.tsx
│   ├── SiteFooter.tsx
│   └── ui/                 # Modal, Toast system, SafeImage, Icons
├── hooks/
│   ├── useLocalStorage.ts  # Hydration-safe persisted state + cross-tab sync
│   ├── useProducts.ts      # Catalog CRUD
│   ├── useCart.ts          # Cart state and totals
│   ├── useDialog.ts        # Focus trap, Escape, scroll lock, focus return
│   ├── useCanHover.ts      # Detects fine pointers (enables tilt)
│   └── useRetainedValue.ts # Keeps modal content during exit animations
├── lib/                    # Filtering/sorting, formatting, storage guards, basePath helper
├── data/sampleProducts.ts  # Seed catalog
├── types/product.ts
└── validation/productSchema.ts
```

## Getting started

Requires Node.js 18.17+ (CI uses Node 20).

```bash
git clone https://github.com/abdullah-alam-dev/product-catalog-app.git
cd product-catalog-app
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run lint         # ESLint
npm run type-check   # TypeScript, no emit
npm run build        # Static export to ./out
npm run preview      # Serve ./out locally (uses `serve`)
```

To reset the demo data, clear the site's `localStorage` or delete every product and click **Restore samples**.

## Deployment

The app is exported as static files (`output: "export"`) and deployed by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`. The workflow builds with `GITHUB_PAGES=true`, which sets `basePath` and `assetPrefix` to `/product-catalog-app`. Local development keeps serving from `/`.

To deploy a fork, enable **Settings → Pages → Source: GitHub Actions** and update the repository name in `next.config.mjs`.

## About

Built by **[Abdullah Alam](https://github.com/abdullah-alam-dev)** as an assignment for the **Saylani Mass IT Training (SMIT)** program, then extended into a portfolio project. The original brief was a client-side product catalog using Formik + Yup and Framer Motion. This version adds persistence, a cart, full CRUD, filtering and accessibility work on top of it.

Product photos are from [Unsplash](https://unsplash.com).

## License

[MIT](LICENSE) © 2026 Abdullah Alam
