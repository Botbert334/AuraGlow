# AuraGlow (Next.js + Shopify)

AuraGlow is a **mobile-first, minimalist-yet-luxurious** ecommerce storefront built with **Next.js** and a **Shopify backend**.

This codebase is bootstrapped from **Vercel’s Next.js Commerce (Shopify)** template and then customized for AuraGlow branding and marketing needs.

## Design goals

- Youthful luxury aesthetic: light, airy layout + playful typography
  - Fonts: **Poppins** (body) + **DM Serif Display** (display)
- Palette:
  - Background: `#F8F5F2`
  - Text: `#2E2E2E`
  - Accent: `#FF6B6B`
- Micro-interactions on product cards (hover effects)

## Shopify integration

This template is wired to Shopify via the **Storefront API** (for browsing products/collections and checkout flow).

If you want a **product sync-only** workflow using the **Shopify Admin API**, we’ll add a server-side sync route/job (TODO).

## Features (MVP)

- Mobile-optimized product grids
- Swipeable product image galleries (template)
- Filters by collection / price (template patterns)
- GDPR cookie banner (basic, client-side)

## Getting started

1) Copy env file:

```bash
cp .env.example .env
```

2) Set Shopify variables:

- `SHOPIFY_STORE_DOMAIN`
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN`

3) Run:

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Deploying to Hostinger

See: [`HOSTINGER_DEPLOY.md`](./HOSTINGER_DEPLOY.md)

## MVP plan (1 week)

- Day 1: wireframe + palette/typography approval
- Days 2–4: product list → product page → cart → checkout
- Days 5–6: marketing polish, SEO, performance pass
- Day 7: deploy + handoff docs

## Credits

- Base template: https://github.com/vercel/commerce
