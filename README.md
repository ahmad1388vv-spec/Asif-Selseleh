# Selseleh

A premium international marketplace for considered objects — hand-knotted rugs, cold-pressed
skincare, quiet tech — with three currencies (USD / AFN / IRT) and three languages
(English, Persian, Pashto) with full RTL support.

Live store: [myselseleh.com](https://myselseleh.com)

## Stack

- **React 18 + TypeScript + Vite** — single-page storefront
- **Tailwind CSS** — design tokens live in `tailwind.config.js`
  (ivory `#FFF9F3`, sand `#F5E9DF`, gold `#EAB533`, ink `#1A1A1A`)
- **Framer Motion** — the odometer price roll, the language "page fold", drawer motion
- **Zustand** (persisted to `localStorage`) — cart, wishlist, orders, currency, language,
  seller submissions and admin status overrides
- **Fonts** — Cormorant Garamond (display), Plus Jakarta Sans (UI), Vazirmatn (Persian/Pashto),
  all self-hosted through Fontsource

There is no backend in this repository: the catalogue is seeded in `src/data/` and shopper
state is kept client-side so the whole buying flow works offline of any API.

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + production bundle
npm run typecheck  # tsc --noEmit
```

## Where things live

| Concern | File |
| --- | --- |
| Catalogue, sellers, editorial content | `src/data/products.ts`, `sellers.ts`, `content.ts` |
| Currency conversion table | `src/lib/currency.ts` (`CURRENCIES`, base = USD) |
| Translations (en / fa / ps) | `src/lib/i18n.ts` |
| Cart, wishlist, orders, seller/admin state | `src/store/useStore.ts` |
| Layout chrome (header, sidebar, bottom nav) | `src/components/layout/` |
| Storefront components | `src/components/shop/` |

Exchange rates are a static, configurable table — swap `CURRENCIES[*].rate` for a live
rate feed in production. Prices are stored in USD and converted at render time, so every
surface (cards, product page, bag, checkout, orders) stays in sync.

## Routes

`/` · `/products` · `/product/:slug` · `/cart` · `/checkout` · `/wishlist` · `/orders` ·
`/order-tracking` · `/profile` · `/login` · `/register` · `/premium` · `/deals` · `/careers` ·
`/blog` · `/blog/:slug` · `/about` · `/become-a-seller` · `/request-product` ·
`/sellers/:slug` · `/seller` (seller dashboard) · `/admin` (curation queue) · `/affiliate`

## Running in the sandbox

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

The container runs Vite in dev mode against the bind-mounted source; dependencies install
into a named volume on first boot. See `AGENTS.md` for environment notes.
