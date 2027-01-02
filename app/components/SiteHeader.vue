<script setup lang="ts">
/**
 * Public header. Signed-in state is read after mount only: public pages are
 * one shared copy, rendered without cookies, so the server and the
 * first client render must both show the signed-out links.
 */
import { GUIDES } from '~/data/guides'
import { PRODUCTS } from '~/data/products'
import { FACTS, SITE, usd } from '~/data/site'

const localePath = useLocalePath()
const auth = useAuthStore()
const route = useRoute()
const { floor } = usePricing()

const open = ref(false)                                // the whole menu, small screens
const drop = ref<'' | 'proxies' | 'guides'>('')        // the list under a word, large screens
const mounted = ref(false)
const nav = useTemplateRef<HTMLElement>('nav')
function onDocClick(e: MouseEvent) {
  if (drop.value && !nav.value?.contains(e.target as Node)) drop.value = ''
}
function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  if (drop.value) nav.value?.querySelector<HTMLElement>(`[aria-controls="${drop.value}-menu"]`)?.focus()
  drop.value = ''
  open.value = false
}
onMounted(() => {
  mounted.value = true
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})
watch(() => route.fullPath, () => { open.value = false; drop.value = '' })
const signedIn = computed(() => mounted.value && auth.isAuthenticated)

const products = PRODUCTS.map(p => ({ ...p, to: `/${p.slug}` }))
/** The lowest rate a page can show: of its pool, or of all three. */
const from = (p: typeof products[number]) => usd(Math.min(...p.pools.map(floor)))
const links = [
  { to: '/pricing', label: 'Pricing' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/what-we-keep', label: 'What we keep' },
  { to: '/crypto', label: 'Crypto' },
]
/** The suits on a card of the menu: one pool, or all three. */
const suits = (p: typeof products[number]) => p.pools
const inProxies = computed(() => products.some(p => p.to === route.path) || route.path === '/locations')
const inGuides = computed(() => GUIDES.some(g => g.to === route.path))
</script>

<template>
  <header lang="en" dir="ltr" class="top">
    <div class="bone bar">
      <NuxtLink :to="localePath('/')" class="brand" :aria-label="`${SITE.name} home`">
        <LogoMark :size="40" />
        <span>{{ SITE.wordmark }}</span>
      </NuxtLink>

      <nav ref="nav" class="words" aria-label="Main">
        <div>
          <button
            type="button" class="word" :class="{ here: inProxies }"
            :aria-expanded="drop === 'proxies'" aria-controls="proxies-menu"
            @click="drop = drop === 'proxies' ? '' : 'proxies'"
          >
            Proxies
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" :class="{ up: drop === 'proxies' }"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <div v-show="drop === 'proxies'" id="proxies-menu" class="deal">
            <NuxtLink v-for="(p, i) in products" :key="p.to" :to="localePath(p.to)" class="mini" :style="{ '--i': i }">
              <span class="mini-suits"><SuitIcon v-for="s in suits(p)" :key="s" :kind="s" /></span>
              <b>{{ p.name }}</b>
              <span class="mini-what">{{ p.what }}</span>
              <span class="mini-from">from {{ from(p) }}</span>
            </NuxtLink>
            <NuxtLink :to="localePath('/locations')" class="mini mini-soot" :style="{ '--i': products.length }">
              <b>{{ FACTS.countries }} countries</b>
              <span class="mini-what">and how many homes each one has</span>
              <span class="mini-from">Locations</span>
            </NuxtLink>
          </div>
        </div>
        <div class="near">
          <button
            type="button" class="word" :class="{ here: inGuides }"
            :aria-expanded="drop === 'guides'" aria-controls="guides-menu"
            @click="drop = drop === 'guides' ? '' : 'guides'"
          >
            Guides
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" :class="{ up: drop === 'guides' }"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <div v-show="drop === 'guides'" id="guides-menu" class="list">
            <NuxtLink v-for="g in GUIDES" :key="g.to" :to="localePath(g.to)"><b>{{ g.label }}</b><span>{{ g.line }}</span></NuxtLink>
          </div>
        </div>
        <NuxtLink v-for="l in links" :key="l.to" :to="localePath(l.to)" class="word" active-class="here">{{ l.label }}</NuxtLink>
      </nav>

      <NuxtLink v-if="!signedIn" :to="localePath('/login')" class="word login">Log in</NuxtLink>
      <NuxtLink :to="localePath(signedIn ? '/dashboard' : '/register')" class="tab" :class="{ mine: signedIn }">
        <template v-if="signedIn">Dashboard</template>
        <template v-else><span class="long">Get a proxy</span><span class="short">Buy</span></template>
      </NuxtLink>
      <button type="button" class="burger" :aria-expanded="open" aria-controls="site-menu" :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
          <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <div v-show="open" id="site-menu" class="bone sheet">
      <nav aria-label="Main, small screens">
        <p class="label">Proxies</p>
        <NuxtLink v-for="p in products" :key="p.to" :to="localePath(p.to)" class="row"><span class="row-suit"><SuitIcon :kind="suits(p)[0]!" /></span>{{ p.name }}<small>from {{ from(p) }}</small></NuxtLink>
        <NuxtLink :to="localePath('/locations')" class="row">Locations<small>{{ FACTS.countries }} countries</small></NuxtLink>
        <div class="half">
          <div>
            <p class="label">Guides</p>
            <NuxtLink v-for="g in GUIDES" :key="g.to" :to="localePath(g.to)" class="row">{{ g.label }}</NuxtLink>
          </div>
          <div>
            <p class="label">About</p>
            <NuxtLink v-for="l in links" :key="l.to" :to="localePath(l.to)" class="row">{{ l.label }}</NuxtLink>
            <NuxtLink :to="localePath('/contact')" class="row">Contact</NuxtLink>
          </div>
        </div>
        <div class="sheet-end">
          <NuxtLink v-if="!signedIn" :to="localePath('/login')" class="btn-term-ghost">Log in</NuxtLink>
          <NuxtLink :to="localePath(signedIn ? '/dashboard' : '/register')" class="btn-term">{{ signedIn ? 'Dashboard' : 'Get a proxy' }}</NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* The menu is a card that hangs from the top edge of the window; the button is a second one, and it hangs lower. */
.top { position: sticky; top: 0; z-index: 40; height: 66px; padding-inline: 0.75rem; pointer-events: none; }
.top > * { pointer-events: auto; }
.bar {
  position: relative; display: flex; align-items: center; gap: 0.25rem; height: 66px; max-width: 78rem; margin-inline: auto; padding-inline: 1rem 0.5rem;
  border-radius: 0 0 20px 20px; background: #F1EFEB; color: #17120F; box-shadow: 0 14px 40px -12px rgb(0 0 0 / 0.75);
}
.brand { display: flex; flex-shrink: 0; align-items: center; gap: 0.6rem; margin-right: auto; }
.brand span { padding-bottom: 3px; font: 800 1.75rem/1 var(--f-head); }
.words { display: none; }
.word {
  display: flex; align-items: center; gap: 0.35rem; min-height: 44px; padding-inline: 0.7rem; border-radius: 10px; font-weight: 600; white-space: nowrap;
  text-decoration: underline transparent 3px; text-underline-offset: 6px; transition: text-decoration-color 0.15s ease, color 0.15s ease;
}
.word svg { transition: transform 0.2s ease; }
.word .up { transform: rotate(180deg); }
.word:hover { text-decoration-color: #FF6412; }
.here { color: #A63300; text-decoration-color: #FF6412; }
.login { display: none; }
/* it slides out further under the pointer */
.tab {
  align-self: flex-start; display: none; align-items: flex-end; justify-content: center; height: 86px; margin-inline: 0.5rem 0.75rem; padding: 0 1.35rem 1.35rem;
  border-radius: 0 0 16px 16px; background: linear-gradient(180deg, #FFB235, #FF6412 58%, #F04C05); color: #190B03; font-weight: 700; white-space: nowrap;
  box-shadow: 0 12px 30px -10px rgb(0 0 0 / 0.7); transition: height 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.2), box-shadow 0.3s ease;
}
.tab:hover { height: 95px; box-shadow: 0 12px 44px -4px rgb(255 110 20 / 0.75); }
.burger { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 12px; }
/* the product cards are dealt under the menu */
.deal { position: absolute; top: calc(100% + 30px); left: 50%; display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.75rem; width: min(72rem, calc(100vw - 3rem)); transform: translateX(-50%); }
.mini {
  display: flex; flex-direction: column; gap: 0.35rem; min-height: 236px; padding: 1rem; border-radius: 16px; background: #F1EFEB; color: #17120F;
  box-shadow: 0 24px 50px -14px #000, 0 0 0 1px rgb(23 18 15 / 0.08); animation: dealt 0.34s cubic-bezier(0.2, 0.9, 0.3, 1.1) both; animation-delay: calc(var(--i) * 35ms);
  transition: box-shadow 0.25s ease, translate 0.25s ease;
}
.mini:hover, .mini:focus-visible { translate: 0 -8px; box-shadow: 0 -2px 40px -2px rgb(255 120 20 / 0.7), 0 24px 50px -14px #000; }
.mini-suits { display: flex; gap: 0.4rem; margin-bottom: auto; color: #E8420B; }
.mini-suits svg { width: 26px; height: 26px; }
.mini b { font: 700 1.55rem/0.95 var(--f-head); text-wrap: balance; }
.mini-what { font-size: 0.9375rem; line-height: 1.35; color: #4A3F38; }
.mini-from { padding-top: 0.35rem; border-top: 1px solid rgb(23 18 15 / 0.25); font: 600 1rem/1.4 var(--f-mono); }
.mini-soot { justify-content: flex-end; background: #2B211B; color: #F1EFEB; }
.mini-soot .mini-what { color: #DCD5CC; }
.mini-soot .mini-from { border-color: rgb(241 239 235 / 0.3); }
@keyframes dealt { from { opacity: 0; transform: translateY(-46px) rotate(calc((var(--i) - 2.5) * 5deg)); } }
.near { position: relative; }
.list { position: absolute; top: calc(100% + 32px); left: -1rem; display: grid; width: 20rem; padding: 0.5rem; border-radius: 18px; background: #F1EFEB; box-shadow: 0 24px 50px -14px #000; animation: dealt 0.3s ease both; --i: 2.5; }
.list a { display: grid; gap: 0.1rem; padding: 0.75rem 1rem; border-radius: 12px; }
.list a:hover { background: #FFE2C4; }
.list span { font-size: 0.9375rem; color: #4A3F38; }
/* small screens: one long card */
.sheet { max-width: 78rem; max-height: calc(100vh - 80px); max-height: calc(100dvh - 80px); margin: 8px auto 0; padding: 0.75rem 1rem 1rem; overflow-y: auto; border-radius: 20px; background: #F1EFEB; color: #17120F; box-shadow: 0 30px 80px -10px #000; }
.sheet .label { padding: 0.75rem 0.5rem 0.25rem; }
.row { display: flex; align-items: center; gap: 0.75rem; min-height: 46px; padding-inline: 0.5rem; border-radius: 10px; border-top: 1px solid rgb(23 18 15 / 0.14); font-weight: 600; }
.row small { margin-left: auto; font: 600 0.9375rem/1 var(--f-mono); white-space: nowrap; }
.row-suit { color: #E8420B; }
.row-suit svg { width: 20px; height: 20px; }
.half { display: grid; gap: 0 1.5rem; }
/* the two buttons stay in sight however long the list is */
.sheet-end { position: sticky; bottom: -1rem; display: grid; grid-auto-flow: column; gap: 0.6rem; margin: 0.5rem -1rem -1rem; padding: 0.75rem 1rem 1rem; background: #F1EFEB; box-shadow: 0 -10px 18px -6px rgb(23 18 15 / 0.22); }
/* on a phone the second card hangs there as well, as soon as it fits beside the name */
@media (min-width: 375px) and (max-width: 559.98px) {
  .brand { gap: 0.45rem; }
  .brand span { font-size: 1.5rem; }
  .tab { display: flex; height: 79px; margin-inline: 0.25rem 0; padding: 0 0.8rem 1.15rem; font-size: 0.9375rem; }
  .burger { width: 44px; }
}
/* on the smallest ones there is room for one short word */
.short { display: none; }
@media (max-width: 374.98px) {
  .brand { gap: 0.4rem; }
  .brand span { font-size: 1.4rem; }
  .tab:not(.mine) { display: flex; height: 79px; margin-inline: 0.25rem 0; padding: 0 1rem 1.15rem; font-size: 0.9375rem; }
  .long { display: none; }
  .short { display: inline; }
  .burger { width: 44px; }
}
@media (min-width: 480px) { .half { grid-template-columns: 1fr 1fr; } }
@media (min-width: 560px) { .tab { display: flex; } .login { display: flex; } }
@media (min-width: 1100px) {
  .words { display: flex; align-items: center; }
  .burger, .sheet { display: none; }
  .bar { padding-inline: 1.25rem 0.5rem; }
}
@media (min-width: 1220px) { .word { padding-inline: 0.85rem; } }
@media (prefers-reduced-motion: reduce) { .mini, .list { animation: none; } }
</style>
