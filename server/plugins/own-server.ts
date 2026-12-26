/**
 * What a page network would do for us and a server of our own has to do itself.
 *
 *  1. One copy of a public page for everybody. The server keeps each rendered page for an hour
 *     under its address, and "?utm_source=…" or "/pricing/" would each make another copy until the
 *     memory is full. The copy is the same anyway (app/plugins/shared-copy.server.ts), so it is
 *     kept under the plain address.
 *  2. The name Render gives the service (….onrender.com) shows the same pages as the domain.
 *     Search engines are told to leave that name alone. LAUNCH.md says where it is switched off.
 *  3. Render keeps its connections to us open and uses them again. Node hangs up after a few quiet
 *     seconds, and a request that arrives in that moment ends as "502". So Node waits longer.
 */
import { subscribe, unsubscribe } from 'node:diagnostics_channel'
import type { Server } from 'node:http'

export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('request', (event) => {
    if (getRouteRules(event).cache) event.node.req.originalUrl = event.path.split('?')[0]!.replace(/(.)\/+$/, '$1')
    if (/\.onrender\.com(:\d+)?$/i.test(event.node.req.headers.host || '')) event.node.res.setHeader('X-Robots-Tag', 'noindex')
  })

  const patience = (message: unknown) => {
    const { server } = message as { server: Server }
    server.keepAliveTimeout = 120_000
    server.headersTimeout = 125_000
    unsubscribe('http.server.request.start', patience)
  }
  subscribe('http.server.request.start', patience)
})
