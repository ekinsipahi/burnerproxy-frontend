# BurnerProxy, frontend (Nuxt 4)

Public site and customer dashboard for BurnerProxy: rotating residential, mobile
and datacenter proxies for people who point scripts, bots and browsers at a
proxy. Paid per GB from a prepaid wallet. The public pages, the look and the copy
are this shop's own; dashboard and reseller panel are shared code. It talks to a
backend that serves several shops. It runs as a Node server on Render, which
releases every push to `main`.

What has to be done on the day the domain exists is in [LAUNCH.md](LAUNCH.md).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # the built server, as Render starts it (PORT, HOST)
npm test         # page list, server, visit meter: Node 22.18 or newer, no packages needed
npm run test:builder   # the proxy builder of the dashboard, needs the packages
```

On WSL under `/mnt/...` the npm `.bin` links may be missing, so the scripts call
`node node_modules/nuxt/bin/nuxt.mjs ...` directly. Settings: copy `.env.example`
to `.env`; every name is explained there.

## Where things are

| What | Where |
|---|---|
| Facts the public pages may state: prices, minimums, pools, coins, records | `app/data/site.ts` |
| Every public page with the day its text last changed. Cache rules, sitemap, legal pages and the test read it | `app/data/pages.ts` |
| "From" prices from the API, with the static fallback | `app/composables/usePricing.ts` |
| Home, pricing, how it works, records, crypto, contact, countries | `app/pages/*.vue`, `app/pages/locations/index.vue` |
| The five product pages | `app/data/money.ts`, `app/pages/[slug].vue` |
| Their names, menu rows and pools, for menu, footer, home, 404 page and `llms.txt` | `app/data/products.ts` |
| The three guides and their frame | `app/pages/curl-proxy.vue`, `python-proxy.vue`, `407-proxy-authentication-required.vue`, `app/components/GuideShell.vue` |
| Every code sample, and the day it was last run | `app/data/samples.ts` |
| Legal pages and their frame | `app/pages/*-policy.vue`, `terms-of-service.vue`, `app/components/LegalShell.vue` |
| Sign-in pages and their frame | `app/pages/login.vue` and three more, `app/components/AuthCard.vue`, `AuthField.vue` |
| Which other languages are open: none. The texts of nine wait | `app/data/launched.ts`, `app/data/intl-pages/` |
| Sitemap, `llms.txt`; robots.txt and the manifest are static | `server/routes/`, `public/` |
| The question before Google Analytics | `app/data/visit-meter.ts`, `app/composables/useVisitMeter.ts`, `app/components/VisitMeter.vue` |
| Sign-in ids and the company line, asked for by the browser instead of printed into every page | `server/api/signin.get.ts`, `operator.get.ts` |
| How Render builds and starts the shop; the Node version | `render.yaml`, `.node-version` |
| One kept copy per public page, Render's own name closed to Google, patient connections | `nuxt.config.ts`, `server/plugins/own-server.ts` |
| Crawler visits, reported to the admin that collects them | `server/utils/crawl-log.ts`, `server/plugins/crawl-log.ts` |
| Colours, type, classes of the public site | `app/assets/css/main.css`, `tailwind.config.js` |
| Dashboard and reseller panel (shared code, 27 languages) | `app/pages/dashboard/`, `app/pages/reseller/`, `i18n/locales/` |

## Rules for copy

- State only what `app/data/site.ts` says. No invented numbers, reviews or logos, no
  uptime, no promise about what a site will do: a proxy changes the IP a site sees.
- A new exit IP comes with a new connection, not with a request: tools keep
  connections open. Hold times differ by pool (`hold` in `POOLS`).
- The login is private, the exit IPs are shared. Say both whenever "private" is said.
- Public pages show "from" prices, always from the constants, written like `$0.99`.
- Write `HOST:PORT`, never a gateway's name.
- One search, one page. No page per country, city or language made from a template.
- Words buyers type, like best, cheapest or unlimited: ask and answer them. Never say them of this shop; the page test looks.
- A code sample goes into `samples.ts` and is run before it is printed.
- Changed the text of a page? Move its date in `app/data/pages.ts`. Do not touch the others.
- Something new is stored about a customer? Then `KEPT` in `site.ts`, `/what-we-keep`
  and `/privacy-policy` change on the same day.
