<script setup lang="ts">
/**
 * The product pages, one entry each in app/data/money.ts. A page can stand for one
 * pool or for all three (products.ts says which). Any other single-segment path that
 * is not a page of its own is a 404 (static routes keep priority).
 * Prices: "from" only; the rate table is in the dashboard.
 */
import type { Suit } from '~/data/exits'
import { COINS, FACTS, LADDERS, POOLS, SITE, usd, type PoolSlug } from '~/data/site'
import { findMoneyPage } from '~/data/money'
import { PRODUCTS } from '~/data/products'

const route = useRoute()
const localePath = useLocalePath()
const requestURL = useSiteURL()
const { floor } = usePricing()

const page = findMoneyPage(String(route.params.slug || ''))
const product = PRODUCTS.find(p => p.slug === page?.slug)
if (!page || !product) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
if (page.pool) await useIntlAlternates(page.pool)

// The lowest rate first: it is the price of the page, the others follow in small type
const prices = POOLS.filter(p => product.pools.includes(p.slug)).map(p => ({ name: p.name, rate: floor(p.slug) })).sort((a, b) => a.rate - b.rate)

/** The suits on the cards of this page: the kinds of line it sells. */
const SUIT_OF: Record<PoolSlug, Suit> = { residential: 'home', mobile: 'cell', datacenter: 'rack' }
const suits = product.pools.map(p => SUIT_OF[p])
/** Pale parts are pieces of burnt paper. Two in a row are one piece: no burnt edge between them. */
const pale = (i: number) => ['amber', 'raised'].includes(page.sections[i]?.look ?? '')

/** Whole gigabytes a small top-up buys at the entry rate, in the dearest pool of the page. The rate itself stays in the dashboard. */
const least = (amount: number) => Math.floor(Math.min(...product.pools.map(slug => amount / LADDERS[slug][0]![1])))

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
      name: product.name,
      description: page.description,
      image: `${requestURL.origin}/og.png`,
      brand: { '@type': 'Brand', name: SITE.name },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: prices[0]!.rate.toFixed(2),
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
        { '@type': 'ListItem', position: 2, name: product.name, item: `${requestURL.origin}/${page.slug}` },
      ],
    },
  ],
}))
</script>

<template>
  <div>
    <!-- First screen: what it is, what it costs, and what it looks like at work -->
    <section class="firelight overflow-hidden">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex min-w-0 flex-col items-start gap-6">
          <nav class="text-[15px] text-muted" aria-label="Breadcrumb">
            <NuxtLink :to="localePath('/')" class="underline underline-offset-4 hover:text-fg">Home</NuxtLink><span class="mx-2" aria-hidden="true">/</span><span>{{ product.name }}</span>
          </nav>
          <h1 class="h-display">{{ page.h1 }}</h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">{{ page.lead }}</p>
          <div class="flex flex-wrap items-end gap-x-6 gap-y-3">
            <span class="font-head text-[clamp(3.4rem,6vw,4.6rem)] font-extrabold leading-[0.8] text-fg">
              <span class="font-sans text-lg font-medium text-soft">from </span><span class="hot">{{ usd(prices[0]!.rate) }}</span><span class="font-sans text-lg font-medium text-soft">/GB</span>
            </span>
            <span v-if="prices.length > 1" class="pb-1 text-[15px] text-muted">
              <template v-for="(p, i) in prices" :key="p.name">{{ i ? `, ${p.name.toLowerCase().replace('4g/5g', '4G/5G')} from ${usd(p.rate)}` : p.name.toLowerCase() }}</template>
            </span>
            <span v-else class="pb-1 text-[15px] text-muted">bigger top-up, lower rate</span>
          </div>
          <div class="mt-1 w-full">
            <EmailStart :id="`start-${page.slug}`" />
            <p class="mt-2.5 text-[15px] text-muted">${{ FACTS.minCrypto }} in crypto is at least {{ least(FACTS.minCrypto) }} GB{{ prices.length > 1 ? ' in every pool' : '' }}, ${{ FACTS.minCard }} by card at&nbsp;least&nbsp;{{ least(FACTS.minCard) }}.</p>
          </div>
        </div>
        <CardHand :suits="suits">
          <SiteLog v-if="page.aside === 'log'" />
          <RotatorDiff v-else-if="page.aside === 'diff'" />
          <MinuteTape v-else-if="page.aside === 'minutes'" />
          <TallyRuns v-else-if="page.aside === 'tally'" />
          <SocksHandshake v-else />
        </CardHand>
      </div>
    </section>

    <section
      v-for="(s, i) in page.sections" :id="s.id" :key="s.h2" class="scroll-mt-28"
      :class="{ ash: pale(i), 'ash-on': pale(i) && pale(i - 1), 'ash-off': pale(i) && pale(i + 1) }"
    >
      <!-- What it is good for, or the one sum that matters -->
      <div v-if="s.look === 'amber'" class="container-x py-7 md:py-9" :class="s.text ? 'grid gap-x-14 gap-y-6 lg:grid-cols-[0.8fr_1.2fr]' : 'flex flex-col gap-x-10 gap-y-5 lg:flex-row lg:items-center'">
        <h2 class="h-section" :class="{ 'shrink-0': !s.text }">{{ s.h2 }}</h2>
        <div class="flex min-w-0 flex-col gap-5 text-lg">
          <p v-for="t in s.text" :key="t"><MoneyText :text="t" /></p>
          <ul v-if="s.chips" class="flex flex-wrap gap-2.5">
            <li v-for="c in s.chips" :key="c" class="rounded-full border-2 border-fg px-4 py-2 text-[17px] font-semibold leading-tight">{{ c }}</li>
          </ul>
          <CodeBlock v-if="s.code" :code="s.code.body" :lang="s.code.lang ?? 'shell'" :title="s.code.file" class="text-base" />
          <TwoPassBill v-if="s.part === 'bill'" />
          <p v-for="t in s.after" :key="t"><MoneyText :text="t" /></p>
        </div>
      </div>

      <!-- Everything else: heading and text side by side, or the heading on top -->
      <div v-else class="container-x">
        <div
          class="grid gap-x-14 gap-y-7" :class="[pale(i) ? 'py-7 md:py-9' : 'py-12 md:py-16', s.look === 'wide' || s.part === 'fan' ? '' : 'lg:grid-cols-[0.8fr_1.2fr]', { 'border-t border-line': i && !s.look && !page.sections[i - 1]?.look }]"
        >
          <div class="flex min-w-0 flex-col gap-7" :class="{ 'max-w-3xl': s.look === 'wide' || s.part === 'fan' }">
            <h2 class="h-section">{{ s.h2 }}</h2>
            <TermWindow v-if="s.spec" :title="`${product.name}, in short`" class="order-last">
              <dl class="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-2.5">
                <template v-for="[k, v] in s.spec" :key="k"><dt class="term-amber">{{ k }}</dt><dd>{{ v }}</dd></template>
              </dl>
            </TermWindow>
          </div>
          <div class="prose-site min-w-0 text-lg">
            <p v-for="t in s.text" :key="t" :class="{ 'max-w-3xl': s.look === 'wide' || s.part === 'fan' }"><MoneyText :text="t" /></p>
            <BackconnectFan v-if="s.part === 'fan'" class="mt-8" />
            <CodeBlock v-if="s.code && !s.steps" :code="s.code.body" :lang="s.code.lang ?? 'shell'" :title="s.code.file" class="text-base" :class="s.text ? 'my-5' : 'mb-5'" />
            <ol v-if="s.steps" class="steps">
              <li v-for="t in s.steps" :key="t"><MoneyText :text="t" /></li>
            </ol>
            <CodeBlock v-if="s.code && s.steps" :code="s.code.body" :lang="s.code.lang ?? 'shell'" :title="s.code.file" :wrap="s.code.lang === 'output'" class="my-5 text-base" />
            <dl v-if="s.rows" class="rows">
              <div v-for="[k, v] in s.rows" :key="k"><dt>{{ k }}</dt><dd><MoneyText :text="v" /></dd></div>
            </dl>
            <ul v-if="s.cards" class="my-6 grid gap-4" :class="s.cards.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'">
              <li v-for="c in s.cards" :key="c.t" class="box flex flex-col gap-2.5">
                <SuitIcon v-if="c.price" :kind="c.price" class="h-8 w-8 text-brand" />
                <h3 class="h-small !mb-0">{{ c.t }}</h3>
                <span v-if="c.price" class="font-head text-[2.9rem] font-extrabold leading-none text-fg"><span class="font-sans text-base font-medium text-muted">from </span>{{ usd(floor(c.price)) }}<span class="font-sans text-base font-medium text-muted">/GB</span></span>
                <span class="text-[17px] text-soft">{{ c.d }}</span>
                <NuxtLink v-if="c.to" :to="localePath(c.to)" class="mt-auto pt-1">{{ c.label }}</NuxtLink>
              </li>
            </ul>
            <CountryBars v-if="s.part === 'countries'" class="mt-7" />
            <SocksTools v-if="s.part === 'tools'" class="my-7" />
            <ul v-if="s.part === 'coins'" class="mt-6 flex flex-wrap gap-2.5" aria-label="Ways to pay">
              <li v-for="c in [...COINS, { slug: 'card', ticker: 'card' }]" :key="c.slug" class="flex items-center gap-2 rounded-full border-2 border-line bg-surface py-1.5 pl-2 pr-4">
                <CoinIcon :slug="c.slug" class="h-7 w-7 shrink-0" /><span class="font-semibold">{{ c.ticker }}</span>
              </li>
            </ul>
            <p v-for="t in s.after" :key="t" :class="{ 'max-w-3xl': s.look === 'wide' }"><MoneyText :text="t" /></p>
          </div>
        </div>
      </div>
    </section>

    <section class="container-x">
      <div class="band">
        <FaqMan :faqs="page.faqs" :section="page.faqTitle" />
      </div>
    </section>

    <!-- Where to go when this was the wrong page -->
    <nav class="ash" aria-label="Related pages">
      <div class="container-x grid gap-5 py-4 md:grid-cols-3">
        <NuxtLink v-for="n in page.next" :key="n.to" :to="localePath(n.to)" class="box box-live grid content-start gap-1">
          <span class="h-small !mb-0 text-brand">{{ n.t }}</span>
          <span class="text-soft">{{ n.d }}</span>
        </NuxtLink>
      </div>
    </nav>

    <ClosingPrompt :id="`start-${page.slug}-end`" :note="`${product.name} from ${usd(prices[0]!.rate)}/GB, $${FACTS.minCrypto} to start`">
      {{ page.closing[0] }} <em>{{ page.closing[1] }}</em>
    </ClosingPrompt>
  </div>
</template>

<style scoped>
.steps { display: grid; gap: 0.9rem; margin: 0 0 1.25rem; counter-reset: step; }
.steps li { position: relative; padding-left: 2.9rem; color: rgb(var(--c-soft)); counter-increment: step; }
.steps li::before {
  content: counter(step); position: absolute; left: 0; top: -0.1em; width: 1.9rem; font: 800 2.4rem/0.9 var(--f-head); color: rgb(var(--c-brand));
}
.rows { margin: 0.4rem 0 1.4rem; border-bottom: 1px solid rgb(var(--c-line)); }
.rows > div { display: grid; gap: 0.25rem 1.5rem; padding: 0.9rem 0; border-top: 1px solid rgb(var(--c-line)); }
.rows dt { font-weight: 700; color: rgb(var(--c-brand)); }
.rows dd { min-width: 0; color: rgb(var(--c-soft)); }
@media (min-width: 640px) { .rows > div { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr); } }
</style>
