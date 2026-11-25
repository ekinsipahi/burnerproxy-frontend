# BurnerProxy — frontend (Nuxt 4)

Public site and customer dashboard for BurnerProxy: rotating residential,
mobile and datacenter proxies, paid per GB in crypto. The dashboard, the
reseller panel and the auth pages are the shared ones; the public pages, the
look and the copy are this brand's own. It talks to the shared backend API.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

On WSL under `/mnt/...` the npm `.bin` links may be missing, so the scripts call
`node node_modules/nuxt/bin/nuxt.mjs ...` directly.

## Configure

Copy `.env.example` to `.env`. The one value the site cannot run without is
`NUXT_PUBLIC_API_BASE`. Analytics are off until an id is set, and the support
address is optional: without one, the public and legal pages point at the
ticket system in the dashboard.

## Where things are

| What | Where |
|---|---|
| Facts the public pages may state (prices, minimums, coins, records) | `app/data/site.ts` |
| Live prices with the static fallback | `app/composables/usePricing.ts` |
| Colours, type and the public-site components classes | `app/assets/css/main.css`, `tailwind.config.js` |
| Logo mark (inline SVG) | `app/components/LogoMark.vue` |
| Header, footer, start prompt, pool browser | `app/components/Site*.vue`, `EmailStart.vue`, `PoolBrowser.vue` |
| Public pages | `app/pages/index.vue`, `pricing.vue`, `how-it-works.vue`, `what-we-keep.vue`, `crypto.vue`, `contact.vue` |
| Legal pages | `app/pages/*-policy.vue`, `terms-of-service.vue` |
| Dashboard and reseller panel (shared) | `app/pages/dashboard/`, `app/pages/reseller/` |
| Sitemap (hand-kept list with real change dates) | `server/routes/sitemap.xml.ts` |
| Fonts, served from this site | `public/fonts/`, `app/assets/css/fonts.css` |

## Rules for copy

- Prices are always written like `$0.99` or `$1.79`, never rounded to a dollar.
- State only what `app/data/site.ts` says. No invented numbers, reviews or logos.
- Do not print a gateway hostname in public copy: write `HOST:PORT`. The real
  host and port are shown on each line in the dashboard.
- A proxy changes the IP a site sees. Do not promise more than that.
