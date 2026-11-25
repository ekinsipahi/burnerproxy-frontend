/**
 * Sitemap for BurnerProxy: the public pages, listed by hand. Each entry has
 * the date its content last changed; update it when you change that page (a
 * date that is always "today" teaches crawlers to ignore the field).
 * Sign-in, sign-up and the dashboards are not listed.
 */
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
]

export default defineEventHandler((event) => {
  const base = (process.env.NUXT_PUBLIC_SITE_URL || 'https://burnerproxy.com').replace(/\/$/, '')
  const urls = PAGES
    .map(([path, changed]) => `  <url><loc>${base}${path}</loc><lastmod>${changed}</lastmod></url>`)
    .join('\n')
  setHeader(event, 'Content-Type', 'application/xml; charset=UTF-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
})
