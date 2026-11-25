<script setup lang="ts">
import { FACTS, POOLS, topUp, usd, type PoolSlug } from '~/data/site'

const { ladder, entry, floor } = usePricing()

useSeoMeta({
  title: 'Proxy Pricing — Pay per GB, No Subscription | BurnerProxy',
  description: 'Residential, mobile and datacenter proxies billed per GB. Your biggest single top-up sets your rate and it stays. Crypto from $5, card from $15, credit never expires.',
  ogTitle: 'BurnerProxy pricing — pay per GB',
  ogDescription: 'One wallet, three pools, no subscription. The price per GB drops as your top-ups grow.',
  ogType: 'website',
})

// Every top-up threshold that appears on any ladder, and each pool's rate at it.
const thresholds = computed(() => [...new Set(POOLS.flatMap(p => ladder(p.slug).map(r => r[0])))].sort((a, b) => a - b))
function rateAt(slug: PoolSlug, amount: number) {
  let rate = ladder(slug)[0]![1]
  for (const [min, price] of ladder(slug)) if (amount >= min) rate = price
  return rate
}

const rules = [
  { k: 'rate', title: 'Your biggest single top-up sets the rate', body: 'Top up $250 once and every gigabyte after that is billed at the $250 rate, on later top-ups too, however small they are.' },
  { k: 'lock', title: 'A rate you unlock stays unlocked', body: 'It does not reset next month and it does not drop back if you top up less later.' },
  { k: 'credit', title: 'Credit never expires', body: 'There is no plan and nothing renews. What you do not use stays in the wallet.' },
  { k: 'wallet', title: 'One wallet, three pools', body: 'The same balance pays for residential, mobile and datacenter traffic, each at its own rate.' },
]

const faqs = [
  { q: 'Is there a free trial?', a: `No. The smallest way to try it is a $${FACTS.minCrypto} crypto top-up, which your first time is credited with ${FACTS.firstTopUpBonusPct}% extra.` },
  { q: 'How is traffic counted?', a: 'Traffic through your lines is metered to the megabyte and taken from your wallet at your rate.' },
  { q: 'Do I need a minimum balance to open a line?', a: 'A residential line opens with any balance. Mobile and datacenter lines open once the wallet holds about 1 GB of credit at your rate.' },
  { q: 'Does rotating, sticky, HTTP or SOCKS5 change the price?', a: 'No. The pool and your rate decide the price per GB. How you use a line does not.' },
  { q: 'Can I get money back?', a: 'Unused credit is covered by the refund policy, which says when and how.', link: { to: '/refund-policy', label: 'Read the refund policy' } },
  { q: 'Do you pay for referrals?', a: `Yes. You get ${FACTS.referralPct}% of every top-up made by people you refer, credited to your wallet. Your link is in the dashboard.` },
]

const requestURL = useSiteURL()
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: POOLS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `${p.name} proxies`,
      description: p.summary,
      brand: { '@type': 'Brand', name: 'BurnerProxy' },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: floor(p.slug).toFixed(2),
        highPrice: entry(p.slug).toFixed(2),
        offerCount: ladder(p.slug).length,
        availability: 'https://schema.org/InStock',
        url: `${requestURL.origin}/pricing`,
      },
    },
  })),
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x flex flex-col items-start gap-6 py-14 md:py-20">
        <span class="eyebrow">~/pricing</span>
        <h1 class="h-display max-w-4xl text-[clamp(2.25rem,5vw,4rem)]">Pay per GB. The more you top up, <span class="glow-amber text-brand">the less each one costs.</span></h1>
        <p class="max-w-2xl text-xl leading-relaxed text-soft">
          No plans and no subscription. You load a wallet, traffic is metered to the megabyte, and your rate is set by your biggest
          single top-up.
        </p>
      </div>
    </section>

    <!-- The three floor prices, loud -->
    <section class="bg-term-amber text-term-bg">
      <div class="container-x grid gap-x-8 gap-y-8 py-10 sm:grid-cols-3">
        <div v-for="p in POOLS" :key="p.slug" class="flex flex-col gap-1.5">
          <span class="font-term text-xs font-semibold uppercase tracking-[0.08em]">{{ p.name }}</span>
          <span class="font-term text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em]">{{ usd(floor(p.slug)) }}<span class="text-lg tracking-normal">/GB</span></span>
          <span class="font-term text-xs font-semibold">at the top of the ladder · starts at {{ usd(entry(p.slug)) }}</span>
        </div>
      </div>
    </section>

    <section class="container-x flex flex-col gap-10 py-20">
      <div class="flex flex-col gap-3">
        <span class="eyebrow">~/pools</span>
        <h2 class="h-section">Pick a pool, read its ladder</h2>
      </div>
      <PoolBrowser />
    </section>

    <!-- All three ladders in one table -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x flex flex-col gap-8 py-20">
        <div class="flex flex-col gap-3">
          <span class="eyebrow">~/ladder.tsv</span>
          <h2 class="h-section">All three ladders, side by side</h2>
          <p class="max-w-2xl text-lg text-soft">Find your biggest single top-up in the first column. The row is your price per GB in each pool.</p>
        </div>
        <div class="overflow-x-auto rounded-lg border-2 border-line bg-bg">
          <table class="w-full min-w-[34rem] border-collapse text-left font-term text-sm">
            <caption class="sr-only">Price per GB by biggest single top-up, for each pool</caption>
            <thead>
              <tr class="border-b-2 border-line text-xs uppercase tracking-[0.08em] text-muted">
                <th scope="col" class="px-5 py-4 font-semibold">Biggest top-up</th>
                <th v-for="p in POOLS" :key="p.slug" scope="col" class="px-5 py-4 text-right font-semibold text-brand">{{ p.dir }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(amount, i) in thresholds" :key="amount" class="border-t border-line" :class="i === thresholds.length - 1 ? 'bg-brand/10' : ''">
                <th scope="row" class="px-5 py-3.5 font-semibold">{{ topUp(amount) }}</th>
                <td v-for="p in POOLS" :key="p.slug" class="px-5 py-3.5 text-right" :class="rateAt(p.slug, amount) === floor(p.slug) ? 'font-extrabold text-brand' : ''">{{ usd(rateAt(p.slug, amount)) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <dl class="kv max-w-2xl !grid-cols-[minmax(0,11rem)_minmax(0,1fr)] !text-sm">
          <dt>crypto top-up</dt><dd>from ${{ FACTS.minCrypto }}, every time</dd>
          <dt>card top-up</dt><dd>from ${{ FACTS.minCard }}</dd>
          <dt>first top-up</dt><dd>+{{ FACTS.firstTopUpBonusPct }}% credit, automatic</dd>
          <dt>subscription</dt><dd>none</dd>
        </dl>
      </div>
    </section>

    <!-- The rules of the ladder -->
    <section class="container-x grid items-start gap-x-14 gap-y-10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <div class="flex flex-col gap-3">
        <span class="eyebrow">~/rules</span>
        <h2 class="h-section">How the ladder works</h2>
      </div>
      <dl class="flex flex-col">
        <div v-for="r in rules" :key="r.k" class="grid gap-x-6 gap-y-1 border-t-2 border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
          <span class="font-term text-sm font-semibold text-brand" aria-hidden="true">{{ r.k }}</span>
          <div class="flex flex-col gap-1.5">
            <dt class="text-xl font-semibold leading-snug">{{ r.title }}</dt>
            <dd class="text-soft">{{ r.body }}</dd>
          </div>
        </div>
      </dl>
    </section>

    <section class="border-t-2 border-line bg-surface">
      <div class="container-x py-20">
        <FaqMan :faqs="faqs" section="PRICING QUESTIONS" />
      </div>
    </section>

    <ClosingPrompt id="start-pricing" :note="`your rate only ever goes down from ${usd(entry('residential'))}/GB`">
      Start at {{ usd(entry('residential')) }}/GB <em>with ${{ FACTS.minCrypto }}.</em>
    </ClosingPrompt>
  </div>
</template>
