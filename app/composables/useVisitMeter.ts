/**
 * Does the visit meter (Google Analytics) run for this visitor? The one place
 * that knows: plugins/gtag.client.ts starts it, components/VisitMeter.vue asks,
 * the footer and the privacy policy bring the question back. Who is asked first
 * is decided in data/visit-meter.ts.
 */
import { needsYes, readAnswer, writeAnswer } from '~/data/visit-meter'
import { SITE } from '~/data/site'

const STORED_AS = `${SITE.slug}-visit-meter`

const meter = shallowReactive({
  /** Europe, or a browser that does not say: ask before counting. */
  mustAsk: false,
  answer: null as boolean | null,
  question: false,
  /** How often the visitor asked for the question again. */
  recalled: 0,
})
let analyticsId = ''

if (import.meta.client) {
  let zone: string | undefined
  let stored: string | null = null
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone } catch { /* no zone: ask */ }
  try { stored = localStorage.getItem(STORED_AS) } catch { /* storage closed: ask */ }
  meter.mustAsk = needsYes(zone)
  meter.answer = readAnswer(stored)
  // Global Privacy Control is a "no" the visitor has already given to every site.
  if (meter.answer === null && (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl) meter.answer = false
  meter.question = meter.mustAsk && meter.answer === null
  // Answered in another tab: this one follows without a reload, so nothing typed here is lost.
  addEventListener('storage', ({ key, newValue }) => {
    const told = key === STORED_AS ? readAnswer(newValue) : null
    if (told === null) return
    obey(told)
    meter.answer = told
    meter.question = false
  })
}

/** Analytics looks at this switch before it sends or stores anything. */
function obey(run: boolean) {
  Object.assign(window, { [`ga-disable-${analyticsId}`]: !run })
  if (!run) dropCookies()
}

/** Analytics cookies are called _ga… and may sit on this host or on any name above it. */
function dropCookies() {
  const host = location.hostname.split('.')
  const domains = ['', ...host.slice(0, -1).map((_, i) => `;domain=${host.slice(i).join('.')}`)]
  for (const pair of document.cookie.split('; ')) {
    const name = pair.split('=')[0]!
    if (name.startsWith('_g')) for (const domain of domains) document.cookie = `${name}=;path=/;max-age=0${domain}`
  }
}

export function useVisitMeter() {
  const id = String(useRuntimeConfig().public.gaId || '')
  if (import.meta.client) analyticsId = id
  const runs = computed(() => import.meta.client && (meter.answer ?? !meter.mustAsk))

  function reply(run: boolean) {
    const ran = runs.value
    let kept = true
    try { localStorage.setItem(STORED_AS, writeAnswer(run)) } catch { kept = false }
    obey(run)
    meter.answer = run
    meter.question = false
    // Already running in this tab: load the page again without it.
    if (!run && ran && kept) location.reload()
  }

  return {
    runs,
    mustAsk: computed(() => meter.mustAsk),
    /** No Analytics id, no meter, no question. */
    question: computed(() => !!id && meter.question),
    recalled: computed(() => meter.recalled),
    installed: !!id,
    reply,
    recall() { meter.question = true; meter.recalled++ },
  }
}
