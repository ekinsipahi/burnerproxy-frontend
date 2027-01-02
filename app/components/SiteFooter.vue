<script setup lang="ts">
import { GUIDES } from '~/data/guides'
import { INTL_MARKETS } from '~/data/intl-markets'
import { PRODUCTS } from '~/data/products'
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
      ...PRODUCTS.map(p => ({ to: `/${p.slug}`, label: p.name })),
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
  { to: '/acceptable-use-policy', label: 'acceptable use' },
]
</script>

<template>
  <footer lang="en" dir="ltr" class="foot">
    <div class="container-x">
      <div class="over">
        <NuxtLink :to="localePath('/')" class="brand" :aria-label="`${SITE.name} home`"><LogoMark :size="76" /><span>{{ SITE.wordmark }}</span></NuxtLink>
        <p>{{ SITE.tagline }} Questions go into a ticket in your dashboard, and people answer it.</p>
      </div>
      <div class="cols">
        <nav v-for="g in groups" :key="g.title" :aria-label="g.title">
          <span class="label">{{ g.title }}</span>
          <NuxtLink v-for="l in g.links" :key="l.to" :to="localePath(l.to)">{{ l.label }}</NuxtLink>
          <button v-if="analytics && g.title === 'Privacy'" type="button" @click="recall">Analytics: yes or no</button>
        </nav>
      </div>
      <nav v-if="languages.length" class="tongues" aria-label="Languages">
        <span class="label">Languages</span>
        <NuxtLink v-for="l in languages" :key="l.code" :to="l.to" :lang="l.lang">{{ l.name }}</NuxtLink>
      </nav>
      <nav class="last" aria-label="Legal">
        <span>© {{ year }} {{ SITE.name }}</span>
        <NuxtLink v-for="l in legal" :key="l.to" :to="localePath(l.to)">{{ l.label }}</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
/* What is left of the fire: embers along the top, soot below. */
.foot { position: relative; padding-top: 5.5rem; background: #0D0A08; }
.foot::before {
  content: ""; position: absolute; inset: -60px 0 auto; height: 110px; background: url(/fire/ember.webp) -300px 0 / 1408px 110px repeat-x; pointer-events: none;
  animation: ember 5.5s ease-in-out infinite alternate;
}
.over { display: grid; gap: 1rem 4rem; align-items: center; padding-bottom: 2.75rem; }
.over p { max-width: 34rem; font-size: 1.125rem; color: rgb(var(--c-soft)); }
.brand { display: flex; align-items: center; gap: 1rem; }
.brand span { padding-bottom: 0.08em; font: 800 clamp(2.9rem, 12vw, 5rem)/1 var(--f-head); color: #F1EFEB; }
.cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.5rem 1.5rem; padding-block: 2.75rem; border-top: 1px solid rgb(var(--c-line)); }
.cols nav { display: flex; flex-direction: column; align-items: flex-start; gap: 0.15rem; }
.cols .label { margin-bottom: 0.4rem; color: #FF7A28; }
.cols a, .cols button, .tongues a, .last a { min-height: 34px; padding-block: 4px; text-align: left; transition: color 0.15s ease; }
.cols a:hover, .cols button:hover, .tongues a:hover, .last a:hover { color: #FFB01F; }
.tongues, .last { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.5rem; padding-block: 1.1rem; border-top: 1px solid rgb(var(--c-line)); }
.last { padding-bottom: 2rem; font: 500 1rem/1.4 var(--f-mono); color: rgb(var(--c-muted)); }
.last span { margin-right: auto; }
@media (max-width: 359px) { .brand { gap: 0.6rem; } .brand :deep(svg) { width: 50px; height: 60px; } .brand span { font-size: 2.55rem; } }
@media (min-width: 768px) { .over { grid-template-columns: auto minmax(0, 1fr); } .cols { grid-template-columns: 1.3fr 1.2fr 1fr 1fr; } }
@media (prefers-reduced-motion: reduce) { .foot::before { animation: none; } }
</style>
