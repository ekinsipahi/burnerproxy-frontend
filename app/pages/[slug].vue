<script setup lang="ts">
/**
 * Money pages: one per pool, from app/data/money.ts. Any other single-segment
 * path that is not a page of its own is a 404 (static routes keep priority).
 * Prices: "from" only; the rate table is in the dashboard.
 */
import { COINS, FACTS, POOLS, usd } from '~/data/site'
import { findMoneyPage, MONEY_PAGES } from '~/data/money'

const route = useRoute()
const localePath = useLocalePath()
const requestURL = useSiteURL()
const { floor } = usePricing()

const page = findMoneyPage(String(route.params.slug || ''))
if (!page) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const pool = POOLS.find(p => p.slug === page.pool)!
const others = MONEY_PAGES.filter(m => m.slug !== page.slug)
await useIntlAlternates(page.pool)

useSeoMeta({
  title: page.title,
  description: page.description,
  ogTitle: page.title,
  ogDescription: page.description,
  ogType: 'website',
})

const steps = [
  { n: '01', t: 'Open a line', d: `In the dashboard choose ${pool.name.toLowerCase()} and open a line: your own username and password for this pool.` },
  { n: '02', t: 'Pick where it exits', d: page.pool === 'residential' ? 'Choose the country, and a city where the pool covers it.' : 'Choose the country the exit IP should be in.' },
  { n: '03', t: 'Choose rotating or sticky', d: page.pool === 'residential' ? `Rotating gives every request a new IP; sticky keeps one for ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes.` : 'Rotating gives every request a new IP; sticky keeps one IP for a while.' },
  { n: '04', t: 'Copy the list', d: 'Choose HTTP or SOCKS5 and how many lines you want, then paste them into your tool.' },
]

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: `${pool.name} proxies`,
      description: page.description,
      brand: { '@type': 'Brand', name: 'BurnerProxy' },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: floor(page.pool).toFixed(2),
        availability: 'https://schema.org/InStock',
        url: `${requestURL.origin}/${page.slug}`,
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: page.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: requestURL.origin },
        { '@type': 'ListItem', position: 2, name: page.h1, item: `${requestURL.origin}/${page.slug}` },
      ],
    },
  ],
}))
</script>

<template>
  <div>
    <!-- First screen: the pool, its price and its facts -->
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div class="flex flex-col items-start gap-6">
          <nav class="font-term text-xs text-muted" aria-label="Breadcrumb">
            <NuxtLink :to="localePath('/')" class="hover:text-fg">~</NuxtLink><span class="mx-1">/</span><span class="text-brand">{{ pool.dir }}</span>
          </nav>
          <h1 class="h-display text-[clamp(2.25rem,5vw,4rem)]">{{ page.h1 }}</h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">{{ page.lead }}</p>
          <div class="flex flex-wrap items-end gap-x-6 gap-y-3">
            <span class="font-term text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-none tracking-[-0.07em] text-brand glow-amber">
              <span class="text-lg tracking-normal text-soft">from </span>{{ usd(floor(page.pool)) }}<span class="text-lg tracking-normal text-soft">/GB</span>
            </span>
            <span class="pb-1 font-term text-xs text-muted">the more you top up, the lower your rate</span>
          </div>
          <EmailStart :id="`start-${page.slug}`" />
        </div>
        <TermWindow :title="`${pool.dir}spec`">
          <dl class="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt class="term-amber">ips</dt><dd>{{ pool.what }}</dd>
            <template v-for="row in pool.rows" :key="row[0]">
              <dt class="term-amber">{{ row[0] }}</dt><dd>{{ row[1] }}</dd>
            </template>
            <dt class="term-amber">billing</dt><dd>per GB, from one wallet</dd>
            <dt class="term-amber">activation</dt><dd>instant</dd>
          </dl>
        </TermWindow>
      </div>
    </section>

    <!-- What people use it for -->
    <section class="bg-term-amber text-term-bg">
      <div class="container-x flex flex-col gap-5 py-10">
        <span class="font-term text-xs font-semibold uppercase tracking-[0.08em]">People use {{ pool.name.toLowerCase() }} proxies for</span>
        <ul class="flex flex-wrap gap-3">
          <li v-for="u in page.uses" :key="u" class="rounded-md border-2 border-term-bg px-4 py-2 font-term text-sm font-semibold">{{ u }}</li>
        </ul>
      </div>
    </section>

    <!-- Setting up a line -->
    <section class="container-x pb-6 pt-16">
      <div class="mb-8 flex flex-col gap-3">
        <span class="eyebrow">~/{{ pool.slug }}/setup</span>
        <h2 class="h-section">From a top-up to a working line</h2>
      </div>
      <ol class="flex flex-col">
        <li v-for="s in steps" :key="s.n" class="grid gap-x-10 gap-y-2 border-t-2 border-line py-7 md:grid-cols-[7rem_minmax(0,20rem)_minmax(0,1fr)]">
          <span class="font-term text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-none tracking-[-0.07em] text-brand">{{ s.n }}</span>
          <h3 class="font-term text-xl font-extrabold leading-snug tracking-[-0.05em]">{{ s.t }}</h3>
          <p class="text-lg text-soft">{{ s.d }}</p>
        </li>
      </ol>
    </section>

    <!-- Copy written for this page later (keyword-led), when the registry has it -->
    <section v-if="page.sections.length" class="container-x flex flex-col gap-12 py-16">
      <div v-for="s in page.sections" :key="s.h2" class="grid gap-x-14 gap-y-4 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 class="h-section">{{ s.h2 }}</h2>
        <div class="prose-site text-lg" v-html="s.html" />
      </div>
    </section>

    <!-- Paying for it -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-4">
          <span class="eyebrow">~/topup</span>
          <h2 class="h-section">Paid in crypto, from ${{ FACTS.minCrypto }}</h2>
          <p class="text-lg text-soft">
            Top up the wallet, and the same balance pays for every pool. The first top-up gets {{ FACTS.firstTopUpBonusPct }}% extra,
            credit never expires, and nobody asks who you are.
          </p>
          <NuxtLink :to="localePath('/crypto')" class="self-start font-term text-sm text-brand underline underline-offset-4">How a crypto top-up goes</NuxtLink>
        </div>
        <ul class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <li v-for="c in COINS" :key="c.slug" class="flex items-center gap-2.5 rounded-lg border-2 border-line bg-bg px-3 py-3">
            <CoinIcon :slug="c.slug" class="h-7 w-7 shrink-0" />
            <span class="font-term text-sm font-extrabold tracking-[-0.04em]">{{ c.ticker }}</span>
          </li>
          <li class="flex items-center gap-2.5 rounded-lg border-2 border-dashed border-line bg-bg px-3 py-3">
            <CoinIcon slug="card" class="h-7 w-7 shrink-0" />
            <span class="font-term text-sm font-extrabold tracking-[-0.04em]">card ${{ FACTS.minCard }}+</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="container-x py-20">
      <FaqMan :faqs="page.faqs" :section="`${pool.name.toUpperCase()} QUESTIONS`" />
    </section>

    <!-- The other pools -->
    <section class="border-t-2 border-line bg-surface">
      <div class="container-x flex flex-wrap items-center gap-x-8 gap-y-4 py-10 font-term text-sm">
        <span class="text-muted">other pools:</span>
        <NuxtLink v-for="o in others" :key="o.slug" :to="localePath(`/${o.slug}`)" class="text-brand underline underline-offset-4">{{ o.h1 }}</NuxtLink>
        <NuxtLink :to="localePath('/locations')" class="text-brand underline underline-offset-4">all locations</NuxtLink>
      </div>
    </section>

    <ClosingPrompt :id="`start-${page.slug}-end`" :note="`${page.h1.toLowerCase()} from ${usd(floor(page.pool))}/GB`">
      One email, ${{ FACTS.minCrypto }} in crypto, <em>and the line is yours.</em>
    </ClosingPrompt>
  </div>
</template>
