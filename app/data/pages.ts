/**
 * Every public English page by its address, with the day its text last changed.
 * Three readers: the cache rules (nuxt.config.ts), the sitemap
 * (server/routes/sitemap-list.xml.ts) and tests/public-pages.test.mjs, which
 * compares this list with the page files.
 * Move a date only when the text of that page changed: a date that is always
 * today teaches crawlers to ignore the field.
 */
export const PUBLIC_PAGES: Record<string, string> = {
  '/': '2026-12-28',
  '/rotating-residential-proxies': '2026-12-28',
  '/backconnect-proxies': '2026-12-28',
  '/4g-mobile-proxies': '2026-12-28',
  '/rotating-datacenter-proxies': '2026-12-28',
  '/buy-socks5-proxies': '2026-12-28',
  '/pricing': '2026-12-28',
  '/how-it-works': '2026-12-28',
  '/what-we-keep': '2026-12-26',
  '/crypto': '2026-12-28',
  '/locations': '2026-12-26',
  '/contact': '2026-12-25',
  '/curl-proxy': '2026-12-26',
  '/python-proxy': '2026-12-26',
  '/407-proxy-authentication-required': '2026-12-25',
  '/terms-of-service': '2026-12-26',
  '/privacy-policy': '2026-12-26',
  '/refund-policy': '2026-12-26',
  '/acceptable-use-policy': '2026-12-25',
}
