/**
 * Native-language pages, rendered at /<market>/<slug> by
 * app/pages/[market]/[slug].vue. Finnish, Norwegian (Bokmål), Danish,
 * Lithuanian, Latvian, Slovak, Croatian, Slovenian and Albanian are written
 * (2026-12-06). Which of them are served is decided in data/launched.ts, and
 * everything below hands out served pages only.
 *
 *  - Pages are written natively for this site, from the searches people make
 *    in that language.
 *  - Pages of the same `group` in different markets are each other's hreflang
 *    alternates; a group listed in GROUP_EN has an English x-default.
 *  - `tool: 'my-ip'` puts the "your IP right now" box under the lead (IP
 *    lookup and proxy check pages).
 *  - Every served page goes into the sitemap automatically.
 * This file holds EVERY page of every language: only server code (the
 * sitemap, the hreflang links) and the checkers import it. The page view
 * loads one language at a time from intl-pages/<lang>.ts; markets and types
 * live in intl-markets.ts. Imports are relative so server routes can read it.
 */
import { LAUNCHED_MARKETS } from './launched'
import { GROUP_EN, findMarket, type IntlPage } from './intl-markets'
import { FI_PAGES } from './intl-pages/fi'
import { NO_PAGES } from './intl-pages/no'
import { DA_PAGES } from './intl-pages/da'
import { LT_PAGES } from './intl-pages/lt'
import { LV_PAGES } from './intl-pages/lv'
import { SK_PAGES } from './intl-pages/sk'
import { HR_PAGES } from './intl-pages/hr'
import { SL_PAGES } from './intl-pages/sl'
import { SQ_PAGES } from './intl-pages/sq'

export * from './intl-markets'

const WRITTEN_PAGES: IntlPage[] = [
  ...FI_PAGES, ...NO_PAGES, ...DA_PAGES, ...LT_PAGES, ...LV_PAGES, ...SK_PAGES, ...HR_PAGES, ...SL_PAGES, ...SQ_PAGES,
]

/** The pages that are served. */
export const INTL_PAGES: IntlPage[] = WRITTEN_PAGES.filter(p => LAUNCHED_MARKETS.includes(p.market))

/** hreflang alternates of a page: every served page of its group, plus English where it exists. None while English stands alone. */
export function alternatesOf(page: Pick<IntlPage, 'group'>): Array<{ hreflang: string; path: string }> {
  const out = INTL_PAGES.filter(p => p.group === page.group).map(p => ({ hreflang: findMarket(p.market)?.hreflang || p.market, path: `/${p.market}/${p.slug}` }))
  const en = GROUP_EN[page.group]
  if (en && out.length) out.push({ hreflang: 'en', path: en }, { hreflang: 'x-default', path: en })
  return out
}
