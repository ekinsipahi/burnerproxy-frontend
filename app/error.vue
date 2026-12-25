<script setup lang="ts">
/**
 * The error screen (404 and the rest), in the site's own voice. Its links are
 * plain ones on purpose: they load the page anew, whatever state the app is in.
 */
const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
const code = computed(() => props.error?.statusCode || 500)
const missing = computed(() => code.value === 404)

useSeoMeta({ title: () => (missing.value ? 'Page not found | BurnerProxy' : 'Something went wrong | BurnerProxy'), robots: 'noindex' })
const home = () => clearError({ redirect: '/' })

const places = [
  { to: '/residential-proxies', label: 'Residential' },
  { to: '/mobile-proxies', label: 'Mobile' },
  { to: '/datacenter-proxies', label: 'Datacenter' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/curl-proxy', label: 'curl' },
  { to: '/python-proxy', label: 'Python' },
  { to: '/407-proxy-authentication-required', label: 'Error 407' },
]
</script>

<template>
  <div class="scanlines flex min-h-screen flex-col items-center justify-center bg-bg px-5 py-16 text-fg">
    <main class="flex w-full max-w-xl flex-col gap-7">
      <a href="/" class="flex items-center gap-3 self-start" aria-label="BurnerProxy home">
        <LogoMark :size="36" />
        <span class="font-term text-[22px] font-extrabold leading-none tracking-[-0.06em]">burnerproxy</span>
      </a>
      <TermWindow :title="missing ? 'no route to page' : 'request failed'">
        <div><span class="term-amber">$</span> curl -I {{ missing ? 'this-page' : 'this-request' }}</div>
        <div class="term-amber mt-2 text-2xl font-extrabold">HTTP {{ code }}</div>
      </TermWindow>
      <div class="flex flex-col gap-3">
        <h1 class="h-display text-[clamp(1.5rem,3.4vw,2rem)]">{{ missing ? 'Nothing lives at this address' : 'That was our side, not yours' }}</h1>
        <p class="text-lg text-soft">
          {{ missing ? 'The page may have moved, or the link is wrong. One of these may be what you were after:' : 'Try again in a moment. If it keeps happening, open a ticket from your dashboard.' }}
        </p>
      </div>
      <ul v-if="missing" class="flex flex-wrap gap-2.5">
        <li v-for="p in places" :key="p.to"><a :href="p.to" class="block rounded-lg border-2 border-line bg-surface px-3.5 py-2 font-term text-sm font-semibold tracking-[-0.03em] transition hover:border-brand hover:text-brand">{{ p.label }}</a></li>
      </ul>
      <button type="button" class="btn-term self-start !px-6 !py-3.5 !text-[15px]" @click="home">Back to the first page</button>
    </main>
  </div>
</template>
