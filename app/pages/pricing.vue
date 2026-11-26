<script setup lang="ts">
/**
 * /pricing — "from" prices and the rules in words. The rate table by top-up
 * size is shown only in the dashboard (owner's decision, 2026-11-26).
 */
import { FACTS, POOLS, usd } from '~/data/site'
import { MONEY_PAGES } from '~/data/money'

const localePath = useLocalePath()
const { floor } = usePricing()

useSeoMeta({
  title: 'Proxy Pricing — From $0.99/GB, No Subscription | BurnerProxy',
  description: 'Residential, mobile and datacenter proxies billed per GB, from $0.99/GB. Your rate drops as your top-ups grow. Crypto from $5, card from $15, credit never expires.',
  ogTitle: 'BurnerProxy pricing — from $0.99/GB',
  ogDescription: 'One wallet, three pools, no subscription. The more you top up, the lower your rate.',
  ogType: 'website',
})

const rules = [
  { k: 'rate', title: 'Your biggest single top-up sets the rate', body: 'The larger the top-up, the lower your price per GB, and it applies to every gigabyte after it, on later top-ups too, however small they are.' },
  { k: 'lock', title: 'A rate you unlock stays unlocked', body: 'It does not reset next month and it does not drop back if you top up less later.' },
  { k: 'table', title: 'The full table is in your dashboard', body: 'Once you sign up you see every step of the rate table for each pool, and which one you are on.' },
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

const fixed: Array<[string, string]> = [
  ['crypto top-up', `from $${FACTS.minCrypto}, every time`],
  ['card top-up', `from $${FACTS.minCard}`],
  ['first top-up', `+${FACTS.firstTopUpBonusPct}% credit, automatic`],
  ['referrals', `${FACTS.referralPct}% of their top-ups, to your wallet`],
  ['subscription', 'none'],
  ['credit', 'never expires'],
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
        availability: 'https://schema.org/InStock',
        url: `${requestURL.origin}/pricing`,
      },
    },
  })),
}))
const moneyFor = (slug: string) => MONEY_PAGES.find(m => m.pool === slug)
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x flex flex-col items-start gap-6 py-14 md:py-20">
        <span class="eyebrow">~/pricing</span>
        <h1 class="h-display max-w-4xl text-[clamp(2.25rem,5vw,4rem)]">Pay per GB, <span class="glow-amber text-brand">from $0.99.</span></h1>
        <p class="max-w-2xl text-xl leading-relaxed text-soft">
          No plans and no subscription. You load a wallet, traffic is metered to the megabyte, and the more you top up, the lower
          your rate.
        </p>
      </div>
    </section>

    <!-- The three "from" prices, loud -->
    <section class="bg-term-amber text-term-bg">
      <div class="container-x grid gap-x-8 gap-y-8 py-10 sm:grid-cols-3">
        <div v-for="p in POOLS" :key="p.slug" class="flex flex-col gap-1.5">
          <span class="font-term text-xs font-semibold uppercase tracking-[0.08em]">{{ p.name }}</span>
          <span class="font-term text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em]"><span class="text-lg tracking-normal">from </span>{{ usd(floor(p.slug)) }}<span class="text-lg tracking-normal">/GB</span></span>
          <NuxtLink v-if="moneyFor(p.slug)" :to="localePath(`/${moneyFor(p.slug)!.slug}`)" class="font-term text-xs font-semibold underline underline-offset-4">About {{ p.name.toLowerCase() }}</NuxtLink>
        </div>
      </div>
    </section>

    <!-- The rules, in words -->
    <section class="container-x grid items-start gap-x-14 gap-y-10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <div class="flex flex-col gap-4">
        <span class="eyebrow">~/rules</span>
        <h2 class="h-section">How your rate works</h2>
        <p class="text-lg text-soft">Everything that sets the price of a gigabyte, and nothing else.</p>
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

    <!-- The fixed figures -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-4">
          <span class="eyebrow">~/billing.conf</span>
          <h2 class="h-section">What never changes</h2>
          <p class="text-lg text-soft">The figures around the rate: the same for every pool and every customer.</p>
        </div>
        <TermWindow title="billing.conf">
          <div v-for="f in fixed" :key="f[0]" class="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ f[0] }}</span><span>= {{ f[1] }}</span></div>
        </TermWindow>
      </div>
    </section>

    <section class="container-x py-20">
      <FaqMan :faqs="faqs" section="PRICING QUESTIONS" />
    </section>

    <ClosingPrompt id="start-pricing" note="your rate only goes down as your top-ups grow">
      From $0.99/GB, <em>starting with ${{ FACTS.minCrypto }}.</em>
    </ClosingPrompt>
  </div>
</template>
