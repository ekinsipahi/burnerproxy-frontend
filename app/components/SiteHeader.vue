<script setup lang="ts">
/**
 * Public header. Signed-in state is read after mount only: public pages are
 * served from an edge cache rendered without cookies, so the server and the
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
const inProxies = computed(() => products.some(p => p.to === route.path) || route.path === '/locations')
const inGuides = computed(() => GUIDES.some(g => g.to === route.path))
</script>

<template>
  <header lang="en" dir="ltr" class="sticky top-0 z-40 border-b-2 border-line bg-bg/95 backdrop-blur">
    <div class="h-1 bg-term-amber" aria-hidden="true" />
    <div class="container-x flex h-[72px] items-center justify-between gap-4">
      <NuxtLink :to="localePath('/')" class="flex shrink-0 items-center gap-3" :aria-label="`${SITE.name} home`">
        <LogoMark :size="36" />
        <span class="font-term text-[19px] font-extrabold leading-none tracking-[-0.06em] text-fg sm:text-[22px]">{{ SITE.wordmark }}</span>
      </NuxtLink>

      <nav ref="nav" class="hidden items-center gap-6 min-[1080px]:flex" aria-label="Main">
        <div class="relative">
          <button
            type="button" class="nav-word" :class="{ 'nav-here': inProxies }"
            :aria-expanded="drop === 'proxies'" aria-controls="proxies-menu"
            @click="drop = drop === 'proxies' ? '' : 'proxies'"
          >
            Proxies
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="transition" :class="{ 'rotate-180': drop === 'proxies' }"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <div v-show="drop === 'proxies'" id="proxies-menu" class="nav-list w-[22rem]">
            <NuxtLink v-for="p in products" :key="p.to" :to="localePath(p.to)" class="nav-row border-b border-line">
              <span class="flex flex-col"><span class="text-[15px] font-extrabold tracking-[-0.04em] text-brand">{{ p.dir }}</span><span class="text-xs text-muted">{{ p.what }}</span></span>
              <span class="whitespace-nowrap text-xs font-semibold text-fg">from {{ from(p) }}</span>
            </NuxtLink>
            <NuxtLink :to="localePath('/locations')" class="nav-row text-sm text-soft hover:text-fg">
              <span>~/locations</span><span class="text-xs text-muted">{{ FACTS.countries }} countries</span>
            </NuxtLink>
          </div>
        </div>
        <div class="relative">
          <button
            type="button" class="nav-word" :class="{ 'nav-here': inGuides }"
            :aria-expanded="drop === 'guides'" aria-controls="guides-menu"
            @click="drop = drop === 'guides' ? '' : 'guides'"
          >
            Guides
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="transition" :class="{ 'rotate-180': drop === 'guides' }"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <div v-show="drop === 'guides'" id="guides-menu" class="nav-list w-[21rem]">
            <NuxtLink v-for="(g, i) in GUIDES" :key="g.to" :to="localePath(g.to)" class="nav-row" :class="{ 'border-b border-line': i < GUIDES.length - 1 }">
              <span class="flex flex-col"><span class="text-[15px] font-extrabold tracking-[-0.04em] text-brand">{{ g.label }}</span><span class="text-xs text-muted">{{ g.line }}</span></span>
            </NuxtLink>
          </div>
        </div>
        <NuxtLink v-for="l in links" :key="l.to" :to="localePath(l.to)" class="nav-word" active-class="nav-here">{{ l.label }}</NuxtLink>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <template v-if="signedIn">
          <NuxtLink :to="localePath('/dashboard')" class="btn-term hidden !px-5 !py-3 sm:inline-flex">Dashboard</NuxtLink>
        </template>
        <template v-else>
          <NuxtLink :to="localePath('/login')" class="hidden rounded-lg px-3 py-2 text-base font-medium text-soft transition hover:text-fg sm:inline-flex">Log in</NuxtLink>
          <NuxtLink :to="localePath('/register')" class="btn-term hidden !px-5 !py-3 sm:inline-flex">Get a proxy</NuxtLink>
        </template>
        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-line text-fg min-[1080px]:hidden"
          :aria-expanded="open" aria-controls="site-menu" :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="open = !open"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <div v-show="open" id="site-menu" class="max-h-[calc(100vh-78px)] supports-[height:100dvh]:max-h-[calc(100dvh-78px)] overflow-y-auto border-t-2 border-line bg-bg min-[1080px]:hidden">
      <nav class="container-x grid gap-x-8 gap-y-1 py-3 sm:grid-cols-2" aria-label="Main, small screens">
        <div class="flex flex-col gap-1">
          <span class="label px-3 pt-1">Proxies</span>
          <NuxtLink
            v-for="p in products" :key="p.to" :to="localePath(p.to)"
            class="flex items-center justify-between rounded-lg px-3 py-2 font-term text-[15px] font-extrabold tracking-[-0.04em] text-brand hover:bg-surface"
          >{{ p.dir }}<span class="text-xs font-semibold tracking-normal text-fg">from {{ from(p) }}</span></NuxtLink>
          <NuxtLink :to="localePath('/locations')" class="rounded-lg px-3 py-2 font-term text-[15px] text-soft hover:bg-surface">~/locations</NuxtLink>
          <span class="label px-3 pt-3">Guides</span>
          <NuxtLink v-for="g in GUIDES" :key="g.to" :to="localePath(g.to)" class="rounded-lg px-3 py-2 text-base font-medium text-fg hover:bg-surface">{{ g.label }}</NuxtLink>
        </div>
        <div class="flex flex-col gap-1">
          <span class="label px-3 pt-1">About</span>
          <NuxtLink v-for="l in links" :key="l.to" :to="localePath(l.to)" class="rounded-lg px-3 py-2 text-base font-medium text-fg hover:bg-surface">{{ l.label }}</NuxtLink>
          <NuxtLink :to="localePath('/contact')" class="rounded-lg px-3 py-2 text-base font-medium text-fg hover:bg-surface">Contact</NuxtLink>
        </div>
        <div class="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3 sm:col-span-2">
          <template v-if="signedIn">
            <NuxtLink :to="localePath('/dashboard')" class="btn-term col-span-2">Dashboard</NuxtLink>
          </template>
          <template v-else>
            <NuxtLink :to="localePath('/login')" class="btn-term-ghost whitespace-nowrap !px-2">Log in</NuxtLink>
            <NuxtLink :to="localePath('/register')" class="btn-term whitespace-nowrap !px-2">Get a proxy</NuxtLink>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.nav-word { @apply flex items-center gap-1.5 whitespace-nowrap border-b-2 border-transparent py-2 text-base font-medium text-soft transition; }
.nav-word:hover { @apply text-fg; }
.nav-here { @apply border-brand text-fg; }
.nav-list { @apply absolute left-0 top-full mt-3 overflow-hidden rounded-lg border-2 border-line bg-surface shadow-glow-sm; }
.nav-row { @apply flex items-center justify-between gap-4 px-4 py-3.5 font-term transition; }
.nav-row:hover { @apply bg-surface-2; }
</style>
