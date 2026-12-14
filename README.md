<div align="center">

<img src="docs/readme/hero.svg" width="100%" alt="Animated Nova Market storefront: swaying awning, floating product cards and a bouncing cart"/>


# 🛍️ Nova Market
### *A tiny storefront with the manners of a big one.*

**Add a product, watch the card tilt toward your cursor, fill the cart, check out —<br/>all in the browser, no backend, and everything remembers itself between visits.**

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Formik](https://img.shields.io/badge/Formik_%2B_Yup-forms-172B4D?logo=formik&logoColor=white)](https://formik.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-animation-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/license-MIT-f59e0b)](LICENSE)

| 🧺 12 seeded products | ⌨️ Press `/` to search | ↩️ Undo everywhere | 📱 Responsive to 320px | 💾 Zero backend |
|:---:|:---:|:---:|:---:|:---:|
| the demo never starts empty | instant, across every field | delete a product or cart line, take it back | dialogs become bottom sheets | localStorage, synced across tabs |

<img src="docs/readme/search.svg" width="100%" alt="Animated search bar typing with a blinking caret and matching product cards"/>

## [▶ Open the live storefront](https://abdullah-alam-dev.github.io/product-catalog-app/)

[**Your first 60 seconds**](#-your-first-60-seconds) · [**Features**](#-features) · [**How it works**](#-how-it-works) · [**Quick start**](#-quick-start) · [**Honest scope**](#-honest-scope)

<br/>

<img src="screenshots/desktop-home.png" alt="Nova Market home page" width="94%"/>

<sub><i>The storefront, live on GitHub Pages. Everything you see runs client-side.</i></sub>

</div>

---

## ✨ Your first 60 seconds

1. **Open the [live demo](https://abdullah-alam-dev.github.io/product-catalog-app/)** — twelve sample products are already on the shelves, cards tilting in 3D as your cursor passes, light gliding across them.
2. **Press `/`** and type. Search is instant across titles, descriptions, and categories; filter chips carry live counts, and sorting is one click away.
3. **Add your own product.** One Formik form handles create and edit, Yup validates as you go, and a live preview card builds itself while you type. No image URL handy? The "Use a sample image" helper has you covered.
4. **Delete something.** A confirmation, then a toast with **Undo** — the product returns to its exact old position, and back into your cart if it was there.
5. **Fill the cart and check out.** Quantity steppers, line totals, subtotal, a header badge keeping count — then a demo checkout with a loading state and an animated "Order placed."
6. **Close the tab. Come back tomorrow.** Products and cart are still there, validated on load and synced across tabs. Open it on your phone: bottom-sheet dialogs, sideways-scrolling filters, still itself at 320px.

---

## 🌟 Features

**Catalog management**
- Add, edit, and delete products — one Formik form for both create and edit.
- Yup validation for title, price (positive, at most two decimals), category, description, and an `http(s)` image URL. Errors appear after a field is touched, focus jumps to the first invalid field on submit, and character counters warn before you hit a limit.
- A live preview card updates as you type; images that fail to load fall back to a local placeholder.
- Deleting asks first, and the toast's **Undo** restores the product to its old position — and back into the cart.

**Shopping**
- Instant search across titles, descriptions, and categories. Press <kbd>/</kbd> anywhere to jump to it.
- Category filter chips with live counts and an animated active pill; sorting by newest, price (both directions), or name.
- Separate empty states for an empty catalog (one-click **Restore samples**) and for searches with no results.
- Cart drawer with quantity steppers, line totals, subtotal, and a header count badge. Removing a line can be undone.
- Demo checkout with loading state and animated confirmation. No real money, obviously — the magic is in the manners.

**Persistence**
- Products and cart saved to `localStorage`, validated when loaded, synced across browser tabs.
- First visit seeds 12 sample products, so the demo never starts empty.
- The cart stores only product IDs and quantities — edit a product's price or title and the cart updates instantly.

**Motion & accessibility**
- 3D card tilt, moving glare, and image parallax on Framer Motion springs — switched off on touch devices and when the OS asks for reduced motion (`MotionConfig reducedMotion="user"` plus CSS fallbacks).
- Modals and drawer use `role="dialog"` / `alertdialog` with `aria-modal`. Escape closes, Tab stays trapped inside, focus returns to the opener, the page behind stops scrolling. Stacked dialogs supported.
- Toasts announced via `aria-live`, pausing while hovered or focused.
- Responsive down to 320px; on phones, dialogs become bottom sheets and filter chips scroll sideways.

<div align="center">

| Catalog grid — 3D tilt on hover | Product details |
|:---:|:---:|
| ![Catalog grid](screenshots/catalog-grid.png) | ![Product detail modal](screenshots/product-detail.png) |
| **Add / edit form with live preview** | **Cart drawer** |
| ![Add product form](screenshots/add-product-form.png) | ![Cart drawer](screenshots/cart-drawer.png) |

<img src="screenshots/mobile-home.png" alt="Mobile home" width="260"/>
&nbsp;&nbsp;
<img src="screenshots/mobile-catalog.png" alt="Mobile catalog" width="260"/>

<sub><i>Same store, pocket-sized.</i></sub>

</div>

---

## 🧠 How it works

```mermaid
flowchart LR
    UI[Storefront UI] --> Hooks[useProducts · useCart]
    Hooks --> Store[(localStorage<br/>validated on load)]
    Store -. cross-tab sync .-> Hooks
    UI --> Form[Formik + Yup form<br/>live preview]
    Form --> Hooks
    UI --> Motion[Framer Motion<br/>tilt · glare · parallax]
    UI --> A11y[Dialog system<br/>focus trap · Escape · aria-live]
```

No backend, no database, no API keys — state lives in custom hooks (`useProducts`, `useCart`, `useLocalStorage` with hydration-safe persistence and cross-tab sync), forms are Formik + Yup, motion is Framer Motion, and the whole thing static-exports to GitHub Pages. Hand-written CSS with design tokens; no UI kit was harmed, or used.

| Area | Choice |
|---|---|
| Framework | Next.js 14.2 (App Router, static export) |
| Language | TypeScript (strict) |
| UI | React 18, hand-written CSS with design tokens |
| Forms | Formik + Yup |
| Animation | Framer Motion |
| Quality | ESLint (`next/core-web-vitals`), `tsc --noEmit` type-check |
| Hosting | GitHub Pages via GitHub Actions |

```text
src/
├── app/          layout, page, providers (MotionConfig + Toast), globals.css, favicon
├── components/   Storefront, header, hero, toolbar, 3D-tilt card, modals,
│                 Formik product form, cart drawer, toasts, SafeImage
├── hooks/        useLocalStorage, useProducts, useCart, useDialog (focus trap),
│                 useCanHover, useRetainedValue
├── lib/          filtering/sorting, formatting, storage guards, basePath helper
├── data/         12-product seed catalog
├── types/        product types
└── validation/   Yup product schema
```

---

## 🚀 Quick start

Requires Node.js 18.17+ (CI uses Node 20).

```bash
git clone https://github.com/abdullah-alam-dev/product-catalog-app.git
cd product-catalog-app
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run lint         # ESLint
npm run type-check   # TypeScript, no emit
npm run build        # static export to ./out
npm run preview      # serve ./out locally
```

Reset the demo data by clearing the site's `localStorage`, or delete every product and click **Restore samples**.

**Deployment:** static export (`output: "export"`) deployed by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`, building with `GITHUB_PAGES=true` so `basePath`/`assetPrefix` become `/product-catalog-app`. Local development serves from `/`. Forking? Enable **Settings → Pages → Source: GitHub Actions** and update the repo name in `next.config.mjs`.

---

<img src="docs/readme/divider.svg" width="100%" alt=""/>

## ⚖️ Honest scope

This is a **client-side storefront**, built as an assignment for the **Saylani Mass IT Training (SMIT)** program and then extended into a portfolio project. The original brief: a product catalog with Formik + Yup and Framer Motion. This version adds persistence, a cart, full CRUD, filtering, and serious accessibility work on top.

What it deliberately is not: there's no backend, no real checkout, no payments, no accounts — data lives in your browser's `localStorage`, and product photos come from [Unsplash](https://unsplash.com). Within that scope, everything is real: validation, undo, cross-tab sync, focus traps, reduced-motion respect.

---

<div align="center">

### *Small store. Impeccable manners.*

**[▶ Visit Nova Market](https://abdullah-alam-dev.github.io/product-catalog-app/)** · Built by [Abdullah Alam](https://github.com/abdullah-alam-dev) · [MIT](LICENSE)

</div>
