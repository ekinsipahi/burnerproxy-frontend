/**
 * Sitemap for BurnerProxy: the public pages, listed by hand. Each entry has
 * the date its content last changed; update it when you change that page (a
 * date that is always "today" teaches crawlers to ignore the field).
 * Sign-in, sign-up and the dashboards are not listed.
 */
import { COUNTRIES } from '../../app/data/geo'
import { INTL_PAGES } from '../../app/data/intl'

const PAGES: Array<[string, string]> = [
  ['/', '2026-11-26'],
  ['/pricing', '2026-11-26'],
  ['/how-it-works', '2026-11-26'],
  ['/what-we-keep', '2026-11-26'],
  ['/crypto', '2026-11-26'],
  ['/contact', '2026-11-26'],
  ['/terms-of-service', '2026-11-26'],
  ['/privacy-policy', '2026-11-26'],
  ['/refund-policy', '2026-11-26'],
  ['/acceptable-use-policy', '2026-11-26'],
  ['/residential-proxies', '2026-11-26'],
  ['/mobile-proxies', '2026-11-26'],
  ['/datacenter-proxies', '2026-11-26'],
  ['/locations', '2026-11-26'],
  // Country pages stay out until they have their own copy (app/data/geo.ts, indexed: true).
]

export default defineEventHandler((event) => {
  const base = (process.env.NUXT_PUBLIC_SITE_URL || 'https://burnerproxy.com').replace(/\/$/, '')
  const pages: Array<[string, string]> = [
    ...PAGES,
    ...COUNTRIES.filter(c => c.indexed).map(c => [`/locations/${c.slug}`, '2026-11-26'] as [string, string]),
    ...INTL_PAGES.map(p => [`/${p.market}/${p.slug}`, '2026-11-26'] as [string, string]),
  ]
  const urls = pages
    .map(([path, changed]) => `  <url><loc>${base}${path}</loc><lastmod>${changed}</lastmod></url>`)
    .join('\n')
  setHeader(event, 'Content-Type', 'application/xml; charset=UTF-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
})
