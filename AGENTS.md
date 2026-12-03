# AGENTS.md — Selseleh

Notes a future session would otherwise have to rediscover. The README covers the stack and
route map; this file covers the sandbox and the verification traps.

## Running it

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

- One service (`web`): `node:22-alpine`, the repo bind-mounted at `/app`, `node_modules` in a
  named volume, Vite dev server on `0.0.0.0:3000` (`strictPort`). The startup command installs
  dependencies only when `node_modules` is missing or `package.json` is newer than the install.
- No database, no API: everything is a client-side SPA. Shopper state (cart, wishlist, orders,
  currency, language, seller submissions, admin status overrides) lives in `localStorage` under
  `selseleh-store-v1`. Catalogue and editorial copy are seeded in `src/data/`.
- Restarting `web` is only needed after a `tailwind.config.js` change; source edits hot-reload.

## Preview host / origin

`vite.config.ts` appends `.<BASE44_SANDBOX_HOST_DOMAIN>` to `server.allowedHosts` **only when**
`BASE44_PREVIEW_MODE === '1'`, and also honours `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`. With the
flag unset it leaves Vite's default (localhost only) untouched. The compose service passes
`BASE44_PREVIEW_MODE`, `BASE44_SANDBOX_HOST_DOMAIN`, `BASE44_PUBLIC_HOST_SUFFIX` and
`__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` through as bare variables — never hardcode a resolved host.

## Things that look like bugs but are not

- **Price text is stacked digits.** `Price` renders an odometer: every digit column contains 0–9
  and is translated, so `textContent`/OCR of a price is meaningless. The authoritative value is the
  wrapper's `aria-label` (`"3,379 AFN"`). Assert on that, not on innerText.
- **Locale digits.** Persian/Pashto render Eastern Arabic numerals (`Intl.NumberFormat`), so a
  price like `48.00 USD` shows as `۴۸٫۰۰` — do not expect ASCII digits in FA/PS.
- **Locators must match the active language.** All chrome is translated, including `aria-label`s
  (`Main Menu` → `منوی اصلی`). After switching language, drive the UI with the new strings, or
  switch back via the sidebar (language buttons keep the accessible name `EN`/`FA`/`PS`).
- **Tailwind opacity scale is extended 0–100** in `tailwind.config.js`. `index.css` uses `@apply`
  with tints like `border-ink/12`; removing the extension breaks the whole stylesheet.
- **Checkout empties the cart before navigating.** `Checkout` keeps a `placed` flag so the
  empty-cart guard does not bounce the shopper back to `/cart` on the confirmation step.
- Images are Unsplash CDN URLs (`src/data/images.ts`); without network the cards render empty
  frames. Swap that module for self-hosted assets before a real deployment.

## Verification recipe (used for the build)

1. `/` — hero slider autoplays, 0 horizontal overflow at 375px and desktop, no console errors.
2. Currency: header → currency menu → AFN/IRT; read `article span[aria-label]` values
   (48 USD → 3,379 AFN → 4,416,000 IRT).
3. Language: sidebar → FA/PS; assert `document.documentElement.dir === 'rtl'` and that
   `getComputedStyle(document.body).fontFamily` contains `Vazirmatn`. Switch back to EN.
4. Purchase: product → Add to cart → `/cart` (promo `SELS10` = 10%) → `/checkout` (three steps) →
   Place order → lands on `/orders?placed=SLS-…` with the confirmation banner.
5. Marketplace: `/seller` submit a product (lands as *Pending review*) → `/admin` approve it →
   it appears in the storefront and the queue shows empty.
6. Clean up: `localStorage.removeItem('selseleh-store-v1')` after any flow that writes state.

`npm run typecheck` (tsc) runs clean inside the container:
`docker compose -f docker-compose.base44.yml exec -T web npx tsc --noEmit -p tsconfig.json`.

## Where to change what

- Currency rates: `src/lib/currency.ts` (`CURRENCIES`, base USD, configurable table).
- Strings: `src/lib/i18n.ts` — every key exists in `en`, `fa` and `ps`; `translate()` falls back to English.
- Design tokens: `tailwind.config.js` (ivory/sand/gold/ink, 24px radius scale, silk easing).
- Brand mark: `src/components/brand/Logo.tsx` (two interlocking rings — "selseleh" means chain).
