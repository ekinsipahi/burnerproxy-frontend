<script setup lang="ts">
/**
 * The pool pages, one per pool, from app/data/money.ts. Any other single-segment
 * path that is not a page of its own is a 404 (static routes keep priority).
 * Prices: "from" only; the rate table is in the dashboard.
 */
import { COINS, FACTS, POOLS, SITE, usd } from '~/data/site'
import { findMoneyPage, MONEY_PAGES } from '~/data/money'

const route = useRoute()
const localePath = useLocalePath()
const requestURL = useSiteURL()
const { floor } = usePricing()

const page = findMoneyPage(String(route.params.slug || ''))
if (!page) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const pool = POOLS.find(p => p.slug === page.pool)!
const others = MONEY_PAGES.filter(m => m.slug !== page.slug).map(m => ({ to: `/${m.slug}`, pool: POOLS.find(p => p.slug === m.pool)! }))
await useIntlAlternates(page.pool)

useSeoMeta({
  title: page.title,
  description: page.description,
  ogTitle: page.h1,
  ogDescription: page.description,
  ogType: 'website',
})

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: `${pool.name} proxies`,
      description: page.description,
      image: `${requestURL.origin}/og.png`,
      brand: { '@type': 'Brand', name: SITE.name },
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
        { '@type': 'ListItem', position: 2, name: `${pool.name} proxies`, item: `${requestURL.origin}/${page.slug}` },
      ],
    },
  ],
}))
</script>

<template>
  <div>
    <!-- First screen: the pool, its price and its facts -->
    <section class="scanlines overflow-hidden">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <nav class="font-term text-[13px] text-muted" aria-label="Breadcrumb">
            <NuxtLink :to="localePath('/')" class="hover:text-fg" aria-label="Home">~</NuxtLink><span class="mx-1" aria-hidden="true">/</span><span class="text-brand">{{ pool.dir }}</span>
          </nav>
          <h1 class="h-display text-[clamp(1.85rem,3.9vw,3rem)]">{{ page.h1 }}</h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">{{ page.lead }}</p>
          <div class="flex flex-wrap items-end gap-x-6 gap-y-3">
            <span class="glow-amber font-term text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em] text-brand">
              <span class="text-lg tracking-normal text-soft">from </span>{{ usd(floor(page.pool)) }}<span class="text-lg tracking-normal text-soft">/GB</span>
            </span>
            <span class="pb-1 text-[15px] text-muted">the more you top up at once, the lower your rate</span>
          </div>
          <EmailStart :id="`start-${page.slug}`" class="mt-1" />
        </div>
        <TermWindow :title="`${pool.dir}spec`">
          <dl class="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-2.5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
            <dt class="term-amber">ips</dt><dd>{{ pool.what }}, IPv4</dd>
            <template v-for="row in pool.rows.slice(1)" :key="row[0]">
              <dt class="term-amber">{{ row[0] }}</dt><dd>{{ row[1] }}</dd>
            </template>
            <dt class="term-amber">login</dt><dd>username and password</dd>
            <dt class="term-amber">billing</dt><dd>per GB, from one wallet</dd>
            <dt class="term-amber">not here</dt><dd>one IP reserved for you</dd>
          </dl>
        </TermWindow>
      </div>
    </section>

    <!-- What this pool is for -->
    <section class="band-amber">
      <div class="container-x flex flex-col gap-x-6 gap-y-4 py-8 sm:flex-row sm:items-center">
        <h2 class="shrink-0 font-term text-[17px] font-extrabold tracking-[-0.045em]">Good for</h2>
        <ul class="flex min-w-0 flex-wrap gap-2.5">
          <li v-for="u in page.uses" :key="u" class="rounded-md border-2 border-term-bg px-3.5 py-1.5 font-term text-sm font-semibold tracking-[-0.03em]">{{ u }}</li>
        </ul>
      </div>
    </section>

    <!-- What to know about it -->
    <div class="container-x">
      <section v-for="(s, i) in page.sections" :key="s.h2" class="grid gap-x-14 gap-y-5 py-12 md:py-14 lg:grid-cols-[0.8fr_1.2fr]" :class="{ 'border-t-2 border-line': i }">
        <h2 class="h-section !text-[clamp(1.45rem,2.4vw,2rem)]">{{ s.h2 }}</h2>
        <div class="prose-site min-w-0 text-lg">
          <CodeBlock v-if="s.code" :code="s.code.body" lang="shell" :title="s.code.file" class="mb-5 text-base" />
          <p v-for="t in s.text" :key="t"><InlineCode :text="t" /></p>
          <p v-if="s.link"><NuxtLink :to="localePath(s.link.to)">{{ s.link.label }}</NuxtLink></p>
        </div>
      </section>
    </div>

    <!-- Paying for it -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h2 class="h-section !text-[clamp(1.45rem,2.4vw,2rem)]">One wallet, from ${{ FACTS.minCrypto }}</h2>
          <p class="text-lg text-soft">
            The same balance pays for all three pools. Crypto starts at ${{ FACTS.minCrypto }}, a card at ${{ FACTS.minCard }}, and the
            first top-up gets {{ FACTS.firstTopUpBonusPct }}% extra credit. Nothing renews and credit does not expire.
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
            <span class="font-term text-sm font-extrabold tracking-[-0.04em]">card</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="container-x py-16 md:py-20">
      <FaqMan :faqs="page.faqs" :section="`${pool.name} proxies, short answers`" />
    </section>

    <!-- The other pools -->
    <section class="border-t-2 border-line bg-surface">
      <div class="container-x grid gap-4 py-12 md:grid-cols-3">
        <NuxtLink v-for="o in others" :key="o.to" :to="localePath(o.to)" class="grid content-start gap-1 rounded-xl border-2 border-line bg-bg p-5 transition hover:border-brand">
          <span class="font-term text-lg font-extrabold tracking-[-0.05em] text-brand">{{ o.pool.name }} proxies</span>
          <span class="text-soft">{{ o.pool.what }}, from {{ usd(floor(o.pool.slug)) }}/GB</span>
        </NuxtLink>
        <NuxtLink :to="localePath('/locations')" class="grid content-start gap-1 rounded-xl border-2 border-line bg-bg p-5 transition hover:border-brand">
          <span class="font-term text-lg font-extrabold tracking-[-0.05em] text-brand">Locations</span>
          <span class="text-soft">the pool, country by country</span>
        </NuxtLink>
      </div>
    </section>

    <ClosingPrompt :id="`start-${page.slug}-end`" :note="`${pool.name.toLowerCase()} from ${usd(floor(page.pool))}/GB`">
      One email, ${{ FACTS.minCrypto }} in crypto, <em>and the login is yours</em>
    </ClosingPrompt>
  </div>
</template>
