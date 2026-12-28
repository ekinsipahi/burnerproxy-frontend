/**
 * The address this request came from, for the "your IP right now" box
 * (components/MyIp.vue). Nothing is stored or logged here, and the answer is
 * never cached: it is the caller's own address. Cloudflare stands in front and
 * names the visitor (cf-connecting-ip) and the country (cf-ipcountry). Without
 * it Netlify does (x-nf-client-connection-ip, x-country), and on a computer at
 * home the connection itself is read.
 */
export default defineEventHandler((event) => {
  const h = getRequestHeaders(event)
  const ip = String(h['cf-connecting-ip'] || h['x-nf-client-connection-ip'] || String(h['x-forwarded-for'] || '').split(',')[0] || event.node.req.socket?.remoteAddress || '')
    .trim().replace(/^::ffff:/i, '')
  const country = String(h['cf-connecting-ip'] ? h['cf-ipcountry'] || '' : h['x-country'] || h['cf-ipcountry'] || '').trim().toUpperCase()
  setHeader(event, 'X-Robots-Tag', 'noindex')
  setHeader(event, 'Cache-Control', 'no-store')
  // XX: Cloudflare does not know the country
  return { ip: /^[0-9a-fA-F:.]{3,45}$/.test(ip) ? ip : '', country: /^[A-Z]{2}$/.test(country) && country !== 'XX' ? country : '' }
})
