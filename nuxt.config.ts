// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from 'node:url'
import { cleanAddress } from './app/data/address'
import { LAUNCHED_MARKETS } from './app/data/launched'
import { PUBLIC_PAGES } from './app/data/pages'
import { SITE } from './app/data/site'

// The server keeps a rendered public page in its memory and hands out that copy:
// after an hour the next visitor still gets it at once, and a new one is made in
// the background. So crawlers and visitors never wait for a render or for the
// backend. Every public page is named (app/data/pages.ts), so dashboard, reseller
// and auth pages are never matched and never kept. A launched language
// (app/data/launched.ts) is kept by its '/<code>/**' prefix. Nothing in a public
// page reads a query, cookie or account while it is rendered, so one copy is
// right for every visitor; server/plugins/own-server.ts keeps it under the plain
// address, and a restart begins with an empty memory.
// On Netlify its own cache does that job, under the address without the query (Netlify-Vary).
const ON_NETLIFY = !!process.env.NETLIFY
type PublicRule = { swr?: number, isr?: number, headers?: Record<string, string> }
const SWR: PublicRule = ON_NETLIFY ? { isr: 3600, headers: { 'Netlify-Vary': 'query=offer' } } : { swr: 3600 } // fresh for 1h, then revalidate in the background
const FOR_A_YEAR = { 'Cache-Control': 'public, max-age=31536000, immutable' }
function publicSwrRules(): Record<string, PublicRule> {
  const rules: Record<string, PublicRule> = {}
  for (const path of [...Object.keys(PUBLIC_PAGES), '/llms.txt', ...LAUNCHED_MARKETS.map(m => `/${m}/**`)]) rules[path] = SWR
  // A changed font gets a new file name, so a browser may keep the one it has.
  // (The files in /_nuxt/ carry this header already.)
  rules['/fonts/**'] = { headers: FOR_A_YEAR }
  // Reached from the password mail with a one-time token in the address, which must not
  // travel on as "came from" when a link is opened in a new tab.
  rules['/reset-password'] = { headers: { 'Referrer-Policy': 'strict-origin' } }
  return rules
}

// Sent with every response, pages and files alike: the server that renders the
// pages also hands out the files.
//  - Browsers come back by https only, and take a file for what we say it is.
//  - No other site may put ours in a frame (clickjacking). Frames WE embed
//    (Turnstile, Google sign-in) are not affected.
//  - The referrer rule is today's browser default, pinned.
//  - The site never asks for camera, microphone or location: nothing uses
//    them.
// Deliberately NOT a script/style policy: Google sign-in, Turnstile, optional
// analytics and the inline JSON-LD would each need allow-listing, and one miss
// breaks login or checkout.
const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "frame-ancestors 'self'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

export default defineNuxtConfig({
  // Route rules merge: a page matched by '/**' and by its own rule gets both.
  routeRules: { '/**': { headers: SECURITY_HEADERS }, ...publicSwrRules() },

  // Two homes: a Node server of our own that Render starts (render.yaml), or a function on Netlify (netlify.toml).
  nitro: {
    preset: ON_NETLIFY ? 'netlify' : 'node-server',
    // Flags are pictures at /flags/<code>.svg, fetched one by one (components/FlagIcon.vue).
    // Emoji flags do not render on Windows at all.
    publicAssets: [{ baseURL: '/flags', dir: fileURLToPath(new URL('./node_modules/flag-icons/flags/4x3', import.meta.url)), maxAge: 60 * 60 * 24 * 30 }],
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
  ],

  // Sentry is installed but not switched on.

  css: ['~/assets/css/main.css'],

  colorMode: {
    classSuffix: '',          // adds `dark` / `light` class (not `dark-mode`)
    preference: 'dark',       // default theme
    fallback: 'dark',
    storageKey: `${SITE.slug}-theme`,
  },

  runtimeConfig: {
    // Server only. A function on Netlify does not see the values of netlify.toml while it runs, so they are kept from the
    // build (server/api/[...path].ts, server/utils/visitor.ts).
    onNetlify: ON_NETLIFY,
    backendApi: cleanAddress(process.env.BACKEND_API),
    // Server only: the sign-in forms ask /api/signin for these two.
    // Turnstile is Cloudflare's bot check on register, login and password reset;
    // empty = widget hidden and the forms work as before (the backend gate is
    // also off until its secret is set).
    signin: {
      googleClientId: process.env.NUXT_PUBLIC_GOOGLE_CLIENT_ID || '',
      turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || '',
    },
    public: {
      // Canonical public origin for absolute SEO URLs (og:image, JSON-LD,
      // hreflang). Read it via useSiteURL() — never from the request: SWR-cached
      // renders strip the Host header and would bake "http://localhost" into
      // the cached HTML.
      siteUrl: cleanAddress(process.env.NUXT_PUBLIC_SITE_URL) || SITE.url,
      // Where support can be written to. Empty = the public pages and the legal
      // pages point at the ticket system in the dashboard instead of printing
      // an address nobody reads. NUXT_PUBLIC_SUPPORT_EMAIL / NUXT_PUBLIC_ABUSE_EMAIL.
      supportEmail: process.env.NUXT_PUBLIC_SUPPORT_EMAIL || '',
      abuseEmail: process.env.NUXT_PUBLIC_ABUSE_EMAIL || '',
      // Google Analytics 4 measurement id. OFF by default: nothing is loaded
      // until NUXT_PUBLIC_GA_ID is set (plugins/gtag.client.ts).
      gaId: process.env.NUXT_PUBLIC_GA_ID || '',
      // Optional Google Ads tag ("AW-XXXXXXXXXX") and native purchase conversion
      // ("AW-XXXXXXXXXX/label"). Empty = conversions come from the linked GA4
      // property only (see plugins/gtag.client.ts, composables/useConversions.ts).
      gadsId: process.env.NUXT_PUBLIC_GADS_ID || '',
      gadsPurchase: process.env.NUXT_PUBLIC_GADS_PURCHASE || '',
      // X (Twitter) Ads pixel id, off unless one is set (plugins/xpixel.ts).
      // Conversions are sent by the backend, not from the browser.
      xPixelId: process.env.NUXT_PUBLIC_X_PIXEL_ID || 'off',
    },
  },

  i18n: {
    // 27 UI languages (dashboard + site chrome). Strategy is no_prefix and the
    // server ALWAYS renders English: one rendered copy of a public page goes to
    // everybody, so a server-picked locale would leak one visitor's language
    // into the HTML that Googlebot gets. The visitor's language is
    // restored client-side (plugins/locale.client.ts). Pages written in another
    // language have addresses of their own: /<market>/<slug> (data/intl.ts).
    strategy: 'no_prefix',
    defaultLocale: 'en',
    vueI18n: './i18n.config.ts',
    // Canonical origin: never fall back to localhost (a build without the env
    // var would ship localhost canonicals).
    baseUrl: cleanAddress(process.env.NUXT_PUBLIC_SITE_URL) || SITE.url,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'tr', language: 'tr-TR', name: 'Türkçe', file: 'tr.json', dir: 'ltr' },
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json', dir: 'ltr' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json', dir: 'ltr' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json', dir: 'ltr' },
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json', dir: 'ltr' },
      { code: 'it', language: 'it-IT', name: 'Italiano', file: 'it.json', dir: 'ltr' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json', dir: 'ltr' },
      { code: 'zh', language: 'zh-CN', name: '简体中文', file: 'zh.json', dir: 'ltr' },
      { code: 'zh-TW', language: 'zh-TW', name: '繁體中文', file: 'zh-TW.json', dir: 'ltr' },
      { code: 'ja', language: 'ja-JP', name: '日本語', file: 'ja.json', dir: 'ltr' },
      { code: 'hi', language: 'hi-IN', name: 'हिन्दी', file: 'hi.json', dir: 'ltr' },
      { code: 'ar', language: 'ar-SA', name: 'العربية', file: 'ar.json', dir: 'rtl' },
      { code: 'uk', language: 'uk-UA', name: 'Українська', file: 'uk.json', dir: 'ltr' },
      { code: 'fa', language: 'fa-IR', name: 'فارسی', file: 'fa.json', dir: 'rtl' },
      { code: 'id', language: 'id-ID', name: 'Bahasa Indonesia', file: 'id.json', dir: 'ltr' },
      { code: 'vi', language: 'vi-VN', name: 'Tiếng Việt', file: 'vi.json', dir: 'ltr' },
      { code: 'ko', language: 'ko-KR', name: '한국어', file: 'ko.json', dir: 'ltr' },
      { code: 'pl', language: 'pl-PL', name: 'Polski', file: 'pl.json', dir: 'ltr' },
      { code: 'nl', language: 'nl-NL', name: 'Nederlands', file: 'nl.json', dir: 'ltr' },
      { code: 'th', language: 'th-TH', name: 'ไทย', file: 'th.json', dir: 'ltr' },
      { code: 'cs', language: 'cs-CZ', name: 'Čeština', file: 'cs.json', dir: 'ltr' },
      { code: 'ro', language: 'ro-RO', name: 'Română', file: 'ro.json', dir: 'ltr' },
      { code: 'sv', language: 'sv-SE', name: 'Svenska', file: 'sv.json', dir: 'ltr' },
      { code: 'el', language: 'el-GR', name: 'Ελληνικά', file: 'el.json', dir: 'ltr' },
      { code: 'he', language: 'he-IL', name: 'עברית', file: 'he.json', dir: 'rtl' },
      { code: 'ms', language: 'ms-MY', name: 'Bahasa Melayu', file: 'ms.json', dir: 'ltr' },
    ],
    detectBrowserLanguage: false,
  },

  // Disable the app manifest: it's the source of the recurring dev-mode
  // "Failed to resolve import #app-manifest" error on this WSL/Vite setup,
  // and we don't rely on client-side route rules / payload revalidation.
  experimental: {
    appManifest: false,
    // Nuxt loads a page ahead as soon as a link to it comes into view. One scroll to the end of the home page then
    // asked for the data of 18 other pages, each of them from the server. A page is now loaded ahead when somebody
    // is about to open it: pointer over the link, finger on it, keyboard on it.
    defaults: { nuxtLink: { prefetchOn: { visibility: false, interaction: true } } },
  },

  vite: {
    optimizeDeps: {
      include: ['@vue/devtools-core', '@vue/devtools-kit'],
    },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#14100D' },
      ],
      link: [
        // The faces of the heading and of the text are on every first screen.
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/grenze-gotisch-latin.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/schibsted-latin.woff2', crossorigin: '' },
        // PNG icons first; .ico kept last as a fallback for legacy clients.
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon-180.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
})
