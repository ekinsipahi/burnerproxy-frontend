/**
 * Google Analytics 4, off until NUXT_PUBLIC_GA_ID is set, and then only for a
 * visitor whose visit meter runs (composables/useVisitMeter.ts): nobody in
 * Europe is counted before the question at the foot of the page has a yes.
 * Page views are sent by hand, one for the first page and one for each change
 * of address. Conversion events (sign_up, begin_checkout, purchase, …) are
 * fired from the pages via useGtag().
 *
 * Google Ads: conversions are imported from this GA4 property by default. An
 * id in NUXT_PUBLIC_GADS_ID also loads the Ads tag for native conversions
 * (composables/useConversions.ts). The question names Analytics only, so the
 * Ads tag stays off for everyone who was asked. Extend the question in all
 * languages before changing that.
 */
const EUROPE = 'AT BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK'.split(' ')
const DENIED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public
  const id = String(config.gaId || '')
  if (!id) return

  const w = window as any
  const router = useRouter()
  const { runs, mustAsk } = useVisitMeter()
  const started = shallowRef(false)

  useHead(() => ({
    script: started.value ? [{ key: 'gtag-js', src: `https://www.googletagmanager.com/gtag/js?id=${id}`, async: true }] : [],
  }))

  function pageView(fullPath: string) {
    // The address in the password mail carries a one-time token: only the bare page is reported.
    const secret = fullPath.startsWith('/reset-password')
    const page_path = secret ? '/reset-password' : fullPath
    const page_location = secret ? `${location.origin}/reset-password` : location.href
    w.gtag('set', { page_location })
    w.gtag('event', 'page_view', { page_path, page_location, page_title: document.title })
  }

  function start() {
    started.value = true
    w.dataLayer = w.dataLayer || []
    w.gtag = function () { w.dataLayer.push(arguments) }
    if (mustAsk.value) {
      w.gtag('consent', 'default', DENIED)
      w.gtag('consent', 'update', { analytics_storage: 'granted' })
    } else {
      // Not asked, but the address may still be a European one (a clock set to another zone): no cookies there.
      w.gtag('consent', 'default', { ...DENIED, region: EUROPE })
    }
    w.gtag('js', new Date())
    w.gtag('config', id, { send_page_view: false })
    const ads = String(config.gadsId || '')
    if (!mustAsk.value && /^AW-\d{6,}$/.test(ads)) w.gtag('config', ads)

    // Nuxt's router goes once more to where it already is while the app starts: that is no page view.
    let last = router.currentRoute.value.fullPath
    pageView(last)
    router.afterEach(({ fullPath }) => {
      if (fullPath === last) return
      last = fullPath
      pageView(fullPath)
    })
  }

  const stop = watch(runs, (run) => {
    if (!run) return
    start()
    nextTick(() => stop())
  }, { immediate: true })
})
