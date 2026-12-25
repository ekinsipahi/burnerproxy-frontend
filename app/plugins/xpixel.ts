/**
 * X (Twitter) Ads pixel, off unless NUXT_PUBLIC_X_PIXEL_ID holds an id. It lets
 * X Ads recognise the visitors its ads sent.
 *
 * Conversions are NOT sent from here: a sign-up and a top-up are reported to X
 * by the backend, so nothing depends on this script.
 *
 * Browser only, and not loaded on:
 *   - /reset-password and /forgot-password: the reset link carries a one-time
 *     token in its address, and the pixel reports the address to X;
 *   - /dashboard and /reseller: a third-party script has no business inside a
 *     customer's account;
 *   - visits that are asked first (composables/useVisitMeter.ts): the question
 *     names Google Analytics, not X. Extend it before changing that.
 */
const NO_PIXEL = /^\/(?:dashboard|reseller|reset-password|forgot-password)(?:\/|$)/

// X's snippet as issued (Events Manager → Install with code), id filled in below.
const BASE_CODE = `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','__PIXEL_ID__');`

export default defineNuxtPlugin(() => {
  if (import.meta.server) return
  const id = String(useRuntimeConfig().public.xPixelId || '')
  // Letters and digits only: the id is written into an inline script.
  if (!/^[a-z0-9]{5,12}$/i.test(id) || id.toLowerCase() === 'off') return
  const { runs, mustAsk } = useVisitMeter()
  if (mustAsk.value || !runs.value || NO_PIXEL.test(useRoute().path)) return
  useHead({ script: [{ key: 'x-pixel-base', innerHTML: BASE_CODE.replace('__PIXEL_ID__', id) }] })
})
