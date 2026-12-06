<script setup lang="ts">
import { INTL_MARKETS } from '~/data/intl-markets'
import { SITE } from '~/data/site'

const localePath = useLocalePath()
const year = new Date().getFullYear()
// Each language's starting page (its buying page). The page texts are not imported here.
const languages = INTL_MARKETS.map(m => ({ code: m.code, lang: m.hreflang, name: m.nativeName, to: `/${m.code}/${m.home}` }))

type FooterLink = { to?: string; href?: string; label: string }
const groups: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: 'Proxies',
    links: [
      { to: '/residential-proxies', label: 'Residential' },
      { to: '/mobile-proxies', label: 'Mobile 4G/5G' },
      { to: '/datacenter-proxies', label: 'Datacenter' },
      { to: '/locations', label: 'Locations' },
    ],
  },
  {
    title: 'Product',
    links: [
      { to: '/pricing', label: 'Pricing' },
      { to: '/how-it-works', label: 'How it works' },
      { to: '/crypto', label: 'Pay with crypto' },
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
  {
    title: 'Account',
    links: [
      { to: '/register', label: 'Create account' },
      { to: '/login', label: 'Log in' },
      { to: '/dashboard/support', label: 'Open a ticket' },
      { to: '/contact', label: 'Contact' },
      { href: SITE.trustpilot, label: 'Trustpilot ↗' },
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
  <footer class="border-t-2 border-line bg-surface">
    <div class="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
      <div class="flex max-w-sm flex-col gap-4">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3" aria-label="BurnerProxy home">
          <LogoMark :size="44" />
          <span class="font-term text-[28px] font-extrabold leading-none tracking-[-0.06em] text-fg">{{ SITE.wordmark }}</span>
        </NuxtLink>
        <p class="text-soft">{{ SITE.tagline }}</p>
        <p class="font-term text-sm leading-relaxed text-soft">
          <span class="text-brand">support:</span> a ticket system in your dashboard, answered by people.
        </p>
      </div>
      <nav v-for="g in groups" :key="g.title" class="flex flex-col gap-3" :aria-label="g.title">
        <span class="font-term text-xs font-semibold uppercase tracking-[0.1em] text-brand">{{ g.title }}</span>
        <template v-for="l in g.links" :key="l.to || l.href">
          <a v-if="l.href" :href="l.href" target="_blank" rel="noopener" class="text-base text-fg transition hover:text-brand">{{ l.label }}</a>
          <NuxtLink v-else :to="localePath(l.to || '/')" class="text-base text-fg transition hover:text-brand">{{ l.label }}</NuxtLink>
        </template>
      </nav>
    </div>
    <nav class="border-t-2 border-line" aria-label="Languages">
      <div class="container-x flex flex-wrap items-center gap-x-5 gap-y-2 py-5">
        <span class="font-term text-xs font-semibold uppercase tracking-[0.1em] text-brand">Languages</span>
        <NuxtLink v-for="l in languages" :key="l.code" :to="l.to" :lang="l.lang" class="py-1 text-base text-fg transition hover:text-brand">{{ l.name }}</NuxtLink>
      </div>
    </nav>
    <!-- the last line of the screen, as an editor draws it -->
    <div class="flex flex-wrap items-stretch border-t-2 border-line bg-term-panel font-term text-xs text-term-soft">
      <span class="flex items-center bg-term-amber px-4 py-2.5 font-extrabold text-term-bg">NORMAL</span>
      <span class="flex items-center bg-term-line px-4 py-2.5 text-term-fg">{{ SITE.wordmark }}</span>
      <nav class="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2" aria-label="Legal">
        <NuxtLink v-for="l in legal" :key="l.to" :to="localePath(l.to)" class="py-1 hover:text-term-amber">{{ l.label }}</NuxtLink>
      </nav>
      <span class="flex items-center px-4 py-2.5 text-term-muted">utf-8 · © {{ year }}</span>
    </div>
  </footer>
</template>
