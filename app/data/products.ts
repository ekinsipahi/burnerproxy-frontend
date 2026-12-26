/**
 * The five product pages, light: menu, footer, home page, price browser, 404
 * page and llms.txt read this list. Its order is the order of MONEY_PAGES
 * (tests/public-pages.test.mjs compares the two). What the pages say stands in money.ts, and
 * only app/pages/[slug].vue loads that, so no other page carries their text.
 * `pools` are the pools whose price a page shows: the backconnect and the SOCKS5
 * page stand for all three.
 */
import type { PoolSlug } from './site'

export interface Product {
  slug: string
  pools: PoolSlug[]
  name: string // link text
  dir: string  // shown like a directory name: residential/
  what: string // one short line under it
}

export const PRODUCTS: Product[] = [
  { slug: 'rotating-residential-proxies', pools: ['residential'], name: 'Rotating residential proxies', dir: 'residential/', what: 'home internet lines' },
  { slug: 'backconnect-proxies', pools: ['residential', 'mobile', 'datacenter'], name: 'Backconnect proxies', dir: 'backconnect/', what: 'one address, many exits' },
  { slug: '4g-mobile-proxies', pools: ['mobile'], name: '4G mobile proxies', dir: 'mobile/', what: '4G and 5G carriers' },
  { slug: 'rotating-datacenter-proxies', pools: ['datacenter'], name: 'Rotating datacenter proxies', dir: 'datacenter/', what: 'server IPs, the lowest rate' },
  { slug: 'buy-socks5-proxies', pools: ['residential', 'mobile', 'datacenter'], name: 'SOCKS5 proxies', dir: 'socks5/', what: 'for programs that speak it' },
]

/** The page of one pool, for links next to its price. */
export const productOf = (pool: PoolSlug): Product => PRODUCTS.find(p => p.pools.length === 1 && p.pools[0] === pool)!
