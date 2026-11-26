/**
 * Native-language pages (pSEO schema), rendered at /<market>/<slug> by
 * app/pages/[market]/[slug].vue. EMPTY on purpose: the owner splits the
 * language families across his three new sites, and this site's markets are
 * filled in after that decision. Copy is written natively for this site;
 * never machine-copied from another of his sites (the same text on several
 * domains reads as duplicate content).
 */
export interface IntlMarket {
  code: string          // URL segment, e.g. 'ru'
  name: string          // English name, e.g. 'Russian'
  nativeName: string    // e.g. 'Русский'
  dir: 'ltr' | 'rtl'
  hreflang: string      // e.g. 'ru'
  ui: { start: string; note: string; faqTitle: string }  // the few interface words on a native page
}
export interface IntlPage {
  market: string
  slug: string
  group: string         // pages that are translations of each other share a group
  title: string
  description: string
  h1: string
  lead: string
  sections: Array<{ h2: string; html: string }>
  faqs: Array<{ q: string; a: string }>
}

export const INTL_MARKETS: IntlMarket[] = []
export const INTL_PAGES: IntlPage[] = []

/** English page each group maps to (x-default); a group without one has no English twin. */
export const GROUP_EN: Record<string, string> = {
  residential: '/residential-proxies',
  mobile: '/mobile-proxies',
  datacenter: '/datacenter-proxies',
}

export function findMarket(code: string): IntlMarket | undefined {
  return INTL_MARKETS.find(m => m.code === code)
}
export function findIntlPage(market: string, slug: string): IntlPage | undefined {
  return INTL_PAGES.find(p => p.market === market && p.slug === slug)
}
export function alternatesOf(group: string): IntlPage[] {
  return INTL_PAGES.filter(p => p.group === group)
}
