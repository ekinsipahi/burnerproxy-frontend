<script setup lang="ts">
import { COINS, FACTS, HOME_FAQS, IS_LIST, IS_NOT_LIST, RECORDS, usd } from '~/data/site'

const localePath = useLocalePath()
const { floor } = usePricing()
await useIntlAlternates('home')

useSeoMeta({
  title: 'BurnerProxy — Rotating Proxies Paid in Crypto, No ID',
  description: 'Residential, mobile and datacenter proxies in 180+ countries. A new exit IP on every request, pay per GB in crypto from $5, no ID and no activity logs.',
  ogTitle: 'BurnerProxy — new request, new IP',
  ogDescription: 'Rotating proxies in 180+ countries, paid per GB in crypto from $5. No ID, no activity logs.',
  ogType: 'website',
})

const figures = [
  { v: FACTS.pool, k: 'IPs in the pool' },
  { v: FACTS.countries, k: 'countries' },
  { v: FACTS.uptime, k: 'uptime' },
  { v: `$${FACTS.minCrypto}`, k: 'to start, in crypto' },
]

const specs: Array<[string, string]> = [
  ['ip reputation', 'checked continuously'],
  ['protocols', 'HTTP(S) · SOCKS5'],
  ['sessions', `rotating · sticky ${FACTS.stickyMinMinutes}–${FACTS.stickyMaxMinutes} min`],
  ['targeting', 'country, often city'],
  ['connections', 'unlimited'],
  ['activation', 'instant'],
]

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div>
    <!-- First screen: the offer in one pane, the product working in the other -->
    <section class="scanlines">
      <div class="container-x grid items-stretch gap-8 py-12 md:py-16 lg:grid-cols-[1.02fr_1fr]">
        <div class="pane flex flex-col items-start gap-6 px-6 pb-8 pt-10 sm:px-9">
          <span class="pane-label">pane 0 · offer</span>
          <span class="eyebrow">// residential · mobile · datacenter proxies</span>
          <h1 class="h-display text-[clamp(2.5rem,5.6vw,4.75rem)]">
            <span class="block">New request.</span>
            <span class="glow-amber block text-brand">New IP.</span>
          </h1>
          <p class="max-w-xl text-lg leading-relaxed text-soft">
            BurnerProxy sends your traffic out through {{ FACTS.pool }} real IPs in {{ FACTS.countries }} countries. The site logs the
            exit IP, not yours. We work in crypto: top up from ${{ FACTS.minCrypto }}, with no ID check.
          </p>
          <EmailStart id="start-top" />
          <span class="font-term text-[13px] leading-7 text-muted">
            from {{ usd(floor('residential')) }}/GB · crypto from ${{ FACTS.minCrypto }} · no KYC · no activity logs
          </span>
        </div>
        <ExitDemo />
      </div>
    </section>

    <!-- The four numbers, loud -->
    <section class="bg-term-amber text-term-bg">
      <dl class="container-x grid grid-cols-2 gap-x-8 gap-y-8 py-10 lg:grid-cols-4">
        <div v-for="f in figures" :key="f.k" class="flex flex-col-reverse gap-2">
          <dt class="font-term text-xs font-semibold uppercase tracking-[0.08em]">{{ f.k }}</dt>
          <dd class="font-term text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-none tracking-[-0.07em]">{{ f.v }}</dd>
        </div>
      </dl>
    </section>

    <!-- What a proxy changes, as a diff -->
    <section class="container-x grid items-center gap-x-14 gap-y-10 py-20 lg:grid-cols-2">
      <div class="flex flex-col items-start gap-5">
        <span class="eyebrow">~/access.log</span>
        <h2 class="h-section">What the site writes in its log</h2>
        <p class="text-lg text-soft">
          One visit, before and after. The three lines that pointed at you now point at an exit IP from the pool. Swap it on every
          request, or hold it for up to {{ FACTS.stickyMaxMinutes }} minutes.
        </p>
        <p class="text-[15px] text-muted">
          Straight talk: a proxy changes the IP a site sees. It does not hide your browser fingerprint or the accounts you sign in to.
          <NuxtLink :to="localePath('/what-we-keep')" class="text-brand underline underline-offset-2">What a proxy does and does not do</NuxtLink>
        </p>
      </div>
      <LogDiff />
    </section>

    <!-- The pool -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-start gap-x-14 gap-y-12 py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-8">
          <div class="flex flex-col gap-3">
            <span class="eyebrow">~/pool</span>
            <h2 class="h-section">The pool, in detail</h2>
          </div>
          <dl class="flex flex-col gap-4 font-term text-sm">
            <div v-for="s in specs" :key="s[0]" class="leader">
              <dt class="text-muted">{{ s[0] }}</dt><i aria-hidden="true" /><dd class="font-semibold">{{ s[1] }}</dd>
            </div>
          </dl>
        </div>
        <CountryBars />
      </div>
    </section>

    <!-- Pools and prices -->
    <section class="container-x flex flex-col gap-10 py-20">
      <div class="flex flex-col gap-3">
        <span class="eyebrow">~/pools</span>
        <h2 class="h-section">Three pools. Pay per GB.</h2>
        <p class="max-w-2xl text-lg text-soft">
          Pick a pool to see what it is for. The more you top up, the lower your rate, and a rate you unlock stays unlocked.
          Your full rate table is in the dashboard.
        </p>
      </div>
      <PoolBrowser />
      <NuxtLink :to="localePath('/pricing')" class="self-start font-term text-sm text-brand underline underline-offset-4">How pricing works</NuxtLink>
    </section>

    <!-- Records and payments, as two files -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-start gap-x-10 gap-y-14 py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-6">
          <div class="flex flex-col gap-3">
            <span class="eyebrow">~/retention.conf</span>
            <h2 class="h-section">We keep what billing needs. Nothing else.</h2>
          </div>
          <div class="term !shadow-none">
            <div class="term-body !leading-8">
              <div class="term-dim"># kept</div>
              <div v-for="r in RECORDS.filter(x => x.kept)" :key="r.key" class="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ r.key }}</span><span>= {{ r.value }}</span></div>
              <div class="term-dim mt-3"># not kept</div>
              <div v-for="r in RECORDS.filter(x => !x.kept)" :key="r.key" class="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ r.key }}</span><span>= {{ r.value }}</span></div>
            </div>
          </div>
          <NuxtLink :to="localePath('/what-we-keep')" class="self-start font-term text-sm text-brand underline underline-offset-4">Every record, explained</NuxtLink>
        </div>
        <div class="flex flex-col gap-6">
          <div class="flex flex-col gap-3">
            <span class="eyebrow">~/topup --help</span>
            <h2 class="h-section">We work in crypto.</h2>
          </div>
          <div class="term !shadow-none">
            <dl class="term-body grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 !leading-7">
              <dt class="term-amber">amount</dt><dd>from ${{ FACTS.minCrypto }} in crypto, every time</dd>
              <dt class="term-amber">coin</dt>
              <dd class="flex flex-wrap gap-2">
                <span v-for="c in COINS" :key="c.slug" class="inline-flex items-center gap-1.5 rounded border border-[#5C4E33] px-2 py-0.5">
                  <CoinIcon :slug="c.slug" class="h-4 w-4" />{{ c.ticker }}
                </span>
              </dd>
              <dt class="term-amber">first</dt><dd>+{{ FACTS.firstTopUpBonusPct }}% credit on your first top-up</dd>
              <dt class="term-amber">id</dt><dd>none asked</dd>
              <dt class="term-amber">card</dt><dd>works too, from ${{ FACTS.minCard }}</dd>
            </dl>
          </div>
          <NuxtLink :to="localePath('/crypto')" class="self-start font-term text-sm text-brand underline underline-offset-4">How a crypto top-up goes</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Quick start -->
    <section class="container-x grid items-center gap-x-14 gap-y-10 py-20 lg:grid-cols-2">
      <div class="flex flex-col items-start gap-5">
        <span class="eyebrow">~/quickstart</span>
        <h2 class="h-section">Two steps in the dashboard, one line in your tool</h2>
        <p class="text-lg text-soft">
          Nothing to install. HOST and PORT are the ones shown on your line; USER and PASS come with it. Everything the dashboard does
          is also in the API.
        </p>
        <NuxtLink :to="localePath('/how-it-works')" class="font-term text-sm text-brand underline underline-offset-4">The setup guide, with Python and SOCKS5</NuxtLink>
      </div>
      <TermWindow title="quickstart · sample output">
        <div class="term-dim"># 1  sign up with an email: no ID, no phone number</div>
        <div class="term-dim"># 2  top up from ${{ FACTS.minCrypto }} in crypto, open a line, copy it</div>
        <div class="term-dim"># 3  send a request through it:</div>
        <div class="mt-3"><span class="term-amber">$</span> curl -x http://USER:PASS@HOST:PORT https://ifconfig.me</div>
        <div class="term-amber font-semibold">91.64.118.••</div>
        <div class="mt-3"><span class="term-amber">$</span> curl -x http://USER:PASS@HOST:PORT https://ifconfig.me</div>
        <div class="term-amber font-semibold">177.92.61.••</div>
        <div class="term-dim mt-3"># same command, different exit IP</div>
      </TermWindow>
    </section>

    <!-- What this is, and is not -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x flex flex-col gap-10 py-20">
        <div class="flex flex-col gap-3">
          <span class="eyebrow">~/README</span>
          <h2 class="h-section">What this is, and what it is not</h2>
        </div>
        <div class="grid gap-x-14 gap-y-10 lg:grid-cols-2">
          <ul class="flex flex-col gap-4 text-lg">
            <li v-for="line in IS_LIST" :key="line" class="flex gap-4">
              <span class="font-term text-xl font-extrabold leading-7 text-brand" aria-hidden="true">+</span><span>{{ line }}</span>
            </li>
          </ul>
          <ul class="flex flex-col gap-4 text-lg text-soft">
            <li v-for="line in IS_NOT_LIST" :key="line" class="flex gap-4">
              <span class="font-term text-xl font-extrabold leading-7 text-[#E9957F]" aria-hidden="true">-</span><span>{{ line }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Questions, as a manual page -->
    <section class="container-x py-20">
      <FaqMan :faqs="HOME_FAQS" />
    </section>

    <!-- Close: the prompt again -->
    <ClosingPrompt id="start-end" note="an email and $5 in crypto is all it takes">
      Your next request can leave from <em>somewhere else.</em>
    </ClosingPrompt>
  </div>
</template>
