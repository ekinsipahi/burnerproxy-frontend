<script setup lang="ts">
/**
 * Public header. Signed-in state is read after mount only: public pages are
 * served from an edge cache rendered without cookies, so the server and the
 * first client render must both show the signed-out links.
 */
import { MONEY_PAGES } from '~/data/money'
import { POOLS, usd } from '~/data/site'

const localePath = useLocalePath()
const auth = useAuthStore()
const route = useRoute()
const { floor } = usePricing()

const open = ref(false)
const proxiesOpen = ref(false)
const mounted = ref(false)
const menuRoot = ref<HTMLElement | null>(null)
function onDocClick(e: MouseEvent) {
  if (proxiesOpen.value && menuRoot.value && !menuRoot.value.contains(e.target as Node)) proxiesOpen.value = false
}
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') proxiesOpen.value = false }
onMounted(() => {
  mounted.value = true
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})
watch(() => route.fullPath, () => { open.value = false; proxiesOpen.value = false })
const signedIn = computed(() => mounted.value && auth.isAuthenticated)

const products = MONEY_PAGES.map(m => ({ to: `/${m.slug}`, label: m.h1, pool: POOLS.find(p => p.slug === m.pool)! }))
const links = [
  { to: '/pricing', label: 'Pricing' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/what-we-keep', label: 'What we keep' },
  { to: '/crypto', label: 'Pay with crypto' },
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b-2 border-line bg-bg/95 backdrop-blur">
    <div class="h-1 bg-term-amber" aria-hidden="true" />
    <div class="container-x flex h-[72px] items-center justify-between gap-4">
      <NuxtLink :to="localePath('/')" class="flex shrink-0 items-center gap-3" aria-label="BurnerProxy home">
        <LogoMark :size="36" />
        <span class="font-term text-[22px] font-extrabold leading-none tracking-[-0.06em] text-fg">burnerproxy</span>
      </NuxtLink>

      <nav class="hidden items-center gap-7 lg:flex" aria-label="Main">
        <div ref="menuRoot" class="relative">
          <button
            type="button"
            class="flex items-center gap-1.5 border-b-2 border-transparent py-2 text-base font-medium text-soft transition hover:text-fg"
            :aria-expanded="proxiesOpen" aria-controls="proxies-menu"
            @click="proxiesOpen = !proxiesOpen"
          >
            Proxies
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" :class="proxiesOpen ? 'rotate-180' : ''" class="transition"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <div v-show="proxiesOpen" id="proxies-menu" class="absolute left-0 top-full mt-3 w-80 overflow-hidden rounded-lg border-2 border-line bg-surface shadow-glow-sm">
            <NuxtLink
              v-for="p in products" :key="p.to" :to="localePath(p.to)"
              class="flex items-center justify-between gap-4 border-b border-line px-4 py-3.5 font-term transition hover:bg-surface-2"
            >
              <span class="flex flex-col"><span class="text-[15px] font-extrabold tracking-[-0.04em] text-brand">{{ p.pool.dir }}</span><span class="text-xs text-muted">{{ p.pool.what }}</span></span>
              <span class="whitespace-nowrap text-xs font-semibold text-fg">from {{ usd(floor(p.pool.slug)) }}</span>
            </NuxtLink>
            <NuxtLink :to="localePath('/locations')" class="flex items-center justify-between px-4 py-3 font-term text-sm text-soft transition hover:bg-surface-2 hover:text-fg">
              <span>~/locations</span><span class="text-xs text-muted">180+ countries</span>
            </NuxtLink>
          </div>
        </div>
        <NuxtLink
          v-for="l in links" :key="l.to" :to="localePath(l.to)"
          class="border-b-2 border-transparent py-2 text-base font-medium text-soft transition hover:border-brand hover:text-fg"
          active-class="!border-brand !text-fg"
        >{{ l.label }}</NuxtLink>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <template v-if="signedIn">
          <NuxtLink :to="localePath('/dashboard')" class="btn-term hidden !px-5 !py-3 sm:inline-flex">Dashboard</NuxtLink>
        </template>
        <template v-else>
          <NuxtLink :to="localePath('/login')" class="hidden rounded-lg px-3 py-2 text-base font-medium text-soft transition hover:text-fg sm:inline-flex">Log in</NuxtLink>
          <NuxtLink :to="localePath('/register')" class="btn-term hidden !px-5 !py-3 sm:inline-flex">Get proxies</NuxtLink>
        </template>
        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-line text-fg lg:hidden"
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

    <div v-show="open" id="site-menu" class="border-t-2 border-line bg-bg lg:hidden">
      <nav class="container-x flex flex-col gap-1 py-3" aria-label="Main, small screens">
        <span class="label px-3 pt-1">Proxies</span>
        <NuxtLink
          v-for="p in products" :key="p.to" :to="localePath(p.to)"
          class="flex items-center justify-between rounded-lg px-3 py-3 font-term text-[15px] font-extrabold tracking-[-0.04em] text-brand hover:bg-surface"
        >{{ p.pool.dir }}<span class="text-xs font-semibold tracking-normal text-fg">from {{ usd(floor(p.pool.slug)) }}</span></NuxtLink>
        <NuxtLink :to="localePath('/locations')" class="rounded-lg px-3 py-3 font-term text-[15px] text-soft hover:bg-surface">~/locations</NuxtLink>
        <span class="mt-2 border-t border-line" />
        <NuxtLink
          v-for="l in links" :key="l.to" :to="localePath(l.to)"
          class="rounded-lg px-3 py-3 text-base font-medium text-fg hover:bg-surface"
        >{{ l.label }}</NuxtLink>
        <div class="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
          <template v-if="signedIn">
            <NuxtLink :to="localePath('/dashboard')" class="btn-term col-span-2">Dashboard</NuxtLink>
          </template>
          <template v-else>
            <NuxtLink :to="localePath('/login')" class="btn-term-ghost">Log in</NuxtLink>
            <NuxtLink :to="localePath('/register')" class="btn-term">Get proxies</NuxtLink>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>
