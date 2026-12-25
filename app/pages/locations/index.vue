<script setup lang="ts">
/** /locations: the countries of the pool that we have a name and mostly a count for, by region. One list, no page per country. */
import { COUNTRIES, REGIONS, fmtIps } from '~/data/geo'
import { FACTS } from '~/data/site'

const requestURL = useSiteURL()

useSeoMeta({
  title: 'Proxy locations by country, with the IPs in each | BurnerProxy',
  description: `Where a connection can leave from: ${COUNTRIES.length} of the ${FACTS.countries} countries by region, with the number of residential IPs in each. You choose the country per line, often the city too.`,
  ogTitle: `Proxy locations: exit from ${FACTS.countries} countries`,
  ogDescription: 'Countries by region, the largest first, with the number of residential IPs in each.',
  ogType: 'website',
})

const groups = REGIONS
  .map(region => ({ region, list: COUNTRIES.filter(c => c.region === region).sort((a, b) => (b.ips || 0) - (a.ips || 0)) }))
  .filter(g => g.list.length)

const notes = [
  { h: 'Where you set it', p: 'In the list builder of your dashboard, or with the country field of the API. One wallet can hold lines in as many countries as you like.' },
  { h: 'City as well', p: 'Residential and mobile lines take a city wherever the pool has IPs in it. Datacenter lines take the country only.' },
  { h: 'What the number says', p: 'How many residential IPs the pool has reported there. Homes go online and offline all day, so read it as a size, not as a count. A country without a number is in the pool too, we only have no count for it.' },
  { h: 'A country is missing', p: `This page names ${COUNTRIES.length} of them. The list builder in the dashboard has the rest of the ${FACTS.countries}.` },
]

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: requestURL.origin },
    { '@type': 'ListItem', position: 2, name: 'Locations', item: `${requestURL.origin}/locations` },
  ],
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-end gap-x-14 gap-y-8 py-14 md:py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/locations</span>
          <h1 class="h-display text-[clamp(2rem,4.6vw,3.6rem)]">Proxy locations: exit from <span class="glow-amber text-brand">{{ FACTS.countries }} countries</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            Choose a country for a line and every connection leaves from there. Here is the pool by region, the largest country first,
            with the number of residential IPs in each.
          </p>
        </div>
        <TermWindow title="~/locations">
          <div><span class="term-amber">$</span> ls ~/locations | wc -l</div>
          <div class="term-amber text-xl font-extrabold">{{ COUNTRIES.length }}</div>
          <div class="term-dim"># named here, {{ FACTS.countries }} in the pool</div>
        </TermWindow>
      </div>
    </section>

    <section class="container-x flex flex-col gap-14 py-16">
      <div v-for="g in groups" :key="g.region" class="grid gap-x-12 gap-y-5 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <h2 class="font-term text-xl font-extrabold tracking-[-0.05em]">{{ g.region }} <span class="text-sm font-semibold text-muted">{{ g.list.length }}</span></h2>
        <ul class="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">
          <li v-for="c in g.list" :key="c.code" class="leader py-1.5 font-term text-sm">
            <span class="text-brand" aria-hidden="true">{{ c.code }}</span><span>{{ c.name }}</span><template v-if="c.ips"><i aria-hidden="true" /><span class="text-muted">{{ fmtIps(c.ips) }}</span></template>
          </li>
        </ul>
      </div>
    </section>

    <section class="border-t-2 border-line bg-surface">
      <dl class="container-x grid gap-x-10 gap-y-8 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="n in notes" :key="n.h" class="flex flex-col gap-2">
          <dt class="font-term text-[17px] font-bold tracking-[-0.045em]">{{ n.h }}</dt><dd class="text-soft">{{ n.p }}</dd>
        </div>
      </dl>
    </section>

    <ClosingPrompt id="start-locations" note="the country is a setting on the line, you can change it any time">
      Pick a country. <em>Leave from there.</em>
    </ClosingPrompt>
  </div>
</template>
