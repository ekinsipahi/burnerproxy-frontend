<script setup lang="ts">
/**
 * Native-language page (Finnish, Norwegian, Danish, Lithuanian, Latvian,
 * Slovak, Croatian, Slovenian, Albanian). Anything not registered is a 404. Only the pages of
 * the visitor's own language are loaded (intl-pages/<lang>.ts, on demand);
 * the hreflang links need every language, so they are worked out on the
 * server and travel in the page's state. The page links every other page of
 * its language, so none of them depends on the sitemap alone. Languages the
 * site's Latin display face cannot set get the `native-sys` class (main.css):
 * headings in the text face or the system font, looser line height, no tight
 * tracking.
 */
import { findMarket, type IntlPage } from '~/data/intl-markets'
import { FACTS, usd, type PoolSlug } from '~/data/site'

const route = useRoute()
const requestURL = useSiteURL()
const { floor } = usePricing()
const LOADERS = import.meta.glob<{ default: IntlPage[] }>('../../data/intl-pages/*.ts')

const market = findMarket(String(route.params.market || ''))
const load = market ? LOADERS[`../../data/intl-pages/${market.code}.ts`] : undefined
const pages: IntlPage[] = load ? ((await load()).default || []) : []
const page = pages.find(p => p.slug === String(route.params.slug || ''))
if (!market || !page) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const alternates = useState<Array<{ hreflang: string; path: string }>>(`intl-alt:${market.code}/${page.slug}`, () => [])
if (import.meta.server) {
  const { alternatesOf } = await import('~/data/intl')
  alternates.value = alternatesOf(page)
}

const POOLS: string[] = ['residential', 'mobile', 'datacenter']
const pool = (page.pool || (POOLS.includes(page.group) ? page.group : 'datacenter')) as PoolSlug
const priceFrom = computed(() => market.ui.priceFrom.replace('{price}', usd(floor(pool))))
const note = market.ui.note.replace('{crypto}', `$${FACTS.minCrypto}`)
const related = pages.filter(p => p.slug !== page.slug)

useHead({
  htmlAttrs: { lang: market.hreflang, dir: market.dir },
  link: alternates.value.map(a => ({ rel: 'alternate', hreflang: a.hreflang, href: `${requestURL.origin}${a.path}` })),
})
useSeoMeta({ title: page.title, description: page.description, ogTitle: page.title, ogDescription: page.description, ogType: 'website', ogLocale: market.hreflang })
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: market.hreflang,
  mainEntity: page.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div :dir="market!.dir" :lang="market!.hreflang" :class="{ 'native-sys': market!.systemType }">
    <section class="scanlines">
      <div class="container-x flex flex-col items-start gap-6 py-14 md:py-20">
        <NuxtLink v-if="market!.home !== page!.slug && pages.some(p => p.slug === market!.home)" :to="`/${market!.code}/${market!.home}`" class="eyebrow transition hover:text-brand">
          ~/{{ market!.code }} · {{ market!.nativeName }}
        </NuxtLink>
        <span v-else class="eyebrow">~/{{ market!.code }} · {{ market!.nativeName }}</span>
        <h1 class="h-display max-w-4xl text-[clamp(2rem,5vw,3.75rem)]">{{ page!.h1 }}</h1>
        <MyIp
          v-if="page!.tool === 'my-ip'"
          :title="market!.ui.ipTitle" :country="market!.ui.ipCountry" :note="market!.ui.ipNote"
          :wait="market!.ui.ipWait" :fail="market!.ui.ipFail" :lang="market!.hreflang"
        />
        <p class="max-w-2xl text-xl leading-relaxed text-soft">{{ page!.lead }}</p>
        <p class="native-plain font-term text-sm text-brand">{{ priceFrom }}</p>
      </div>
    </section>
    <section v-if="page!.sections.length" class="container-x flex flex-col gap-12 py-16">
      <div v-for="s in page!.sections" :key="s.h2" class="grid grid-cols-1 gap-x-14 gap-y-4 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 class="h-section min-w-0">{{ s.h2 }}</h2>
        <div class="prose-site native-prose min-w-0 text-lg" v-html="s.html" />
      </div>
    </section>
    <section v-if="page!.faqs.length" class="border-t-2 border-line bg-surface">
      <div class="container-x py-16">
        <FaqMan :faqs="page!.faqs" :section="market!.ui.faqTitle" />
      </div>
    </section>
    <section v-if="related.length" class="border-t-2 border-line">
      <nav class="container-x flex flex-col gap-7 py-16" :aria-label="market!.ui.more">
        <h2 class="h-section">{{ market!.ui.more }}</h2>
        <ul class="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="p in related" :key="p.slug" class="min-w-0">
            <NuxtLink :to="`/${p.market}/${p.slug}`" class="text-lg text-fg underline decoration-line underline-offset-4 transition hover:text-brand hover:decoration-brand">{{ p.nav || p.h1 }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </section>
    <ClosingPrompt :id="`start-${market!.code}-${page!.slug}`" :note="note" :label="market!.ui.email" :cta="market!.ui.cta">
      <em>{{ market!.ui.start }}</em>
    </ClosingPrompt>
  </div>
</template>
