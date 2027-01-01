// The list of public pages (app/data/pages.ts) against everything that has to agree with it: the page files, the
// sitemap, the cache rules, robots.txt, llms.txt, the links in header and footer. And what no page may carry.
//   node tests/public-pages.test.mjs      (Node 22.18 or newer, no packages)
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { registerHooks } from 'node:module'

// The data files name each other without ".ts", as Nuxt allows. Node has to be told.
registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context)
    } catch (error) {
      if (error.code !== 'ERR_MODULE_NOT_FOUND' || !/^\.{1,2}\//.test(specifier)) throw error
      return nextResolve(`${specifier}.ts`, context)
    }
  },
})
// What Nuxt and its server hand to these files
Object.assign(globalThis, { defineNuxtConfig: config => config, defineEventHandler: handler => handler, setHeader: (event, name, value) => { event[name] = value } })
delete process.env.NUXT_PUBLIC_SITE_URL

const { GUIDES } = await import('../app/data/guides.ts')
const { INTL_PAGES } = await import('../app/data/intl.ts')
const { LAUNCHED_MARKETS } = await import('../app/data/launched.ts')
const { MONEY_PAGES } = await import('../app/data/money.ts')
const { PUBLIC_PAGES } = await import('../app/data/pages.ts')
const { PRODUCTS } = await import('../app/data/products.ts')
const { SITE } = await import('../app/data/site.ts')
const { routeRules } = (await import('../nuxt.config.ts')).default
const serve = async (route) => { const event = {}; return { body: (await import(`../server/routes/${route}.ts`)).default(event), type: event['Content-Type'] } }
const sorted = list => [...list].sort()
const read = file => fs.readFileSync(file, 'utf8')
const code = file => read(file).replace(/(^|\s)\/\/.*$/gm, '$1').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, '') // without the comments
const files = (folder, ending) => fs.readdirSync(folder, { recursive: true }).map(name => `${folder}/${name}`.replaceAll('\\', '/')).filter(name => ending.test(name))

// One list, one page file for each address: the page files that are not sign-in pages, and the product pages
const SIGN_IN = ['login', 'register', 'forgot-password', 'reset-password']
const single = fs.readdirSync('app/pages').filter(name => name.endsWith('.vue') && !name.startsWith('[')).map(name => name.slice(0, -4)).filter(name => !SIGN_IN.includes(name))
const every = Object.keys(PUBLIC_PAGES)
const fileOf = { '/locations': 'app/pages/locations/index.vue', ...Object.fromEntries(single.map(name => [name === 'index' ? '/' : `/${name}`, `app/pages/${name}.vue`])) }
assert.deepEqual(sorted(every), sorted([...Object.keys(fileOf), ...MONEY_PAGES.map(m => `/${m.slug}`)]), 'data/pages.ts and the page files name the same pages')
const today = new Date().toISOString().slice(0, 10)
for (const [path, day] of Object.entries(PUBLIC_PAGES)) assert.ok(/^20\d\d-[01]\d-[0-3]\d$/.test(day) && day <= today, `${path}: ${day}`)

// The product pages stand in two files: their text in money.ts, their name, menu row and pools in products.ts, which every page loads
assert.deepEqual(PRODUCTS.map(p => p.slug), MONEY_PAGES.map(m => m.slug), 'products.ts and money.ts name the same pages in the same order')
for (const m of MONEY_PAGES) if (m.pool) assert.deepEqual(PRODUCTS.find(p => p.slug === m.slug).pools, [m.pool], `/${m.slug} stands for one pool`)

// A country has no page of its own: the only file below /locations answers 404
assert.deepEqual(sorted(fs.readdirSync('app/pages/locations')), ['[country].vue', 'index.vue'])
assert.match(code('app/pages/locations/[country].vue'), /throw createError\(\{ statusCode: 404/)

// English only: no other language is served, listed or linked. The day a language is opened, this line goes and the sitemap check below covers it
assert.deepEqual([LAUNCHED_MARKETS, INTL_PAGES], [[], []], 'app/data/launched.ts says which languages are open')

// The sitemap: one address, one list behind it, every page once, with its own date, and hreflang only where there are versions
const base = SITE.url
const index = await serve('sitemap.xml'), list = await serve('sitemap-list.xml')
assert.deepEqual(index.body.match(/<loc>[^<]+<\/loc>/g), [`<loc>${base}/sitemap-list.xml</loc>`])
// The same when the host's settings hold the address with a backslash before the colon
process.env.NUXT_PUBLIC_SITE_URL = `${base.replace(':', '\\:')}/`
assert.deepEqual([(await serve('sitemap.xml')).body, (await serve('sitemap-list.xml')).body], [index.body, list.body])
const asPasted = (await import('../nuxt.config.ts?pasted')).default
assert.deepEqual([asPasted.runtimeConfig.public.siteUrl, asPasted.i18n.baseUrl], [base, base])
delete process.env.NUXT_PUBLIC_SITE_URL
assert.match(index.type, /xml/)
assert.match(list.type, /xml/)
const urls = [...list.body.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>(.*)<\/url>/g)].map(([, loc, day, links]) => [loc.slice(base.length), day, links])
assert.equal(urls.length, list.body.match(/<url>/g).length, 'every entry was read')
assert.deepEqual(urls, every.map(path => [path, PUBLIC_PAGES[path], '']))
assert.deepEqual(read('public/robots.txt').match(/^Sitemap:.*$/gm), [`Sitemap: ${base}/sitemap.xml`])
assert.ok(!/^Disallow: \/$/m.test(read('public/robots.txt')))
assert.equal(JSON.parse(read('public/site.webmanifest')).name, SITE.name)
const llms = (await serve('llms.txt')).body
for (const path of every) assert.ok(llms.includes(`(${base}${path})`), `${path} is not in llms.txt`)

// Each page is kept as one copy, by name. Nothing behind a login is, and no address is sent with a noindex header
for (const path of [...every, '/llms.txt']) assert.equal(routeRules[path]?.swr, 3600, `${path} has no cache rule`)
assert.deepEqual(sorted(Object.keys(routeRules)), sorted([...every, '/**', '/fonts/**', '/llms.txt', '/reset-password']))
assert.deepEqual(routeRules['/'], { swr: 3600 })
assert.deepEqual(sorted(Object.keys(routeRules['/**'].headers)), ['Content-Security-Policy', 'Permissions-Policy', 'Referrer-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options'])
assert.ok(!/noindex/i.test(JSON.stringify(routeRules)))

// Nor does a page say it itself: "noindex" stands in the sign-in pages and in the error page only
const sources = files('app', /\.(vue|ts)$/)
assert.deepEqual(sorted(sources.filter(file => /noindex/i.test(code(file)))), sorted(['app/error.vue', ...SIGN_IN.map(name => `app/pages/${name}.vue`)]))

// Every page is one click away from every other: header or footer names it, and both carry all the product pages
const frames = ['app/components/SiteHeader.vue', 'app/components/SiteFooter.vue'].map(code), frame = frames.join('\n')
for (const source of frames) assert.match(source, /\bin PRODUCTS\b|\bPRODUCTS\.map\(/, 'header and footer list the product pages')
const linked = new Set(['/', ...GUIDES.map(g => g.to), ...PRODUCTS.map(p => `/${p.slug}`), ...[...frame.matchAll(/'(\/[a-z0-9-]*)'/g)].map(([, path]) => path)])
assert.deepEqual(every.filter(path => !linked.has(path)), [], 'pages that neither header nor footer links')

// Titles, descriptions and headings: each page has them, no two pages share one
const seo = (source, field) => (source.match(new RegExp(`\\n  ${field}: (?:\\(\\) => )?(['"\`])(.+?)\\1,\\n`)) || source.match(new RegExp(`\\nconst ${field} = (['"])(.+?)\\1\\n`)))?.[2]
const heading = source => (source.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || source.match(/<template #title>([\s\S]*?)<\/template>/) || source.match(/headline="([^"]+)"/))?.[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const heads = every.map((path) => {
  const money = MONEY_PAGES.find(m => `/${m.slug}` === path)
  if (money) return { path, title: money.title, description: money.description, h1: money.h1 }
  const source = code(fileOf[path])
  return { path, title: seo(source, 'title'), description: seo(source, 'description'), h1: heading(source) }
})
for (const field of ['title', 'description', 'h1']) {
  assert.deepEqual(heads.filter(h => !h[field]).map(h => h.path), [], `no ${field}`)
  assert.equal(new Set(heads.map(h => h[field].toLowerCase())).size, heads.length, `two pages share a ${field}`)
}
for (const h of heads) assert.ok(h.title.endsWith(` | ${SITE.name}`) && h.title.replace(/\$\{[^}]+\}/g, '00').length <= 70, `${h.path}: ${h.title}`)

// What a visitor types into a start prompt never goes into an address: Analytics and the server's logs would read it there
for (const file of sources) assert.ok(!/query\.email|query: [^\n]*\bemail\b|[?&]email=/.test(code(file)), `${file} puts an email into an address`)
// Pressed before the script has loaded, a form is sent by the browser itself, with every field that has a name in the address
for (const file of ['app/components/EmailStart.vue', 'app/components/AuthField.vue', ...SIGN_IN.map(name => `app/pages/${name}.vue`)]) assert.ok(!/<(input|AuthField)\s[^>]*\s:?name=/.test(code(file)), `${file} names a field of a form`)

// This shop stands alone: no other shop is named anywhere, and the public text makes no promise the lines cannot keep
const OTHERS = /ipsterr|proxysterr|maskaproxy|qualproxy|proxypal|cozyproxy|haulproxy|basketproxy|labelproxy/i
for (const file of [...sources, ...files('server', /\.ts$/), ...files('i18n', /\.json$/), 'nuxt.config.ts', 'public/robots.txt', 'public/site.webmanifest']) {
  assert.ok(!OTHERS.test(read(file)), `${file} names another shop`)
}
const PROMISES = /\b(guaranteed?|undetectable|unblockable|never blocked|ban[- ]proof|zero[- ]logs?|uptime|24\/7|clean ips?)\b/i
// Words buyers type. A page may ask about them and answer; it may not say them of this shop, and "unlimited" has its no close by
const OURSELVES = /\b(we|our|ours|burnerproxy)\b[^.?!]{0,60}\b(unlimited|unmetered|cheapest|fastest|best)\b/i
const SAYS_NO = /\b(not|no|never|nobody|nothing|without|limits?|slows?)\b/i
const components = fs.readdirSync('app/components').map(name => name.slice(0, -4))
const publicText = ['app/pages/[slug].vue', ...Object.values(fileOf), ...SIGN_IN.map(name => `app/pages/${name}.vue`), 'app/layouts/default.vue', 'app/app.vue', 'app/error.vue']
for (const file of publicText) { // grows while it is read: a page brings its components, and those bring theirs
  for (const name of components) if (new RegExp(`<(Lazy)?${name}[ />\\n]`).test(read(file)) && !publicText.includes(`app/components/${name}.vue`)) publicText.push(`app/components/${name}.vue`)
}
publicText.push('app/data/money.ts', 'app/data/products.ts', 'app/data/samples.ts', 'app/data/site.ts', 'app/data/guides.ts', 'server/routes/llms.txt.ts')
for (const file of publicText) {
  assert.ok(!PROMISES.test(code(file)), `${file}: ${code(file).match(PROMISES)?.[0]}`)
  assert.ok(!OURSELVES.test(code(file)), `${file}: ${code(file).match(OURSELVES)?.[0]}`)
  const lines = code(file).split('\n')
  lines.forEach((line, i) => assert.ok(!/\b(unlimited|unmetered)\b/i.test(line) || SAYS_NO.test(lines.slice(i, i + 4).join(' ')), `${file} says "unlimited" and leaves it at that: ${line.trim()}`))
  assert.ok(!code(file).includes('—'), `${file} has an em dash`)
  assert.ok(!/HOST["']?[:,] ?["']?\d/.test(code(file)), `${file} prints a port of the gateway, write PORT`)
}

console.log(`public pages: ${every.length}, all in the sitemap, cached, linked, with a title and a heading of their own; ${publicText.length} files read for wording`)
