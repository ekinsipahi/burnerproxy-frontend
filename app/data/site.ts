/**
 * BurnerProxy: what the public pages may state as fact, in one place. A figure
 * that is not here does not go on a page.
 * Prices come from the pricing API when it answers (usePricing); the ladders
 * below are the fallback and must mirror the backend seed. Public pages show
 * the lowest step only ("from $0.99"), never "$1/GB".
 */
export const SITE = {
  name: 'BurnerProxy',
  /** Names what this site leaves in a browser (cookie, storage) and in downloaded files. */
  slug: 'burnerproxy',
  url: 'https://burnerproxy.com',
  wordmark: 'burnerproxy',
  tagline: 'Proxies for scripts, bots and people who would rather not leave their own IP behind.',
} as const

/** The two cookies of a signed-in browser (stores/auth.ts, useApi.ts, server/api/operator.get.ts). */
export const SESSION = { access: `${SITE.slug}_access`, refresh: `${SITE.slug}_refresh` } as const

export const FACTS = {
  /** The residential pool. */
  pool: '26M+',
  countries: '180+',
  minCrypto: 5,
  minCard: 15,
  firstTopUpBonusPct: 10,
  referralPct: 10,
  /** How long a residential line can hold one IP. Mobile and datacenter have hold times of their own (POOLS). */
  stickyMinMinutes: 1,
  stickyMaxMinutes: 120,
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
  dir: string                   // shown like a directory name: residential/
  what: string                  // one line: what the IPs are
  summary: string               // one or two sentences for cards
  hold: string                  // how long one IP can be kept in this pool
  rows: Array<[string, string]> // key / value facts
}

const PROTOCOLS: [string, string] = ['protocols', 'HTTP(S) and SOCKS5']

export const POOLS: Pool[] = [
  {
    slug: 'residential',
    name: 'Residential',
    dir: 'residential/',
    what: 'home internet lines',
    summary: 'IPs that home internet providers hand out. The site sees a household in the country you picked, not a server.',
    hold: `${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, while that home stays online`,
    rows: [
      ['good for', 'logins, carts, pages that differ by country'],
      ['targeting', 'country, often city'],
      ['one IP', `new per connection, or held ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} min`],
      PROTOCOLS,
    ],
  },
  {
    slug: 'mobile',
    name: 'Mobile 4G/5G',
    dir: 'mobile/',
    what: '4G and 5G carriers',
    summary: 'IPs that belong to phone carriers. An app or a social platform sees the kind of connection it sees all day.',
    hold: 'about a minute, then it moves on by itself',
    rows: [
      ['good for', 'apps, phone emulators, social platforms'],
      ['targeting', 'country, often city'],
      ['one IP', 'new per connection, or held about a minute'],
      PROTOCOLS,
    ],
  },
  {
    slug: 'datacenter',
    name: 'Datacenter',
    dir: 'datacenter/',
    what: 'server IPs',
    summary: 'IPs of hosting companies, easy to tell from a household. The lowest price per GB, for sites that answer servers too.',
    hold: 'about 10 minutes, a fixed window',
    rows: [
      ['good for', 'big jobs on sites that answer servers'],
      ['targeting', 'country'],
      ['one IP', 'new per connection, or held about 10 min'],
      PROTOCOLS,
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

export interface Entry { key: string; label: string; short: string; detail: string }

/**
 * What an account leaves with us. The home page and /what-we-keep print this
 * same list, and every line has to stay on it: without one of them the page
 * would claim more privacy than there is.
 */
export const KEPT: Entry[] = [
  { key: 'email', label: 'Your email', short: 'it is your login', detail: 'You sign in with it, and a new password is sent to it. Use one you can open.' },
  { key: 'gigabytes', label: 'Gigabytes per line', short: 'it is the bill', detail: 'Every line has a counter with a total for each day. That count times your rate is what leaves the wallet.' },
  { key: 'top_ups', label: 'Top-ups', short: 'amount, date and method', detail: 'So that the balance can be explained later. The payment company’s reference number stays with it.' },
  { key: 'your_ips', label: 'IPs you came from', short: 'sign-up, sign-in, last use', detail: 'The address you had when you made the account, when you last signed in and when you last used the dashboard. A card top-up also keeps the one it was started from. They are there against stolen accounts and stolen cards.' },
  { key: 'messages', label: 'Tickets and chat', short: 'what you write to us', detail: 'A ticket keeps its whole thread, and so does the chat in the dashboard. Leave passwords out of both.' },
]
export const NOT_KEPT: Entry[] = [
  { key: 'sites', label: 'Sites you open', short: 'not recorded', detail: 'We keep no list of the addresses your traffic goes to.' },
  { key: 'content', label: 'What you send', short: 'not recorded', detail: 'Requests, answers, form fields, files: nothing of it is stored here.' },
  { key: 'id', label: 'ID and phone number', short: 'never asked for', detail: 'There is no verification step waiting at a higher amount. We do not have one.' },
]

export const usd = (n: number) => `$${n.toFixed(2)}`

/** Residential IPs by country, the eight largest, in millions (data/geo.ts, rounded). */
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
