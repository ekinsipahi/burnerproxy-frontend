/** Reports what crawlers ask for (server/utils/crawl-log.ts says what, and to whom). A person's request passes through untouched. */
import { TEST_AGENT, hitOf, isCrawl, report } from '../utils/crawl-log'

export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('request', (event) => {
    const { req, res } = event.node
    if (!isCrawl(req)) return
    const started = Date.now()
    const asked = req.url || '/'
    if (String(req.headers['user-agent']).includes(TEST_AGENT)) event.context.crawlTest = () => report(hitOf(req, res, asked, Date.now() - started))
    else res.once('finish', () => { void report(hitOf(req, res, asked, Date.now() - started)) })
  })
  // The test agent does wait, and reads the collector's answer in a header
  nitro.hooks.hook('beforeResponse', async (event) => {
    if (event.context.crawlTest) event.node.res.setHeader('x-crawl-log', await event.context.crawlTest())
  })
})
