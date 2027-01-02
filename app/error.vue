<script setup lang="ts">
/**
 * The error screen (404 and the rest), in the site's own voice. Its links are
 * plain ones on purpose: they load the page anew, whatever state the app is in.
 */
import { PRODUCTS } from '~/data/products'

const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
const code = computed(() => props.error?.statusCode || 500)
const missing = computed(() => code.value === 404)

useSeoMeta({ title: () => (missing.value ? 'Page not found | BurnerProxy' : 'Something went wrong | BurnerProxy'), robots: 'noindex' })
useHead({ bodyAttrs: { class: 'soot' } })
const home = () => clearError({ redirect: '/' })

const places = [
  ...PRODUCTS.map(p => ({ to: `/${p.slug}`, label: p.name })),
  { to: '/pricing', label: 'Pricing' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/curl-proxy', label: 'curl' },
  { to: '/python-proxy', label: 'Python' },
  { to: '/407-proxy-authentication-required', label: 'Error 407' },
]
</script>

<template>
  <div class="firelight flex min-h-screen items-center bg-bg px-5 py-16 text-fg">
    <main class="mx-auto grid w-full max-w-5xl items-center gap-x-20 gap-y-12 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
      <div class="pcard mx-auto flex aspect-[5/7] w-full max-w-[17rem] -rotate-6 flex-col justify-between p-6 md:max-w-[19rem] lg:max-w-none" aria-hidden="true">
        <LogoMark :size="52" />
        <span class="text-center font-head text-[7.5rem] font-extrabold leading-[0.7]">{{ code }}</span>
        <LogoMark :size="52" img-class="rotate-180 self-end" />
      </div>
      <div class="flex flex-col items-start gap-6">
        <a href="/" class="flex items-center gap-3" aria-label="BurnerProxy home"><LogoMark :size="40" /><span class="pb-1 font-head text-3xl font-extrabold leading-none">burnerproxy</span></a>
        <h1 class="h-display">{{ missing ? 'Nothing lives at this address' : 'That was our side, not yours' }}</h1>
        <p class="text-lg text-soft">
          {{ missing ? 'The page may have moved, or the link is wrong. One of these may be what you were after:' : 'Try again in a moment. If it keeps happening, open a ticket from your dashboard.' }}
        </p>
        <ul v-if="missing" class="flex flex-wrap gap-2.5">
          <li v-for="p in places" :key="p.to"><a :href="p.to" class="block rounded-full border-2 border-line bg-surface px-4 py-2 font-semibold transition hover:border-brand hover:text-brand">{{ p.label }}</a></li>
        </ul>
        <button type="button" class="btn-term !px-7" @click="home">Back to the first page</button>
      </div>
    </main>
  </div>
</template>
