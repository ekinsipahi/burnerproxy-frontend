<script setup lang="ts">
/**
 * Public header. Signed-in state is read after mount only: public pages are
 * served from an edge cache rendered without cookies, so the server and the
 * first client render must both show the signed-out links.
 */
const localePath = useLocalePath()
const auth = useAuthStore()
const route = useRoute()

const open = ref(false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
watch(() => route.fullPath, () => { open.value = false })
const signedIn = computed(() => mounted.value && auth.isAuthenticated)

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

      <nav class="hidden items-center gap-8 lg:flex" aria-label="Main">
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
