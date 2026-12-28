<script setup lang="ts">
/**
 * /pricing: the "from" prices, the rules in words, what a page costs in the
 * end, a sum to work out a job, and the three units shops charge in.
 * The rate table by top-up size is shown only in the dashboard (owner's
 * decision, 2026-11-26).
 */
import { FACTS, POOLS, SITE, usd, type PoolSlug } from '~/data/site'

const localePath = useLocalePath()
const requestURL = useSiteURL()
const { floor } = usePricing()
const lowest = computed(() => usd(Math.min(...POOLS.map(p => floor(p.slug)))))

useSeoMeta({
  title: 'Buy cheap proxies per GB, after doing the math | BurnerProxy',
  description: () => `Cheap proxies by the gigabyte, from ${lowest.value}: what a page costs in each pool, when a low price turns into a high one, and a calculator for your own job.`,
  ogTitle: 'Cheap proxy servers by the GB: one wallet, three rates, nothing that renews',
  ogDescription: 'What a gigabyte costs in each pool, what makes it cheaper, and how many your job needs.',
  ogType: 'website',
})

const rules = [
  { k: 'rate', title: 'Your largest single top-up sets the rate', body: 'Load more in one go and a gigabyte costs less. You keep the step you reached, also after smaller top-ups. Once a single top-up was $1,000 or more, everything you have ever paid in counts together.' },
  { k: 'lock', title: 'The step you reach is yours', body: 'A smaller top-up does not undo it, no month resets it, and there is no volume to keep up.' },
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

/** One job at the lowest rate of each pool: 10,000 pages of 100 KB are 1 GB. */
const ORDER = ['datacenter', 'residential', 'mobile'] as const
const receipt = computed(() => ORDER.map(slug => ({ slug, name: POOLS.find(p => p.slug === slug)!.name, all: usd(floor(slug)), half: usd(floor(slug) * 2) })))
/** Pages in a hundred that may go missing before the next pool, with all of them, is the better buy. */
const spare = computed(() => {
  const missing = (cheap: PoolSlug, dear: PoolSlug) => Math.round((100 - (floor(cheap) / floor(dear)) * 100) / 5) * 5
  return { datacenter: missing('datacenter', 'residential'), residential: missing('residential', 'mobile') }
})

const units = [
  { unit: 'Per IP', what: 'You rent a number of addresses, by the month.', cheap: 'The job needs those same addresses all month.', dear: 'They wait for work, or the job needs new ones.', here: false },
  { unit: 'Per month', what: 'One flat price, for a fixed number of connections.', cheap: 'It runs at full speed, day and night.', dear: 'You work on weekdays. The bill works on Sundays too.', here: false },
  { unit: 'Per GB', what: 'You pay for what went through.', cheap: 'Jobs come and go, and the pages are light.', dear: 'Video, big downloads, a browser that loads every picture.', here: true },
]

const faqs = computed(() => [
  { q: 'How much do proxies cost for a small job?', a: `10,000 pages of 100 KB are 1 GB. At the lowest rates that is ${usd(floor('datacenter'))} on datacenter, ${usd(floor('residential'))} on residential and ${usd(floor('mobile'))} on mobile. After a small top-up your rate is higher, and the dashboard shows it before you pay.` },
  { q: 'Is there a proxy subscription?', a: 'No. Pay as you go proxies work the other way round: the wallet goes down when traffic goes through, and stands still when nothing does.' },
  { q: 'Are there cheap premium proxies?', a: 'There are cheap proxies with that word in front. A premium private proxy even has two of them, and neither says how many people share the exit. It has no definition, so ask a cheap proxy provider for the two things that have one: the price of a gigabyte and the kind of IP.' },
  { q: 'Mobile 4G proxies: price by the day, the month or the gigabyte?', a: `By the gigabyte here, from ${usd(floor('mobile'))}. Cheap 4G proxies by the month are cheap for whoever keeps them busy all month. To buy cheap mobile proxy traffic, do most of the pages on another pool.` },
  { q: 'Is there a trial?', a: `No. The smallest way to test is a $${FACTS.minCrypto} top-up in crypto. Your first one gets ${FACTS.firstTopUpBonusPct}% on top, and unused credit does not expire.` },
  { q: 'What counts as a gigabyte?', a: 'Everything that goes through the line: pages, headers, pictures, and the tries that came back as an error. The dashboard shows what each line used on each day, and that amount times your rate leaves the wallet.' },
  { q: 'How much credit opens a line?', a: `About 1 GB at your rate, in any pool. A $${FACTS.minCrypto} top-up covers that. Every open line keeps its own gigabyte set aside, so a second line needs about 1 GB of credit on top.` },
  { q: 'Do rotation, hold time or SOCKS5 cost extra?', a: 'No. The pool and your rate make the price of a gigabyte. How you use the line does not change it. What you buy, proxy, SOCKS 5, HTTP, rotation and hold, is one thing at one rate.' },
  { q: 'Do I get leftover credit back?', a: 'Credit you have not used is covered by the refund policy.', link: { to: '/refund-policy', label: 'When and how' } },
])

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
      mainEntity: faqs.value.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x flex flex-col items-start gap-6 py-14 md:py-20">
        <span class="eyebrow">~/pricing</span>
        <h1 class="h-display max-w-4xl text-[clamp(2rem,4.6vw,3.6rem)]">Cheap proxy servers by the GB: one wallet, three rates, <span class="glow-amber text-brand">nothing that renews</span></h1>
        <p class="max-w-2xl text-xl leading-relaxed text-soft">
          You pay for a proxy per GB: load a wallet, and traffic comes off it. What makes a cheap proxy service is mostly what is not
          on the bill: no plan, no price per IP, no price per port. Pick a pool to see what it is for.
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
          <h2 class="h-section">How to buy cheap proxies cheaper</h2>
          <p class="text-lg text-soft">Up to $1,000 one thing counts: how much you load at once.</p>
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

    <!-- What a page costs in the end -->
    <section class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-[1fr_1.1fr]">
      <div class="flex flex-col gap-4">
        <h2 class="h-section">Buy proxies cheap, not twice</h2>
        <p class="text-lg text-soft">
          Nobody should buy cheap proxy server access by the tag alone. The cheapest proxy is the one that answers: a failed try goes
          through the meter as well, and the pages that did come back have to carry it.
        </p>
        <p class="text-lg text-soft">
          Found a cheap proxy? Buy the smallest amount, ask for the page you need twenty times and count what comes back.
          <NuxtLink :to="localePath('/#provider')" class="text-brand underline underline-offset-2">The loop that counts for you</NuxtLink>
        </p>
        <p class="text-soft">Cheap paid proxies still beat an open list. There the price is your afternoon.</p>
      </div>
      <div class="grid gap-4">
        <h3 class="font-term text-[17px] font-bold leading-snug tracking-[-0.045em]">When a cheap proxy server turns expensive</h3>
        <TermWindow title="10,000 pages, 100 KB each">
          <table class="w-full border-collapse text-left">
            <thead class="term-dim"><tr><th class="pb-2 pr-3 font-normal">pages back</th><th class="pb-2 pr-3 text-right font-normal">all</th><th class="pb-2 text-right font-normal">1 in 2</th></tr></thead>
            <tbody>
              <tr v-for="r in receipt" :key="r.slug" class="border-t border-term-line">
                <th scope="row" class="py-2 pr-3 font-normal">{{ r.name }}</th><td class="py-2 pr-3 text-right font-semibold">{{ r.all }}</td><td class="term-amber py-2 text-right font-semibold">{{ r.half }}</td>
              </tr>
            </tbody>
          </table>
          <template #footer><span class="font-term text-xs text-term-muted"># lowest rates, a failed try counted like a full page</span></template>
        </TermWindow>
        <p class="text-soft">
          The cheapest proxies on this list, the datacenter ones, stay the better buy until about {{ spare.datacenter }} pages in 100 go
          missing. Then the same script costs less on residential. From there to mobile the line is at about {{ spare.residential }}.
        </p>
      </div>
    </section>

    <!-- Working out a job -->
    <section id="sum" class="scroll-mt-20 border-t-2 border-line"><div class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-[1fr_1.1fr]">
      <div class="flex flex-col gap-4">
        <h2 class="h-section">Proxy bandwidth pricing, worked out for your job</h2>
        <p class="text-lg text-soft">
          Pages times size. The size is in your browser: open the developer tools, then Network, load the page once and read
          “transferred” at the bottom. A script that skips pictures needs far less than a browser that loads them.
        </p>
        <div>
          <h3 class="font-term text-[17px] font-bold leading-snug tracking-[-0.045em]">An example: proxies for price monitoring</h3>
          <p class="mt-1.5 text-soft">
            10,000 product pages a night, 100 KB each, make 1 GB a night and 30 GB a month: from {{ usd(floor('datacenter') * 30) }} on datacenter, from
            {{ usd(floor('residential') * 30) }} on residential. A night off costs nothing.
          </p>
        </div>
        <p class="text-[15px] text-muted">The amounts use the lowest rate of each pool. After a small top-up your rate is higher, and the dashboard shows it before you pay.</p>
        <p class="text-[15px]"><NuxtLink :to="localePath('/python-proxy#playwright')" class="text-brand underline underline-offset-2">How to stop a browser from loading pictures</NuxtLink></p>
      </div>
      <GigabyteMath />
    </div></section>

    <!-- Three units -->
    <section id="compare" class="scroll-mt-20 border-t-2 border-line bg-surface">
      <div class="container-x py-16 md:py-20">
        <div class="grid max-w-3xl gap-4">
          <h2 class="h-section">Price comparison: proxies per IP, per month, per GB</h2>
          <p class="text-lg text-soft">
            From provider to provider, proxy pricing comes in three units, and the cheapest proxy providers on a list rarely use the same one. That is how cheap
            proxy providers turn out expensive without ever raising a price.
          </p>
        </div>
        <div class="mt-9 grid gap-4 md:grid-cols-3">
          <div v-for="u in units" :key="u.unit" class="grid content-start gap-3 rounded-2xl border-2 p-6" :class="u.here ? 'border-brand bg-bg' : 'border-line'">
            <h3 class="font-term text-[19px] font-bold tracking-[-0.045em]" :class="{ 'text-brand': u.here }">{{ u.unit }}</h3>
            <p>{{ u.what }}</p>
            <p class="text-soft"><b class="font-term text-sm tracking-[-0.03em] text-fg">cheap when</b><br>{{ u.cheap }}</p>
            <p class="text-soft"><b class="font-term text-sm tracking-[-0.03em] text-fg">expensive when</b><br>{{ u.dear }}</p>
            <p class="font-term text-sm font-semibold tracking-[-0.03em]" :class="u.here ? 'text-brand' : 'text-muted'">{{ u.here ? 'this shop' : 'not sold here' }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- The fixed figures -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h2 class="h-section">The figures around it</h2>
          <p class="text-lg text-soft">They do not depend on the pool, or on who you are.</p>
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
