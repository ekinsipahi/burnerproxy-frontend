<script setup lang="ts">
/**
 * /pricing: the "from" prices, the rules in words, and a sum to work out a job.
 * The rate table by top-up size is shown only in the dashboard (owner's
 * decision, 2026-11-26).
 */
import { FACTS, POOLS, SITE, usd } from '~/data/site'

const localePath = useLocalePath()
const requestURL = useSiteURL()
const { floor } = usePricing()
const lowest = computed(() => usd(Math.min(...POOLS.map(p => floor(p.slug)))))

useSeoMeta({
  title: 'Proxy per GB: what a gigabyte costs, and why | BurnerProxy',
  description: () => `Proxy per GB, from ${lowest.value} a gigabyte. One wallet for three pools, a rate that falls with your largest top-up, nothing that renews. Work out what your job needs.`,
  ogTitle: 'Proxy per GB: one wallet, three rates, nothing that renews',
  ogDescription: 'What a gigabyte costs in each pool, what makes it cheaper, and how many your job needs.',
  ogType: 'website',
})

const rules = [
  { k: 'rate', title: 'Your largest single top-up sets the rate', body: 'The more you load at once, the less a gigabyte costs. The rate counts for every gigabyte from then on, also after smaller top-ups.' },
  { k: 'lock', title: 'It does not go back up', body: 'There is no month after which the rate resets, and no volume you have to keep up.' },
  { k: 'table', title: 'The whole table is in your dashboard', body: 'Here you see the lowest rate of each pool. After you sign up you see every step, for every pool, before you pay for anything.' },
  { k: 'credit', title: 'Credit stays until you use it', body: 'Nothing renews and nothing runs out at the end of a month.' },
  { k: 'wallet', title: 'One wallet for all three pools', body: 'Run one script on datacenter and the next on mobile. Both come off the same balance, each at its own rate.' },
]

const fixed: Array<[string, string]> = [
  ['crypto', `from $${FACTS.minCrypto}, every time`],
  ['card', `from $${FACTS.minCard}`],
  ['first top-up', `+${FACTS.firstTopUpBonusPct}% credit, by itself`],
  ['open a line', 'about 1 GB of credit at your rate'],
  ['referrals', `${FACTS.referralPct}% of what they top up, to your wallet`],
  ['subscription', 'none'],
]

const faqs = [
  { q: 'Is there a trial?', a: `No. The smallest way to test is a $${FACTS.minCrypto} top-up in crypto. The first top-up is credited with ${FACTS.firstTopUpBonusPct}% extra, and unused credit does not expire.` },
  { q: 'How is traffic counted?', a: 'Per line, by the gigabyte: a thousand million bytes. The dashboard shows what each line used on each day, and that amount times your rate leaves the wallet.' },
  { q: 'How much credit opens a line?', a: `About 1 GB at your rate, in any pool. A $${FACTS.minCrypto} top-up covers that.` },
  { q: 'Do rotation, hold time or SOCKS5 cost extra?', a: 'No. The pool and your rate make the price of a gigabyte. How you use the line does not change it.' },
  { q: 'Is there a price per IP, per port or per month?', a: 'No. You can build as many entries as you like on a line and pay only for what goes through them.' },
  { q: 'Can I get money back?', a: 'Credit you have not used is covered by the refund policy.', link: { to: '/refund-policy', label: 'When and how' } },
]

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      itemListElement: POOLS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: `${p.name} proxies`,
          description: p.summary,
          image: `${requestURL.origin}/og.png`,
          brand: { '@type': 'Brand', name: SITE.name },
          offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: floor(p.slug).toFixed(2), availability: 'https://schema.org/InStock', url: `${requestURL.origin}/pricing` },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x flex flex-col items-start gap-6 py-14 md:py-20">
        <span class="eyebrow">~/pricing</span>
        <h1 class="h-display max-w-4xl text-[clamp(2rem,4.6vw,3.6rem)]">Proxy per GB: one wallet, three rates, <span class="glow-amber text-brand">nothing that renews</span></h1>
        <p class="max-w-2xl text-xl leading-relaxed text-soft">
          You load a wallet and traffic comes off it by the gigabyte. There is no plan, no price per IP and no price per port.
          Pick a pool to see what it is for.
        </p>
      </div>
    </section>

    <section class="container-x pb-16 md:pb-20">
      <h2 class="sr-only">The three pools and their lowest rates</h2>
      <PoolBrowser />
    </section>

    <!-- The rules, in words -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-start gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div class="flex flex-col gap-4">
          <h2 class="h-section">What makes a gigabyte cheaper</h2>
          <p class="text-lg text-soft">One thing only: how much you load at once.</p>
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
      </div>
    </section>

    <!-- Working out a job -->
    <section class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-[1fr_1.1fr]">
      <div class="flex flex-col gap-4">
        <h2 class="h-section">Proxy bandwidth pricing, worked out for your job</h2>
        <p class="text-lg text-soft">
          Pages times size. The size is in your browser: open the developer tools, then Network, load the page once and read
          “transferred” at the bottom. A script that skips pictures needs far less than a browser that loads them.
        </p>
        <p class="text-[15px] text-muted">The amounts use the lowest rate of each pool. After a small top-up your rate is higher, and the dashboard shows it before you pay.</p>
        <p class="text-[15px]"><NuxtLink :to="localePath('/python-proxy#playwright')" class="text-brand underline underline-offset-2">How to stop a browser from loading pictures</NuxtLink></p>
      </div>
      <GigabyteMath />
    </section>

    <!-- The fixed figures -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h2 class="h-section">The figures around it</h2>
          <p class="text-lg text-soft">The same for every pool and every customer.</p>
          <NuxtLink :to="localePath('/crypto')" class="self-start font-term text-sm text-brand underline underline-offset-4">Which coins, and how a top-up goes</NuxtLink>
        </div>
        <TermWindow title="billing.conf">
          <div v-for="f in fixed" :key="f[0]" class="grid grid-cols-[minmax(0,8.25rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ f[0] }}</span><span>= {{ f[1] }}</span></div>
        </TermWindow>
      </div>
    </section>

    <section class="container-x py-16 md:py-20">
      <FaqMan :faqs="faqs" section="About the bill" />
    </section>

    <ClosingPrompt id="start-pricing" note="you see the whole rate table before you pay">
      From {{ lowest }} a GB, <em>starting with ${{ FACTS.minCrypto }}</em>
    </ClosingPrompt>
  </div>
</template>
