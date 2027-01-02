/**
 * /llms.txt: what this shop is and where to read what, as plain text for the
 * AI assistants that ask for this address. The facts come from data/site.ts.
 * tests/public-pages.test.mjs checks that every public page is on the list.
 */
import { cleanAddress } from '../../app/data/address'
import { productOf, PRODUCTS } from '../../app/data/products'
import { COINS, FACTS, KEPT, LADDERS, NOT_KEPT, POOLS, SITE, usd } from '../../app/data/site'

const PAGES: Array<[path: string, name: string, line: string]> = [
  ['/', 'Home', 'What a private proxy service is here: which part is yours and which is shared, what it costs, how to buy, and how to judge any proxy provider'],
  ['/pricing', 'Pricing', 'The rotating proxy price per GB in three pools, what 5, 10, 50 and 100 GB come to, when a cheap proxy turns expensive, prices per IP, per month and per GB side by side, what a job costs'],
  ['/locations', 'Countries', 'One rate in every country, what does change with the country, and the home IPs in each'],
  ['/how-it-works', 'How to buy proxies', 'Five steps from an email to a working line, and the formats a proxy address comes in'],
  ['/crypto', 'Pay with crypto or a card', 'Seven coins and their networks, a top-up step by step, what can go wrong, and the card page, with PayPal where Stripe offers it'],
  ['/what-we-keep', 'What we keep', 'Every record an account leaves here, and what a proxy does not hide'],
  ['/contact', 'Contact', 'Tickets, answered by a person'],
  ['/curl-proxy', 'curl through a proxy', 'Flags, the login, SOCKS5, environment variables, exit codes'],
  ['/python-proxy', 'Python through a proxy', 'requests, httpx, aiohttp, Playwright and Selenium with working code'],
  ['/407-proxy-authentication-required', 'Error 407', 'Why a proxy asks for the login again, and the fix for each tool'],
  ['/terms-of-service', 'Terms of service', 'The contract'],
  ['/privacy-policy', 'Privacy policy', 'Records, reasons, recipients, how long they stay'],
  ['/refund-policy', 'Refund policy', 'Credit you have not used, for 14 days after a top-up'],
  ['/acceptable-use-policy', 'Acceptable use', 'What may not run through a line'],
]

/** The product pages that stand for all three pools, one line each. */
const ALL_POOLS: Record<string, string> = {
  'backconnect-proxies': 'One address with a pool behind it. Every new connection leaves from another IP, an open connection keeps the one it has.',
  'buy-socks5-proxies': 'SOCKS5 with username and password on the same lines, at the same price as HTTP, for programs that do not speak HTTP.',
}

export default defineEventHandler((event) => {
  const base = cleanAddress(process.env.NUXT_PUBLIC_SITE_URL) || SITE.url
  const list = (rows: Array<{ label: string; short: string }>) => rows.map(r => `${r.label} (${r.short})`).join('; ')
  setHeader(event, 'Content-Type', 'text/plain; charset=UTF-8')
  return [
    `# ${SITE.name}`,
    '',
    '> Rotating proxies for scripts, bots and browsers. The login belongs to one customer, the exit IPs are shared and change with every new connection. Prepaid, counted by the gigabyte.',
    '',
    '## Pools',
    '',
    ...POOLS.map((p) => {
      const from = usd(Math.min(...LADDERS[p.slug].map(([, price]) => price)))
      const page = productOf(p.slug)
      return `- [${page.name}](${base}/${page.slug}): ${p.what}, from ${from} per GB. One IP can be held ${p.hold}.`
    }),
    '',
    '## Every pool',
    '',
    ...PRODUCTS.filter(p => p.pools.length > 1).map(p => `- [${p.name}](${base}/${p.slug}): ${ALL_POOLS[p.slug]}`),
    '',
    '## Good to know',
    '',
    '- The prices above are the lowest step. The biggest single top-up decides the rate, and a step once reached stays. After one top-up of $1,000 or more, everything paid in counts together.',
    `- Smallest top-up $${FACTS.minCrypto} in crypto (${COINS.map(c => c.ticker).join(', ')}) and $${FACTS.minCard} by card. ${FACTS.firstTopUpBonusPct}% extra credit with the first one. No subscription, credit does not expire.`,
    `- ${FACTS.pool} residential IPs, ${FACTS.countries} countries. HTTP, HTTPS and SOCKS5 with username and password, IPv4 exits, no IP allowlist.`,
    '- A datacenter line has a ceiling on connections open at the same time. For more than about 100 on one line, ask before a top-up.',
    '- Not sold: an IP for one customer alone (static, dedicated, ISP), IPv6, flat-rate plans, trials.',
    `- Kept about an account: ${list(KEPT)}.`,
    `- Not kept: ${list(NOT_KEPT)}.`,
    '- A proxy changes the IP a site sees. The browser, the device and the account stay what they are.',
    '',
    '## Pages',
    '',
    ...PAGES.map(([path, name, line]) => `- [${name}](${base}${path}): ${line}`),
    '',
  ].join('\n')
})
