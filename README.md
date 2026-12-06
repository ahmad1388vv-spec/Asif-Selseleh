# Selseleh

A premium international marketplace for considered objects — hand-knotted rugs, cold-pressed
skincare, quiet tech — with three currencies (USD / AFN / IRT) and three languages
(English, Persian, Pashto) with full RTL support.

Live store: [myselseleh.com](https://myselseleh.com)

## Stack

- **React 18 + TypeScript + Vite** — single-page storefront
- **Tailwind CSS** — design tokens live in `tailwind.config.js`
  (ivory `#FFF9F3`, sand `#F5E9DF`, cream `#F6E8D8`, gold `#EAB533`, orange `#F07824`,
  navy `#171D2A`, ink `#1A1A1A`)
- **Framer Motion** — hero crossfades, the language "page fold", drawer motion
- **Zustand** (persisted to `localStorage`) — cart, wishlist, orders, currency, language,
  seller submissions and admin status overrides
- **Fonts** — Cormorant Garamond (display), Plus Jakarta Sans (UI), Vazirmatn (Persian/Pashto),
  all self-hosted through Fontsource

The storefront reads its catalogue from the live WooCommerce store through the public
**Store API** (see below). The seeded catalogue in `src/data/` is only an offline fallback
for when the store cannot be reached; shopper state (cart, wishlist, orders) is still kept
client-side.

## WooCommerce integration

Products, prices, images, stock and ratings come from
`https://myselseleh.com/wp-json/wc/store/v1` through a same-origin `/wc` path:

- **Development** — `vite.config.ts` proxies `/wc/*` to the store (`WC_STORE_URL` overrides
  the target). The Store API is public, so no consumer key or secret is used or exposed in
  the browser.
- **Production** — the host must reverse-proxy `/wc/*` to
  `/wp-json/wc/store/v1/*` on the WordPress origin. Set `VITE_WC_BASE` to a different
  same-origin path if needed.
- **Cart** — add-to-cart posts to the real WooCommerce cart (`/cart/add-item`) with the
  cart token and nonce returned by the Store API.
- **Not yet handed to WooCommerce** — quantity/removal sync beyond the add-to-cart mirror,
  checkout/order creation and customer accounts. Those still use the local flow.
- **Currency** — the store currently prices in USD; AFN and IRT are converted with the
  configurable table in `src/lib/currency.ts`. Wire a live rate feed (or a WooCommerce
  multi-currency plugin) before launch.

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
