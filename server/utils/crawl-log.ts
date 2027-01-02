/**
 * Which addresses do Googlebot, Bing and the AI assistants ask for? Each of their requests is
 * reported to the address in CRAWL_REPORT_URL. Without that setting nothing is sent.
 * server/plugins/crawl-log.ts calls this for every request. People are never reported.
 *
 *  - The crawler does not wait: the report leaves after the answer has gone out.
 *  - If the collector is slow or away, a few reports are lost and the pages do not notice.
 *  - The IP goes along so that the collector can tell the real Googlebot from a fake one. It
 *    is not stored there.
 *
 * Check after a release: curl -sI -A crawl-log-test https://burnerproxy.com/ | grep -i x-crawl-log
 */
import type { IncomingMessage, ServerResponse } from 'node:http'

const SHOP = 'burnerproxy'
export const TEST_AGENT = 'crawl-log-test' // is told how the report went; nothing is stored

const CRAWLER = /[Gg]ooglebot|GoogleOther|Google-|-Google|[Bb]ingbot|BingPreview|adidxbot|msnbot|OAI-SearchBot|ChatGPT-User|GPTBot|PerplexityBot|Perplexity-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|meta-external|Applebot|Amazonbot|Bytespider|CCBot|YandexBot|YandexMobileBot|YandexImages|YandexRenderResourcesBot|DuckDuckBot|DuckAssistBot|Baiduspider|PetalBot|SeznamBot|crawl-log-test/
// Styles, code, pictures and what the scripts of a page ask for are no look at a page
const NOT_A_PAGE = /^\/(?:_nuxt|__nuxt|api|fonts)|\.(?:js|css|png|jpe?g|webp|svg|ico|woff2)$/
// A one-time link (new password) or the dashboard. Mail programs open such links under a crawler's
// name (Outlook: BingPreview), and what stands behind the "?" is somebody's token, so it stays here.
const PRIVATE = /^(?:\/[a-z]{2}(?:-[A-Z]{2})?)?\/(?:reset-password|dashboard|reseller)(?:\/|$)/

/** Is this a crawler looking at a page? The server also asks itself for pages (the 404 page): those have no visitor. */
export function isCrawl(req: IncomingMessage): boolean {
  return (req.method === 'GET' || req.method === 'HEAD') && !!req.socket?.remoteAddress
    && CRAWLER.test(req.headers['user-agent'] || '') && !NOT_A_PAGE.test((req.url || '/').split('?')[0]!)
}

/** One line of the report. `asked` is the address as it came in, `ms` how long the answer took. */
export function hitOf(req: IncomingMessage, res: ServerResponse, asked: string, ms: number) {
  const cut = asked.indexOf('?')
  const path = cut < 0 ? asked : asked.slice(0, cut)
  const host = String(req.headers.host || '').split(':')[0]!.toLowerCase()
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0]!.trim()
  return {
    // www. or the onrender.com name is not the page itself
    p: ((host === `${SHOP}.com` ? '' : `//${host}`) + path + (cut < 0 || PRIVATE.test(path) ? '' : asked.slice(cut))).slice(0, 300),
    s: res.statusCode,
    ua: String(req.headers['user-agent'] || '').slice(0, 400),
    ip: String(req.headers['cf-connecting-ip'] || '').trim() || forwarded || String(req.socket?.remoteAddress || '').replace(/^::ffff:/i, ''),
    ms,
    c: String(res.getHeader('content-type') || ''),
    x: /noindex/i.test(String(res.getHeader('x-robots-tag') || '')),
    t: Date.now() / 1000,
  }
}

let waiting = 0

/** Never throws. Returns what the collector answered, for the test agent. */
export async function report(hit: ReturnType<typeof hitOf>): Promise<string> {
  const collector = process.env.CRAWL_REPORT_URL
  if (!collector) return 'off'
  if (waiting >= 50) return 'left out, too many are waiting'
  waiting++
  try {
    const headers: Record<string, string> = { 'content-type': 'application/json' }
    if (process.env.CRAWL_KEY) headers['x-crawl-key'] = process.env.CRAWL_KEY // only if the collector asks for one
    const answer = await fetch(collector, {
      method: 'POST', headers, body: JSON.stringify({ site: SHOP, hits: [hit] }), signal: AbortSignal.timeout(8000),
    })
    return `${answer.status} ${(await answer.text()).replace(/[^\x20-\x7e]/g, '').slice(0, 200)}`
  } catch (error) {
    return `failed ${(error as Error)?.name || ''}`
  } finally {
    waiting--
  }
}
