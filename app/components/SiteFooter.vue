<script setup lang="ts">
import { GUIDES } from '~/data/guides'
import { INTL_MARKETS } from '~/data/intl-markets'
import { SITE } from '~/data/site'

const localePath = useLocalePath()
const year = new Date().getFullYear()
const { installed: analytics, recall } = useVisitMeter()
// The languages that are launched, each by its starting page. The page texts are not imported here.
const languages = INTL_MARKETS.map(m => ({ code: m.code, lang: m.hreflang, name: m.nativeName, to: `/${m.code}/${m.home}` }))

const groups: Array<{ title: string; links: Array<{ to: string; label: string }> }> = [
  {
    title: 'Proxies',
    links: [
      { to: '/residential-proxies', label: 'Residential' },
      { to: '/mobile-proxies', label: 'Mobile 4G/5G' },
      { to: '/datacenter-proxies', label: 'Datacenter' },
      { to: '/locations', label: 'Countries' },
      { to: '/pricing', label: 'Pricing' },
    ],
  },
  { title: 'Guides', links: [{ to: '/how-it-works', label: 'How it works' }, ...GUIDES] },
  {
    title: 'Account',
    links: [
      { to: '/register', label: 'Create account' },
      { to: '/login', label: 'Log in' },
      { to: '/crypto', label: 'Pay with crypto' },
      { to: '/dashboard/support', label: 'Open a ticket' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Privacy',
    links: [
      { to: '/what-we-keep', label: 'What we keep' },
      { to: '/privacy-policy', label: 'Privacy policy' },
      { to: '/acceptable-use-policy', label: 'Acceptable use' },
    ],
  },
]
const legal = [
  { to: '/terms-of-service', label: 'terms' },
  { to: '/refund-policy', label: 'refunds' },
  { to: '/privacy-policy', label: 'privacy' },
  { to: '/acceptable-use-policy', label: 'acceptable-use' },
]
</script>

<template>
  <footer lang="en" dir="ltr" class="border-t-2 border-line bg-surface">
    <div class="container-x grid grid-cols-2 gap-x-8 gap-y-11 py-14 md:grid-cols-4 lg:grid-cols-[1.5fr_0.8fr_1.2fr_0.9fr_0.9fr] lg:gap-x-12">
      <div class="col-span-full flex max-w-sm flex-col gap-4 lg:col-span-1">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3" :aria-label="`${SITE.name} home`">
          <LogoMark :size="44" />
          <span class="font-term text-[26px] font-extrabold leading-none tracking-[-0.06em] text-fg">{{ SITE.wordmark }}</span>
        </NuxtLink>
        <p class="text-soft">{{ SITE.tagline }}</p>
        <p class="font-term text-sm leading-relaxed text-soft">
          <span class="text-brand">support:</span> tickets in your dashboard, answered by people.
        </p>
      </div>
      <nav v-for="g in groups" :key="g.title" class="flex flex-col items-start gap-3" :aria-label="g.title">
        <span class="font-term text-xs font-semibold uppercase tracking-[0.1em] text-brand">{{ g.title }}</span>
        <NuxtLink v-for="l in g.links" :key="l.to" :to="localePath(l.to)" class="text-base text-fg transition hover:text-brand">{{ l.label }}</NuxtLink>
        <button v-if="analytics && g.title === 'Privacy'" type="button" class="text-base text-fg transition hover:text-brand" @click="recall">Analytics: yes or no</button>
      </nav>
    </div>
    <nav v-if="languages.length" class="border-t-2 border-line" aria-label="Languages">
      <div class="container-x flex flex-wrap items-center gap-x-5 gap-y-2 py-5">
        <span class="font-term text-xs font-semibold uppercase tracking-[0.1em] text-brand">Languages</span>
        <NuxtLink v-for="l in languages" :key="l.code" :to="l.to" :lang="l.lang" class="py-1 text-base text-fg transition hover:text-brand">{{ l.name }}</NuxtLink>
      </div>
    </nav>
    <!-- the last line of the screen, as an editor draws it -->
    <div class="flex flex-wrap items-stretch border-t-2 border-line bg-term-panel font-term text-xs text-term-soft">
      <span class="flex items-center bg-term-amber px-4 py-2.5 font-extrabold text-term-bg">NORMAL</span>
      <span class="flex items-center bg-term-line px-4 py-2.5 text-term-fg">{{ SITE.wordmark }}</span>
      <nav class="order-last flex basis-full flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2 sm:order-none sm:flex-1 sm:basis-0" aria-label="Legal">
        <NuxtLink v-for="l in legal" :key="l.to" :to="localePath(l.to)" class="py-1 hover:text-term-amber">{{ l.label }}</NuxtLink>
      </nav>
      <span class="ml-auto flex items-center px-4 py-2.5 text-term-muted sm:ml-0">utf-8 · © {{ year }}</span>
    </div>
  </footer>
</template>
