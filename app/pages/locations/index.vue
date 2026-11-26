<script setup lang="ts">
/** /locations — every country the pool exits from, grouped by region. */
import { COUNTRIES, REGIONS, fmtIps } from '~/data/geo'
import { FACTS } from '~/data/site'

const localePath = useLocalePath()
const requestURL = useSiteURL()

useSeoMeta({
  title: 'Proxy Locations — 180+ Countries | BurnerProxy',
  description: 'Every country BurnerProxy exits from, grouped by region, with residential IP counts where known. Pick the country, and often the city, per line.',
  ogTitle: 'BurnerProxy locations',
  ogDescription: 'Exit IPs in 180+ countries. Pick the country, and often the city, per line.',
  ogType: 'website',
})

const groups = computed(() => REGIONS
  .map(region => ({ region, list: COUNTRIES.filter(c => c.region === region).sort((a, b) => (b.ips || 0) - (a.ips || 0)) }))
  .filter(g => g.list.length))
const total = COUNTRIES.length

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
          <h1 class="h-display text-[clamp(2.25rem,5vw,4rem)]">Exit from <span class="glow-amber text-brand">{{ FACTS.countries }} countries.</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            Every line picks its own country, and a city where the residential pool covers it. Below are the countries listed by
            region, with residential IP counts where we have them.
          </p>
        </div>
        <TermWindow title="ls ~/locations">
          <div><span class="term-amber">$</span> ls ~/locations | wc -l</div>
          <div class="term-amber text-xl font-extrabold">{{ total }}</div>
          <div class="term-dim"># listed here; {{ FACTS.countries }} in the pool</div>
        </TermWindow>
      </div>
    </section>

    <section class="container-x flex flex-col gap-14 py-16">
      <div v-for="g in groups" :key="g.region" class="grid gap-x-12 gap-y-5 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <h2 class="font-term text-xl font-extrabold tracking-[-0.05em]">{{ g.region }} <span class="text-sm font-semibold text-muted">{{ g.list.length }}</span></h2>
        <ul class="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">
          <li v-for="c in g.list" :key="c.slug">
            <NuxtLink :to="localePath(`/locations/${c.slug}`)" class="leader py-1.5 font-term text-sm hover:text-brand">
              <span><span class="mr-2 text-brand">{{ c.code }}</span>{{ c.name }}</span><i aria-hidden="true" /><span class="text-muted">{{ fmtIps(c.ips) }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <ClosingPrompt id="start-locations" note="choose the country per line, in the dashboard">
      Pick a country. <em>Leave from there.</em>
    </ClosingPrompt>
  </div>
</template>
