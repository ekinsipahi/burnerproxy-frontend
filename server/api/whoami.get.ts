/**
 * The address this request came from, for the "your IP right now" box
 * (components/MyIp.vue). Nothing is stored or logged here, and the answer is
 * never cached: it is the caller's own address. Cloudflare stands in front of
 * Render and names the visitor (cf-connecting-ip) and the country
 * (cf-ipcountry). On a computer without it, the connection itself is read.
 */
export default defineEventHandler((event) => {
  const h = getRequestHeaders(event)
  const ip = String(h['cf-connecting-ip'] || String(h['x-forwarded-for'] || '').split(',')[0] || event.node.req.socket?.remoteAddress || '')
    .trim().replace(/^::ffff:/i, '')
  const country = String(h['cf-ipcountry'] || '').trim().toUpperCase()
  setHeader(event, 'X-Robots-Tag', 'noindex')
  setHeader(event, 'Cache-Control', 'no-store')
  // XX: Cloudflare does not know the country
  return { ip: /^[0-9a-fA-F:.]{3,45}$/.test(ip) ? ip : '', country: /^[A-Z]{2}$/.test(country) && country !== 'XX' ? country : '' }
})
