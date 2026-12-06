/**
 * Native-language pages (pSEO schema), rendered at /<market>/<slug> by
 * app/pages/[market]/[slug].vue. BurnerProxy carries the Asia-Pacific
 * languages (owner's split of the language families, 2026-11-26): Vietnamese,
 * Japanese, Indonesian, Korean, Chinese (simplified and traditional), Thai,
 * Malay and Hindi. None of them is on the owner's QualProxy, MaskaProxy or
 * ProxyPal sites.
 *
 *  - Pages are written per language from the keyword research in
 *    seo-audits/new-sites/arastirma/burnerproxy-<lang>-plan.md (2026-12-06),
 *    natively for this site: never machine-copied from another of his sites.
 *  - Pages of the same `group` in different markets are each other's hreflang
 *    alternates; a group listed in GROUP_EN has an English x-default.
 *  - `tool: 'my-ip'` puts the "your IP right now" box under the lead (IP
 *    lookup and proxy check pages).
 *  - Every registered page goes into the sitemap automatically.
 * This file holds EVERY page of every language: only server code (the
 * sitemap, the hreflang links) and the checkers import it. The page view
 * loads one language at a time from intl-pages/<lang>.ts; markets and types
 * live in intl-markets.ts. Imports are relative so server routes can read it.
 */
import { GROUP_EN, findMarket, type IntlPage } from './intl-markets'
import { VI_PAGES } from './intl-pages/vi'
import { JA_PAGES } from './intl-pages/ja'
import { ID_PAGES } from './intl-pages/id'
import { KO_PAGES } from './intl-pages/ko'
import { ZH_PAGES } from './intl-pages/zh'
import { ZHTW_PAGES } from './intl-pages/zh-TW'
import { TH_PAGES } from './intl-pages/th'
import { MS_PAGES } from './intl-pages/ms'
import { HI_PAGES } from './intl-pages/hi'

export * from './intl-markets'

export const INTL_PAGES: IntlPage[] = [
  ...VI_PAGES, ...JA_PAGES, ...ID_PAGES, ...KO_PAGES, ...ZH_PAGES, ...ZHTW_PAGES, ...TH_PAGES, ...MS_PAGES, ...HI_PAGES,
]

export function findIntlPage(market: string, slug: string): IntlPage | undefined {
  return INTL_PAGES.find(p => p.market === market && p.slug === slug)
}
/** hreflang alternates of a page: every market's page of its group, plus English where it exists. */
export function alternatesOf(page: Pick<IntlPage, 'group'>): Array<{ hreflang: string; path: string }> {
  const out = INTL_PAGES.filter(p => p.group === page.group).map(p => ({ hreflang: findMarket(p.market)?.hreflang || p.market, path: `/${p.market}/${p.slug}` }))
  const en = GROUP_EN[page.group]
  if (en) out.push({ hreflang: 'en', path: en }, { hreflang: 'x-default', path: en })
  return out
}
