# BurnerProxy: from a bought domain to a live shop

The site is finished. It runs on Render (`render.yaml`) or on Netlify (`netlify.toml`), and a push to `main` is a release.
The steps below are written for Render; what is different on Netlify stands at the end of step 3. It waits for a domain, a
repository, the service and a few changes in the shared backend. Do
the steps in this order: each one needs the one before it.

Backend file names and lines below are from commit `8c4ebbb`. Nothing was changed there.

## Before the day: decisions of the owner

| Question | Why it matters | If nothing is decided |
|---|---|---|
| Which mailbox may be printed on the site for support and for abuse reports? | A person without an account cannot write to us today, and the terms and the privacy policy need an address | The pages point at tickets in the dashboard |
| May mails to BurnerProxy customers say BurnerProxy? | Today every customer mail goes out in the name of one other shop, with links to it | The first "new password" mail leads the customer to another shop |
| Own Google project, own Turnstile widget, own Analytics property? | Google's sign-in window shows the name of the project. A shared Turnstile key can be seen in the page and ties the shops together | Google sign-in and Analytics stay off. Turnstile cannot wait, see step 6 |

**Decided on 28 December: the shop uses the backend's existing address, and nobody can see that.** A browser only calls
`burnerproxy.com/api/…`. The shop's server hands the call on (`server/api/[...path].ts`) to the address in `BACKEND_API`,
which stands in no page, script, header or error message; `npm test` checks that. No record `api` is needed.

## 1. Domain and Cloudflare

1. Buy `burnerproxy.com`, with the owner's data hidden in the public register, and add it to Cloudflare as a new site.
2. SSL/TLS: "Full".
3. The records. Each one starts as "DNS only" (grey cloud): Render makes its certificate only while it is grey.

| Name | Type | Value | When |
|---|---|---|---|
| `@` | CNAME (Cloudflare flattens it) | the `….onrender.com` name of this shop's service | with step 3 |
| `www` | CNAME | the same | with step 3 |
| `@` | TXT | the line Search Console gives | with step 8 |

No AAAA records: Render has no IPv6. When Render shows a valid certificate for both names, switch `@` and `www` to
"Proxied" (orange cloud).

4. Security > Settings, filter "Bot traffic": the policies for AI crawlers and agents stay on "Allow", all three. Customers
   come from the answers of AI assistants, and a blocked assistant cannot name the shop.
5. If a mail address is printed on the site one day: switch "Email Address Obfuscation" off. It rewrites the page.

## 2. Repository

A new private repository, then from this folder: `git remote add origin <address>` and `git push -u origin main`.
Only `main`. The entry in `git stash` stays on the computer.

Before every push the trial has to end with "exit 0". It builds the shop with Render's commands, starts it with the
memory of the small instance and walks every page:
`bash seo-audits/denemeler/sira.sh bash seo-audits/render-denemesi.sh burnerproxy`.

## 3. Render

1. New > Blueprint > this repository. Name, region, commands, health check and domain come from `render.yaml`. It asks
   for two values: `RELAY_KEY` (step 5) and `NUXT_PUBLIC_TURNSTILE_SITE_KEY` (step 6).
2. The first build takes a few minutes. Then the shop answers under its `….onrender.com` name.
3. The service, Settings, Custom Domains: `burnerproxy.com` stands there already and `www` was added by Render, which
   sends it to the main name. Set the records of step 1 and press Verify.
4. When the domain opens the shop: same place, "Render Subdomain", Disabled. Until then the pages carry a "noindex"
   under that name, so Google does not get to see the shop twice.
5. **The plan.** `plan: free` costs nothing, but the shop falls asleep after 15 quiet minutes and needs about a minute to
   wake up. No customer waits for that, and neither does Googlebot. Before step 8 and before the first customer, write
   `plan: 0.5c-512mb` into `render.yaml` ($7 a month in December 2026) and push. Two domains of a small workspace are
   free, each further one costs $0.25 a month.

### Netlify instead of Render

1. Add new project > Import from GitHub > this repository. Build command `npm run build` and publish folder `dist` come from
   `netlify.toml`, and so do `NUXT_PUBLIC_SITE_URL` and `BACKEND_API`. If the form shows a base directory, it stays empty.
2. Environment variables: `RELAY_KEY` and `NUXT_PUBLIC_TURNSTILE_SITE_KEY`, for all scopes. The second one is public: do not
   tick "secret" for it, or Netlify stops the build when it finds it. After a change: Trigger deploy.
3. Domain management > Add a domain > `burnerproxy.com`, then in Cloudflare `@` and `www` as CNAME to the `….netlify.app` name.
4. Every deploy costs credits, and so do the calls to `/api`, which run through the function.

## 4. Variables on Render (names only; `.env.example` explains each)

`render.yaml` sets the first two, asks for the next two and lists `HOST`. The others are added under Environment when they
exist. After every change: "Save, rebuild, and deploy", because some of them are compiled into the scripts. What stands
in `render.yaml` is changed there, not in the dashboard.

| Name | On day one | Without it |
|---|---|---|
| `NUXT_PUBLIC_SITE_URL` | in `render.yaml` | the built-in `https://burnerproxy.com` is used, which is right |
| `BACKEND_API` | in `render.yaml` | no prices, no sign-up: the server looks for a backend on its own machine |
| `RELAY_KEY` | yes, the same text as `SHOP_RELAY_KEY` at the backend | the backend takes all customers for one visitor, and its limits per visitor shut everybody out together |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | yes, if the backend checks | **nobody can sign up or sign in with a password** |
| `NUXT_PUBLIC_GOOGLE_CLIENT_ID` | when step 7 is done | the Google button is not shown |
| `NUXT_PUBLIC_SUPPORT_EMAIL`, `NUXT_PUBLIC_ABUSE_EMAIL` | when there is a mailbox | tickets only |
| `NUXT_PUBLIC_GA_ID` | when there is a property | nothing is counted, nobody is asked |
| `NUXT_PUBLIC_GADS_ID`, `NUXT_PUBLIC_GADS_PURCHASE`, `NUXT_PUBLIC_X_PIXEL_ID` | no | advertising tags stay off |
| `CRAWL_KEY` | only if the collecting side has one | fine without |

## 5. Shared backend

**Needed, or the shop does not work**

| Where | What |
|---|---|
| `config/middleware.py` and `SHOP_RELAY_KEY` on Render | believe `X-Visitor-IP` when `X-Relay-Key` is right, or the limits per visitor count the whole shop as one person |
| `config/settings.py` 429, `_STOREFRONT_ORIGINS` | add `burnerproxy.com` and `www.burnerproxy.com`: the list of the shops that belong here |
| `apps/payments/services.py` 814, `_ALLOWED_REDIRECT_HOSTS` | add `burnerproxy.com`, or a card payment ends on another shop's page |
| `apps/accounts/test_new_storefronts.py` 92 to 104 | the test says today that this shop is not allowed; it changes with the lines above |

The brand itself is there: `apps/accounts/branding.py` has the name, the colour, the address and the footer line, and an
account that signs up here is marked `burnerproxy`. Crypto invoices already carry the shop's name.

**Places where a customer of this shop would read another shop's name**

| Where | What the customer sees |
|---|---|
| `EMAIL_BRAND` on Render (default `ipsterr`) | every mail in that shop's name and with its links |
| `apps/accounts/views.py` 293 to 297 | the "new password" link leads to one of two other shops, whatever `EMAIL_BRAND` says. It has to be `<address of the brand>/reset-password` |
| `apps/accounts/branding.py`, `_sender` | mails come from another shop's address, only the name in front of it is BurnerProxy |
| `apps/payments/services.py` 863 (and 764) | "Proxysterr wallet top-up" on the card checkout. `_brand_name(user)`, which the crypto invoice uses, is the fix |
| `apps/assistant/services.py` 239 and 284 | the chat introduces itself as another shop's assistant |
| `PROXY_HOST_ALIASES` on Render | the host name printed on every line in the dashboard. If it belongs to another shop, a neutral name for all shops is better |
| the Stripe account | the name on the card checkout page and on the bank statement. Look at it in the test payment |

## 6. Turnstile (the check that a person fills in the form)

The backend knows one secret (`TURNSTILE_SECRET_KEY`), so all shops use the same widget today. If that secret is set:

- Quick way: in Cloudflare add `burnerproxy.com` to the host names of that widget, and give its public key to
  `NUXT_PUBLIC_TURNSTILE_SITE_KEY`. Anybody who compares page sources can then see that the shops share a key.
- Clean way: a widget of its own. The backend then needs a second secret and has to pick the right one by brand.

## 7. Google sign-in

1. A Google Cloud project of its own, with "BurnerProxy" as the app name on the consent screen, scopes email and profile.
2. An OAuth client of the type "Web application" with the origins `https://burnerproxy.com` and `https://www.burnerproxy.com`.
3. Its client id goes to this shop's service (`NUXT_PUBLIC_GOOGLE_CLIENT_ID`) and into `GOOGLE_ALLOWED_CLIENT_IDS` of the
   backend service. That variable replaces the built-in list, so the id the other shops use has to stand in it as well.

## 8. Search Console, Bing, Analytics, crawl log

1. Search Console: a new property of the type "Domain", confirmed with the TXT record. Send the sitemap
   `https://burnerproxy.com/sitemap.xml`. Ask for indexing on the first day of the ten pages people buy from: `/`,
   `/rotating-residential-proxies`, `/backconnect-proxies`, `/4g-mobile-proxies`, `/rotating-datacenter-proxies`,
   `/buy-socks5-proxies`, `/pricing`, `/crypto`, `/how-it-works` and `/locations`. Search Console takes about ten a day,
   so the three guides and `/what-we-keep` follow on the second.
2. Bing Webmaster Tools: import from Search Console. The key file for IndexNow lies in `public/`.
3. Analytics: a property of its own, its id to `NUXT_PUBLIC_GA_ID`, "Save, rebuild, and deploy". Visitors in Europe are asked first, that is built in.
4. Crawl log: the collecting admin knows three shops. Add `burnerproxy` in `sterr-agency`: `apps/crawl/views.py` (`SENDERS`),
   `apps/crawl/models.py` (`SITES`, with a migration if Django asks for one) and `apps/crawl/report.py` (`SITEMAPS`). Until then its answer is an error, and
   the pages do not notice.

## 9. Try it, in this order

1. `python3 …/seo-audits/denemeler/haritalar.py burnerproxy`: 19 pages, no problems.
2. `https://www.burnerproxy.com/pricing` ends at the address without www, `/fi/osta-proxy` and `/locations/germany` answer 404.
3. Sign up with a fresh address, sign out, ask for a new password, follow the link in the mail. It has to lead back here.
4. Top up $5 in crypto and $15 by card. Both have to come back to `burnerproxy.com/dashboard/balance`.
5. Open a line in each pool and send one request through it: `curl -x http://USER:PASS@HOST:PORT https://ifconfig.me/ip`.
   Look at the countries in the list builder of the mobile line: the ones with a * on `/locations` have to be missing there
   (`HOMES_ONLY` in `app/pages/locations/index.vue`).
6. Make an API key and run the two calls printed on the site with it (`API_OPEN` and `API_LIST` in `app/data/samples.ts`).
   They were checked against the backend's code, not run.
7. Dashboard, the receipt of that top-up: the seller on it is BurnerProxy with its web address. No page names a company.
8. `curl -sI -A crawl-log-test https://burnerproxy.com/ | grep -i x-crawl-log` answers `200`.
9. "Your IP right now" on the site shows your own address and country, and with a phone on mobile data another one.

## What stays off, and where the switch is

| Off | Switch |
|---|---|
| The pages in nine other languages (written on 6 December, older than the corrections of the 25th) | `app/data/launched.ts` |
| A page per country | nothing to switch: a country gets a page when somebody has written one for it |
| Google sign-in, Analytics, advertising tags, printed mail addresses | the variables of step 4 |

If the backend's own network is ever switched on (`NETWORK_ENABLED`), it keeps exit IPs per line for 90 days. `/what-we-keep`,
`/privacy-policy` and the home page say the opposite and have to change first.
