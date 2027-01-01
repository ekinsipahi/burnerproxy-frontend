/**
 * Every page a stranger may read, with the day its text last changed: the
 * English pages from app/data/pages.ts, then the pages of each launched
 * language (app/data/launched.ts). A page that exists in several languages
 * names those versions as hreflang links, the same sets the pages print in
 * their head. Sign-in, sign-up and the dashboards are not listed.
 */
import { cleanAddress } from '../../app/data/address'
import { alternatesOf, GROUP_EN, INTL_PAGES } from '../../app/data/intl'
import { PUBLIC_PAGES } from '../../app/data/pages'
import { SITE } from '../../app/data/site'

/** The native texts were written on this day. */
const NATIVE_WRITTEN = '2026-12-06'

export default defineEventHandler((event) => {
  const base = cleanAddress(process.env.NUXT_PUBLIC_SITE_URL) || SITE.url
  const groupOf = (path: string) => Object.keys(GROUP_EN).find(group => GROUP_EN[group] === path) || ''
  const pages = [
    ...Object.entries(PUBLIC_PAGES).map(([path, changed]) => ({ path, changed, group: groupOf(path) })),
    ...INTL_PAGES.map(p => ({ path: `/${p.market}/${p.slug}`, changed: NATIVE_WRITTEN, group: p.group })),
  ]
  const urls = pages.map(({ path, changed, group }) => {
    const versions = alternatesOf({ group })
    const hreflang = new Set(versions.map(v => v.path)).size > 1
      ? versions.map(v => `<xhtml:link rel="alternate" hreflang="${v.hreflang}" href="${base}${v.path}"/>`).join('')
      : ''
    return `  <url><loc>${base}${path}</loc><lastmod>${changed}</lastmod>${hreflang}</url>`
  }).join('\n')
  setHeader(event, 'Content-Type', 'application/xml; charset=UTF-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`
})
