<script setup lang="ts">
/**
 * /locations/<country> — the country-page template (pSEO schema). Kept out of
 * the index (noindex, not in the sitemap) until the country has its own
 * written content and is marked indexed in app/data/geo.ts.
 */
import { findCountry, fmtIps } from '~/data/geo'
import { FACTS, POOLS, usd } from '~/data/site'
import { MONEY_PAGES } from '~/data/money'

const route = useRoute()
const localePath = useLocalePath()
const { floor } = usePricing()

const country = findCountry(String(route.params.country || ''))
if (!country) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

useSeoMeta({
  title: `${country.name} Proxies — Exit IPs in ${country.name} | BurnerProxy`,
  description: `Proxies with exit IPs in ${country.name}: residential, mobile and datacenter, rotating or sticky, HTTP(S) and SOCKS5, paid per GB in crypto from $5.`,
  robots: country.indexed ? 'index, follow' : 'noindex, follow',
})
const moneyFor = (slug: string) => MONEY_PAGES.find(m => m.pool === slug)
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <nav class="font-term text-xs text-muted" aria-label="Breadcrumb">
            <NuxtLink :to="localePath('/locations')" class="hover:text-fg">~/locations</NuxtLink><span class="mx-1">/</span><span class="text-brand">{{ country.slug }}</span>
          </nav>
          <h1 class="h-display text-[clamp(2.25rem,5vw,4rem)]">Proxies in <span class="glow-amber text-brand">{{ country.name }}</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            Residential lines that exit in {{ country.name }}: choose the country when you build your list, and a city where the
            pool covers it.
          </p>
          <EmailStart :id="`start-${country.slug}`" />
        </div>
        <TermWindow :title="`exit · ${country.code}`">
          <dl class="grid grid-cols-[8rem_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt class="term-amber">country</dt><dd>{{ country.name }} ({{ country.code }})</dd>
            <dt class="term-amber">region</dt><dd>{{ country.region }}</dd>
            <template v-if="country.ips">
              <dt class="term-amber">residential</dt><dd>{{ fmtIps(country.ips) }} IPs in the pool</dd>
            </template>
            <dt class="term-amber">targeting</dt><dd>country; city where covered</dd>
            <dt class="term-amber">protocols</dt><dd>HTTP(S) · SOCKS5</dd>
          </dl>
        </TermWindow>
      </div>
    </section>

    <section class="border-y-2 border-line bg-surface">
      <div class="container-x flex flex-col gap-8 py-16">
        <h2 class="h-section">Pools for {{ country.name }}</h2>
        <div class="overflow-x-auto rounded-lg border-2 border-line bg-bg">
          <table class="w-full min-w-[34rem] border-collapse text-left font-term text-sm">
            <caption class="sr-only">Pools available with exits in {{ country.name }}</caption>
            <thead>
              <tr class="border-b-2 border-line text-xs uppercase tracking-[0.08em] text-muted">
                <th scope="col" class="px-5 py-4 font-semibold">Pool</th>
                <th scope="col" class="px-5 py-4 font-semibold">Exits in {{ country.name }}</th>
                <th scope="col" class="px-5 py-4 text-right font-semibold">From</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in POOLS" :key="p.slug" class="border-t border-line">
                <th scope="row" class="px-5 py-4 font-extrabold text-brand">
                  <NuxtLink v-if="moneyFor(p.slug)" :to="localePath(`/${moneyFor(p.slug)!.slug}`)" class="underline underline-offset-4">{{ p.dir }}</NuxtLink>
                  <span v-else>{{ p.dir }}</span>
                </th>
                <td class="px-5 py-4">{{ p.slug === 'residential' ? (country.ips ? `${fmtIps(country.ips)} home IPs in the pool` : 'home connections') : 'country list in your dashboard' }}</td>
                <td class="px-5 py-4 text-right font-semibold">{{ usd(floor(p.slug)) }}/GB</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-[15px] text-muted">
          The residential figures are for this country. Mobile and datacenter coverage differs by country: the dashboard lists where
          each pool exits before you open a line. The more you top up, the lower your rate; the full table is in your dashboard.
          Crypto from ${{ FACTS.minCrypto }}, card from ${{ FACTS.minCard }}.
        </p>
      </div>
    </section>

    <ClosingPrompt :id="`start-${country.slug}-end`" :note="`choose ${country.name} when you build your list`">
      Your next request can leave from <em>{{ country.name }}.</em>
    </ClosingPrompt>
  </div>
</template>
