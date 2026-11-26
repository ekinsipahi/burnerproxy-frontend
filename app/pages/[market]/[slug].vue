<script setup lang="ts">
/**
 * Native-language page from app/data/intl.ts. Anything not registered is a
 * 404, so this route claims no URL until a market and its pages are filled in.
 */
import { alternatesOf, findIntlPage, findMarket, GROUP_EN, INTL_MARKETS } from '~/data/intl'

const route = useRoute()
const requestURL = useSiteURL()
const market = findMarket(String(route.params.market || ''))
const page = market ? findIntlPage(market.code, String(route.params.slug || '')) : undefined
if (!market || !page) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const alternates = alternatesOf(page.group)
const enPath = GROUP_EN[page.group]
useHead({
  htmlAttrs: { lang: market.hreflang, dir: market.dir },
  link: [
    ...alternates.map(a => ({ rel: 'alternate', hreflang: INTL_MARKETS.find(m => m.code === a.market)?.hreflang || a.market, href: `${requestURL.origin}/${a.market}/${a.slug}` })),
    ...(enPath ? [
      { rel: 'alternate', hreflang: 'en', href: `${requestURL.origin}${enPath}` },
      { rel: 'alternate', hreflang: 'x-default', href: `${requestURL.origin}${enPath}` },
    ] : []),
  ],
})
useSeoMeta({ title: page.title, description: page.description, ogTitle: page.title, ogDescription: page.description, ogType: 'website' })
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: market.hreflang,
  mainEntity: page.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div :dir="market!.dir" :lang="market!.hreflang">
    <section class="scanlines">
      <div class="container-x flex flex-col items-start gap-6 py-14 md:py-20">
        <span class="eyebrow">~/{{ market!.code }}/{{ page!.slug }}</span>
        <h1 class="h-display max-w-4xl text-[clamp(2.25rem,5vw,4rem)]">{{ page!.h1 }}</h1>
        <p class="max-w-2xl text-xl leading-relaxed text-soft">{{ page!.lead }}</p>
      </div>
    </section>
    <section v-if="page!.sections.length" class="container-x flex flex-col gap-12 py-16">
      <div v-for="s in page!.sections" :key="s.h2" class="grid gap-x-14 gap-y-4 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 class="h-section">{{ s.h2 }}</h2>
        <div class="prose-site text-lg" v-html="s.html" />
      </div>
    </section>
    <section v-if="page!.faqs.length" class="border-t-2 border-line bg-surface">
      <div class="container-x py-16">
        <FaqMan :faqs="page!.faqs" :section="market!.ui.faqTitle" />
      </div>
    </section>
    <ClosingPrompt :id="`start-${market!.code}-${page!.slug}`" :note="market!.ui.note">
      <em>{{ market!.ui.start }}</em>
    </ClosingPrompt>
  </div>
</template>
