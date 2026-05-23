# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

The actual Next.js project lives in the `me mimei/` subdirectory (note the space) inside `C:\Users\crist\Desktop\Me mimei\`. All commands below must be run from that subdirectory, not the outer folder.

## Commands

```bash
pnpm install      # or npm install — both lockfiles are present, pnpm is preferred
pnpm dev          # next dev — local dev server
pnpm build        # next build
pnpm start        # next start (after build)
pnpm lint         # eslint .
```

There is no test suite configured.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript 5.7**
- **Tailwind CSS v4** (PostCSS plugin `@tailwindcss/postcss`, no `tailwind.config` file — config lives in `app/globals.css` via CSS variables; `components.json` `tailwind.config` is intentionally empty)
- **shadcn/ui** (style `new-york`, RSC enabled) — components in `components/ui/`, primitives via Radix
- **lucide-react** icons, **recharts** charts, **react-hook-form + zod** forms, **sonner** toasts, **embla-carousel-react** carousels
- `@vercel/analytics` is loaded in `app/layout.tsx` only when `NODE_ENV === 'production'`
- Path alias: `@/*` → project root (configured in both `tsconfig.json` and `components.json`)

## Architecture

This is a Brazilian-Portuguese affiliate marketing storefront ("ME MIMEI!") that curates products from external marketplaces (Shopee, Magalu, Mercado Livre, Natura, Shein). It is a content/redirect site — there is no backend, no auth, no database.

### Data flow

- **`lib/data.ts`** is the single source of truth for products, categories, affiliate URLs, social links, platform display names/colors. All product data is hardcoded here. The admin UI in `app/admin/page.tsx` is a localStorage-backed mock — it does not persist to `lib/data.ts`.
- **`lib/types.ts`** defines the domain model: `Product`, `Category` (union of 5 IDs), `Platform` (union of 5 IDs), `AffiliateLink`, `DailyOffer`. The `Category` and `Platform` string unions are referenced throughout — when adding a new category or platform, update the union here *and* add a matching entry to `categories`/`platformNames`/`platformColors` in `lib/data.ts`.
- **`lib/favorites-context.tsx`** — React context backed by `localStorage` key `memimei-favorites`. Wrap any page that uses `ProductCard` with `<FavoritesProvider>` (each route does this individually; there is no global provider in `app/layout.tsx`).
- **`lib/tracking.ts`** — client-only click tracking persisted to `localStorage` (`memimei_clicks`, `memimei_product_clicks`). `trackClick()` is called from the product redirect page. The admin dashboard reads aggregate stats via `getClickStats()`. Also generates social-proof "viewers" counts.

### Routing & affiliate redirect pattern

The product redirect interstitial is the conversion-critical path. `ProductCard` links to `/produto/[id]` (not directly to the affiliate URL). `app/produto/[id]/page.tsx` is a client component that:
1. Looks up the product in `products` from `lib/data.ts`
2. Calls `trackClick(product.id)`
3. Animates a progress bar + countdown, then `router.push`es / `window.location`s to `product.link` (the affiliate URL)

Do not bypass this interstitial when adding new entry points — it is where click tracking happens.

Other routes (all in `app/`): `/` (home with sections), `/categorias`, `/produtos`, `/ofertas`, `/favoritos`, `/admin`. Each top-level page wraps content in `<FavoritesProvider>` and uses `<Header>` + `<Footer>`.

### Styling conventions

- The root `<html>` has the `dark` class hardcoded in `app/layout.tsx` — the site ships dark-mode only despite `next-themes` being installed.
- Use `cn()` from `lib/utils.ts` (`clsx` + `tailwind-merge`) for conditional classes.
- Brand primary color is `#E74C3C` (set as `themeColor` viewport and via Tailwind tokens).
- Platform pills use `platformNames` + `platformColors` from `lib/data.ts` — keep these in sync with the `Platform` union.

## Build configuration gotchas

`next.config.mjs` sets `typescript.ignoreBuildErrors: true` and `images.unoptimized: true`. TypeScript errors will not fail the build — run `pnpm lint` and check the editor for type issues; do not assume `pnpm build` will catch them. Product images are remote Unsplash URLs and are served unoptimized, so `next/image` `remotePatterns` is not configured.
