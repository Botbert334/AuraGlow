# Hostinger Deployment Guide (Next.js)

This repo is based on **Vercel Next.js Commerce (Shopify)**.

Hostinger setup varies by plan (VPS vs shared). The safest path is **VPS / Node hosting** with environment variables.

## Requirements

- Node.js: use a modern version that supports the Next.js version in `package.json`.
- Package manager: `pnpm` (recommended; repo includes `pnpm-lock.yaml`).

## Local dev

```bash
pnpm install
pnpm dev
```

## Environment variables

Create a `.env` file (do **not** commit it). Start from `.env.example`.

Minimum Shopify storefront env vars:
- `SHOPIFY_STORE_DOMAIN`
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN`

Optional:
- `SHOPIFY_REVALIDATION_SECRET` (for cache revalidation)

## Build + run (production)

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

The app listens on port 3000 by default. If Hostinger expects another port, set:

```bash
PORT=3000 pnpm start
```

## Notes

- If you deploy behind Nginx, proxy to the Node app.
- Add env vars in Hostinger control panel (or in a systemd service file on VPS).
