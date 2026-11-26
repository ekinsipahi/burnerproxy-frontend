/**
 * BurnerProxy: the facts the public pages are allowed to state, in one place.
 * Prices on the pages come from the pricing API when it answers (usePricing);
 * the ladders below are the fallback and must mirror the backend seed.
 * Never write "$1/GB": prices are always shown like $0.99 or $1.79.
 */
export const SITE = {
  name: 'BurnerProxy',
  wordmark: 'burnerproxy',
  tagline: 'Rotating proxies for people who would rather not leave their own IP behind.',
  /** This site's Trustpilot profile: the dashboard's $2 review-reward box (the
   *  same offer as ipsterr's, owner decision 2026-11-26) and the footer link. */
  trustpilot: 'https://www.trustpilot.com/review/burnerproxy.com',
} as const

export const FACTS = {
  pool: '26M+',
  countries: '180+',
  uptime: '99.9%',
  minCrypto: 5,
  minCard: 15,
  firstTopUpBonusPct: 10,
  referralPct: 10,
  stickyMinMinutes: 1,
  stickyMaxMinutes: 120,
  httpPort: 8989,
  socksPort: 1080,
} as const

export type PoolSlug = 'residential' | 'mobile' | 'datacenter'

/** [biggest single top-up in USD, price per GB]. The first row is the entry rate. */
export const LADDERS: Record<PoolSlug, Array<[number, number]>> = {
  residential: [[0, 1.79], [50, 1.59], [250, 1.39], [1000, 1.19], [2000, 0.99]],
  mobile: [[0, 3.99], [50, 3.59], [250, 3.19], [1000, 2.89], [2000, 2.75], [3500, 2.62], [5000, 2.49]],
  datacenter: [[0, 0.99], [50, 0.89], [250, 0.79], [1000, 0.69], [2000, 0.66], [3500, 0.63], [5000, 0.59]],
}

export interface Pool {
  slug: PoolSlug
  name: string
  dir: string                 // shown like a directory name: residential/
  what: string                // one line: what the IPs are
  summary: string             // one sentence for cards
  rows: Array<[string, string]> // key / value facts
}

export const POOLS: Pool[] = [
  {
    slug: 'residential',
    name: 'Residential',
    dir: 'residential/',
    what: 'real home connections',
    summary: 'IPs on real home internet lines. A site sees an ordinary visitor from the country you picked, not a server.',
    rows: [
      ['sessions', 'rotating · sticky 1–120 min'],
      ['targeting', 'country, often city'],
      ['protocols', 'HTTP(S) · SOCKS5'],
      ['threads', 'unlimited'],
    ],
  },
  {
    slug: 'mobile',
    name: 'Mobile 4G/5G',
    dir: 'mobile/',
    what: 'real 4G and 5G carriers',
    summary: 'IPs that belong to phone carriers. Apps and social platforms see the kind of connection they see all day.',
    rows: [
      ['good for', 'apps and social platforms'],
      ['targeting', 'country'],
      ['protocols', 'HTTP(S) · SOCKS5'],
      ['threads', 'unlimited'],
    ],
  },
  {
    slug: 'datacenter',
    name: 'Datacenter',
    dir: 'datacenter/',
    what: 'server IPs, lowest price',
    summary: 'IPs in datacenters. The least disguise and the lowest price per GB, for sites that do not care who is asking.',
    rows: [
      ['good for', 'big jobs, high volume'],
      ['targeting', 'country'],
      ['protocols', 'HTTP(S) · SOCKS5'],
      ['threads', 'unlimited'],
    ],
  },
]

export interface Coin { slug: string; name: string; ticker: string; note?: string }

/** What the hosted crypto checkout accepts. `slug` is a CoinIcon key. */
export const COINS: Coin[] = [
  { slug: 'bitcoin', name: 'Bitcoin', ticker: 'BTC' },
  { slug: 'monero', name: 'Monero', ticker: 'XMR' },
  { slug: 'usdt', name: 'Tether', ticker: 'USDT', note: 'TRC20 or ERC20' },
  { slug: 'ethereum', name: 'Ethereum', ticker: 'ETH' },
  { slug: 'litecoin', name: 'Litecoin', ticker: 'LTC' },
  { slug: 'usdc', name: 'USD Coin', ticker: 'USDC' },
  { slug: 'solana', name: 'Solana', ticker: 'SOL' },
]

/** What we keep and what we do not, word for word the same on every page. */
export const RECORDS: Array<{ key: string; label: string; kept: boolean; value: string }> = [
  { key: 'email', label: 'Email address', kept: true, value: 'kept · it is your login' },
  { key: 'gb_used', label: 'Gigabytes used', kept: true, value: 'kept · it is how we bill' },
  { key: 'payments', label: 'Top-ups', kept: true, value: 'kept · amount, date and method' },
  { key: 'sites_you_visit', label: 'Sites you visit', kept: false, value: 'not recorded' },
  { key: 'id_documents', label: 'ID documents', kept: false, value: 'never asked for' },
]

export const usd = (n: number) => `$${n.toFixed(2)}`
export const topUp = (n: number) => (n === 0 ? 'any top-up' : `$${n.toLocaleString('en-US')}+`)

/**
 * Residential IPs by country, the eight largest. Counts as reported for the
 * pool, in millions, rounded to one decimal. Update together with the pool.
 */
export const TOP_COUNTRIES: Array<{ code: string; name: string; millions: number }> = [
  { code: 'US', name: 'United States', millions: 3.4 },
  { code: 'GB', name: 'United Kingdom', millions: 1.9 },
  { code: 'FR', name: 'France', millions: 1.8 },
  { code: 'ID', name: 'Indonesia', millions: 1.6 },
  { code: 'MY', name: 'Malaysia', millions: 1.2 },
  { code: 'BR', name: 'Brazil', millions: 1.2 },
  { code: 'CA', name: 'Canada', millions: 1.1 },
  { code: 'IN', name: 'India', millions: 1.0 },
]

/** The questions asked first, shown on the home page as a manual page. */
export const HOME_FAQS: Array<{ q: string; a: string }> = [
  { q: 'Do you ask for ID?', a: 'No. You sign up with an email address and that is the whole form. There is no KYC step, whatever the size of your top-up.' },
  { q: 'What do you log?', a: 'We count the gigabytes each line uses, because that is how billing works. We do not record the sites you visit or what you send to them.' },
  { q: 'Rotating or sticky?', a: 'Rotating gives every request a new exit IP. Sticky keeps one IP for 1 to 120 minutes on residential, which is what a login or a checkout needs.' },
  { q: 'Does my credit expire?', a: 'No. Credit stays in your wallet until you use it. There is no subscription and nothing renews on its own.' },
  { q: 'Which protocols work?', a: 'HTTP, HTTPS and SOCKS5, with a username and a password. There is no IP allowlist mode.' },
  { q: 'Is this a VPN?', a: 'No. A proxy handles the tool you point at it: a browser profile, a scraper, a script. You decide what goes through it and which country it leaves from.' },
  { q: 'How do I reach support?', a: 'Through the ticket system in your dashboard. Open a ticket, a person answers it, and the whole exchange stays in that one thread.' },
]

/** What the service is and is not: the "about" of the site, in two lists. */
export const IS_LIST = [
  'A pool of 26M+ exit IPs that you rent by the gigabyte.',
  'Three kinds of IP: home connections, phone carriers, datacenters.',
  'Prepaid: a wallet, no subscription, credit that never expires.',
  'Paid in crypto, or by card, with an email as the only thing you tell us.',
]
export const IS_NOT_LIST = [
  'Not a VPN. It carries the tool you point at it, not your whole device.',
  'Not a cloak. Your browser fingerprint and your logins stay yours.',
  'Not a free trial. The way to try it is a $5 top-up.',
  'Not a way around the acceptable-use policy. That still applies.',
]
