<script setup lang="ts">
/**
 * The product pages, one entry each in app/data/money.ts. A page can stand for one
 * pool or for all three (products.ts says which). Any other single-segment path that
 * is not a page of its own is a 404 (static routes keep priority).
 * Prices: "from" only; the rate table is in the dashboard.
 */
import { COINS, FACTS, LADDERS, POOLS, SITE, usd } from '~/data/site'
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
    <section class="scanlines overflow-hidden">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex min-w-0 flex-col items-start gap-6">
          <nav class="font-term text-[13px] text-muted" aria-label="Breadcrumb">
            <NuxtLink :to="localePath('/')" class="hover:text-fg" aria-label="Home">~</NuxtLink><span class="mx-1" aria-hidden="true">/</span><span class="text-brand">{{ product.dir }}</span>
          </nav>
          <h1 class="h-display text-[clamp(1.85rem,3.9vw,3rem)]">{{ page.h1 }}</h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">{{ page.lead }}</p>
          <div class="flex flex-wrap items-end gap-x-6 gap-y-3">
            <span class="glow-amber font-term text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em] text-brand">
              <span class="text-lg tracking-normal text-soft">from </span>{{ usd(prices[0]!.rate) }}<span class="text-lg tracking-normal text-soft">/GB</span>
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
        <div class="min-w-0">
          <SiteLog v-if="page.aside === 'log'" />
          <RotatorDiff v-else-if="page.aside === 'diff'" />
          <MinuteTape v-else-if="page.aside === 'minutes'" />
          <TallyRuns v-else-if="page.aside === 'tally'" />
          <SocksHandshake v-else />
        </div>
      </div>
    </section>

    <section
      v-for="(s, i) in page.sections" :id="s.id" :key="s.h2" class="scroll-mt-20"
      :class="{ 'band-amber': s.look === 'amber', 'border-y-2 border-line bg-surface': s.look === 'raised' }"
    >
      <!-- The loud band -->
      <div v-if="s.look === 'amber'" class="container-x py-10 md:py-12" :class="s.text ? 'grid gap-x-14 gap-y-6 lg:grid-cols-[0.8fr_1.2fr]' : 'flex flex-col gap-x-6 gap-y-4 lg:flex-row lg:items-center'">
        <h2 class="font-term font-extrabold" :class="s.text ? 'h-section !text-[clamp(1.45rem,2.4vw,2rem)]' : 'shrink-0 text-[17px] tracking-[-0.045em]'">{{ s.h2 }}</h2>
        <div class="flex min-w-0 flex-col gap-5 text-lg">
          <p v-for="t in s.text" :key="t"><MoneyText :text="t" /></p>
          <ul v-if="s.chips" class="flex flex-wrap gap-2.5">
            <li v-for="c in s.chips" :key="c" class="rounded-md border-2 border-term-bg px-3.5 py-1.5 font-term text-sm font-semibold tracking-[-0.03em]">{{ c }}</li>
          </ul>
          <CodeBlock v-if="s.code" :code="s.code.body" :lang="s.code.lang ?? 'shell'" :title="s.code.file" class="text-base" />
          <TwoPassBill v-if="s.part === 'bill'" />
          <p v-for="t in s.after" :key="t"><MoneyText :text="t" /></p>
        </div>
      </div>

      <!-- Everything else: heading and text side by side, or the heading on top -->
      <div v-else class="container-x">
        <div
          class="grid gap-x-14 gap-y-6 py-12 md:py-14"
          :class="[s.look === 'wide' || s.part === 'fan' ? '' : 'lg:grid-cols-[0.8fr_1.2fr]', { 'border-t-2 border-line': i && !s.look && !page.sections[i - 1]?.look }]"
        >
          <div class="flex min-w-0 flex-col gap-7" :class="{ 'max-w-3xl': s.look === 'wide' || s.part === 'fan' }">
            <h2 class="h-section !text-[clamp(1.45rem,2.4vw,2rem)]">{{ s.h2 }}</h2>
            <TermWindow v-if="s.spec" :title="`${product.dir}spec`" class="order-last">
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
              <li v-for="c in s.cards" :key="c.t" class="flex flex-col gap-2.5 rounded-xl border-2 border-line bg-surface p-5 sm:p-6">
                <h3 class="font-term text-[17px] font-extrabold leading-snug tracking-[-0.05em]">{{ c.t }}</h3>
                <span v-if="c.price" class="font-term text-2xl font-extrabold tracking-[-0.06em] text-brand"><span class="text-sm font-medium tracking-normal text-muted">from </span>{{ usd(floor(c.price)) }}<span class="text-sm font-medium tracking-normal text-muted">/GB</span></span>
                <span class="text-[17px] text-soft">{{ c.d }}</span>
                <NuxtLink v-if="c.to" :to="localePath(c.to)" class="mt-auto pt-1">{{ c.label }}</NuxtLink>
              </li>
            </ul>
            <CountryBars v-if="s.part === 'countries'" class="mt-7" />
            <SocksTools v-if="s.part === 'tools'" class="my-7" />
            <ul v-if="s.part === 'coins'" class="mt-6 flex flex-wrap gap-2.5" aria-label="Ways to pay">
              <li v-for="c in [...COINS, { slug: 'card', ticker: 'card' }]" :key="c.slug" class="flex items-center gap-2 rounded-lg border-2 border-line bg-surface py-1.5 pl-2 pr-3">
                <CoinIcon :slug="c.slug" class="h-6 w-6 shrink-0" /><span class="font-term text-sm font-extrabold tracking-[-0.04em]">{{ c.ticker }}</span>
              </li>
            </ul>
            <p v-for="t in s.after" :key="t" :class="{ 'max-w-3xl': s.look === 'wide' }"><MoneyText :text="t" /></p>
          </div>
        </div>
      </div>
    </section>

    <section class="container-x">
      <div class="border-t-2 border-line py-16 md:py-20">
        <FaqMan :faqs="page.faqs" :section="page.faqTitle" />
      </div>
    </section>

    <!-- Where to go when this was the wrong page -->
    <nav class="border-t-2 border-line bg-surface" aria-label="Related pages">
      <div class="container-x grid gap-4 py-12 md:grid-cols-3">
        <NuxtLink v-for="n in page.next" :key="n.to" :to="localePath(n.to)" class="grid content-start gap-1 rounded-xl border-2 border-line bg-bg p-5 transition hover:border-brand">
          <span class="font-term text-lg font-extrabold leading-snug tracking-[-0.05em] text-brand">{{ n.t }}</span>
          <span class="text-soft">{{ n.d }}</span>
        </NuxtLink>
      </div>
    </nav>

    <ClosingPrompt :id="`start-${page.slug}-end`" :note="`${product.dir} from ${usd(prices[0]!.rate)}/GB, $${FACTS.minCrypto} to start`">
      {{ page.closing[0] }} <em>{{ page.closing[1] }}</em>
    </ClosingPrompt>
  </div>
</template>

<style scoped>
.steps { display: grid; gap: 0.9rem; margin: 0 0 1.25rem; counter-reset: step; }
.steps li { position: relative; padding-left: 2.9rem; color: rgb(var(--c-soft)); counter-increment: step; }
.steps li::before {
  content: counter(step); position: absolute; left: 0; top: 0.12em; width: 1.9rem; border: 2px solid rgb(var(--c-brand)); border-radius: 7px;
  font: 800 14px/1.65rem "Martian Mono", ui-monospace, monospace; text-align: center; color: rgb(var(--c-brand));
}
.rows { margin: 0.4rem 0 1.4rem; border-bottom: 2px solid rgb(var(--c-line)); }
.rows > div { display: grid; gap: 0.25rem 1.5rem; padding: 0.9rem 0; border-top: 2px solid rgb(var(--c-line)); }
.rows dt { font: 700 15px/1.55 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.045em; color: rgb(var(--c-brand)); }
.rows dd { min-width: 0; color: rgb(var(--c-soft)); }
@media (min-width: 640px) { .rows > div { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr); } }
</style>
