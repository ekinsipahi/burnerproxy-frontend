/**
 * /llms.txt: what this shop is and where to read what, as plain text for the
 * AI assistants that ask for this address. The facts come from data/site.ts.
 * tests/public-pages.test.mjs checks that every public page is on the list.
 */
import { MONEY_PAGES } from '../../app/data/money'
import { COINS, FACTS, KEPT, LADDERS, NOT_KEPT, POOLS, SITE, usd } from '../../app/data/site'

const PAGES: Array<[path: string, name: string, line: string]> = [
  ['/', 'Home', 'What is yours and what is shared, how a line rotates, the pools with prices, the API in short'],
  ['/pricing', 'Pricing', 'Three rates per GB, what a gigabyte is enough for, how the rate falls'],
  ['/locations', 'Locations', 'Countries by region, with the number of residential IPs in each'],
  ['/how-it-works', 'How it works', 'From sign-up to a working line, and the format of the proxy address'],
  ['/crypto', 'Pay in crypto', 'Coins and networks, a top-up step by step, what can go wrong'],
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

export default defineEventHandler((event) => {
  const base = (process.env.NUXT_PUBLIC_SITE_URL || SITE.url).replace(/\/$/, '')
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
      return `- [${p.name}](${base}/${MONEY_PAGES.find(m => m.pool === p.slug)!.slug}): ${p.what}, from ${from} per GB. One IP can be held ${p.hold}.`
    }),
    '',
    '## Good to know',
    '',
    '- The prices above are the lowest step. The biggest single top-up decides the rate, and the rate does not go back up.',
    `- Smallest top-up $${FACTS.minCrypto} in crypto (${COINS.map(c => c.ticker).join(', ')}) and $${FACTS.minCard} by card. ${FACTS.firstTopUpBonusPct}% extra credit with the first one. No subscription, credit does not expire.`,
    `- ${FACTS.pool} residential IPs, ${FACTS.countries} countries. HTTP, HTTPS and SOCKS5 with username and password, IPv4 exits, no IP allowlist.`,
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
