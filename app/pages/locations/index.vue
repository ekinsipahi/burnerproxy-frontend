<script setup lang="ts">
/**
 * /locations: one rate in every country, what does change with the country, and the countries we have a name and
 * mostly a count for, with a filter. One list, no page per country.
 */
import { COUNTRIES, REGIONS, fmtIps } from '~/data/geo'
import { FACTS } from '~/data/site'

const localePath = useLocalePath()
const requestURL = useSiteURL()
const { floor } = usePricing()

useSeoMeta({
  title: 'Buy US proxy or UK proxy traffic at one rate | BurnerProxy',
  description: `A US proxy service, a UK proxy service and ${FACTS.countries} countries behind one login, at one rate per pool. See how many home IPs each country has and what it changes.`,
  ogTitle: 'US proxy or UK proxy: the meter does not read flags',
  ogDescription: `One rate in all ${FACTS.countries} countries, what does change with the country, and the home IPs in each.`,
  ogType: 'website',
})

const homes = (code: string) => fmtIps(COUNTRIES.find(c => c.code === code)!.ips) || 'no count'

/** The joke of the home page once more: made-up commands. The price is the real one. */
const asked = computed(() => [
  ['buy proxy --usa', `from $${floor('residential')} a GB.`],
  ['buy proxy --france', `from $${floor('residential')} a GB.`],
  ['buy proxy --india', `from $${floor('residential')} a GB. you see where this is going.`],
])

/** What does change with the country. Each code stands with its count from data/geo.ts; "largest", "twice" and "more than the rest" are true of the counts there. */
const entries = [
  { codes: ['US'], h: 'Buy US proxy server access, and name a city', p: 'Big American stores show stock and prices by area, so set a city too, or two runs of the same script will not match. US residential proxies are the largest group in the pool. A mobile proxy, USA or elsewhere, follows the country as well. The carrier you cannot choose.' },
  { codes: ['GB'], h: 'Best UK proxy server? It starts with GB', p: 'The country field takes ISO codes, and there the United Kingdom is GB. For a residential proxy, UK homes are the second largest group. Dublin is not among them: Ireland is IE.' },
  { codes: ['FR'], h: 'Buy French proxy traffic when any EU country will do', p: 'Some jobs need an exit in the European Union and do not care where. France residential proxies are the largest group there, about twice the size of the German one.' },
  { codes: ['BR'], h: 'Brazil outnumbers its neighbours', p: 'Brazil residential proxies come from more homes than the rest of South America put together. Next door the crowd is smaller, so go slower there.' },
  { codes: ['CA'], h: 'Canada residential proxy: which shop do you get?', p: 'Some American shops send Canadians to a .ca shop, some to a page about customs. An exit in Canada shows you which.' },
  { codes: ['IN'], h: 'India runs five and a half hours ahead', p: 'Whoever buys Indian residential proxy traffic to watch a sale has to mind the clock: midnight in India is 18:30 UTC. Cron will not tell you.' },
  { codes: ['JP'], h: 'A Japan residential proxy needs patience', p: 'From Europe or America every request goes half round the world and back. That is geography and not a slow line. Raise the timeout before you blame the exit.' },
  { codes: ['DE'], h: 'Buy German proxies, meet the cookie banner', p: 'Many sites show visitors from the EU a consent banner before the page. If your script brings back the banner and not the price, nothing is broken: it has to click first.' },
  { codes: ['CN', 'HK', 'TW'], h: 'China, Hong Kong and Taiwan: three entries', p: 'A home in mainland China sees the web that China lets through, and so does your script. If the site you need is blocked there, take one of the other two.' },
  { codes: ['VN'], h: 'Vietnam has no number', p: 'It is in the pool and in the list builder, only the count of homes is missing. No number is better than a nice one.' },
]

/**
 * Countries of the list below without a mobile line: they are missing from the list a mobile line offers in the dashboard
 * (compared on 2026-12-26). Compare again when that list changes.
 */
const HOMES_ONLY = new Set(['IE', 'BE', 'GW', 'NE', 'HT', 'SG', 'LK', 'UG', 'CU', 'HK', 'AF', 'PR', 'MG', 'TM', 'BF'])

/** What people type for a country when they do not type its name. */
const ALSO: Record<string, string> = {
  uk: 'GB', britain: 'GB', 'great britain': 'GB', england: 'GB', scotland: 'GB', wales: 'GB', usa: 'US', america: 'US', uae: 'AE',
  holland: 'NL', czechia: 'CZ', turkiye: 'TR', türkiye: 'TR', burma: 'MM', deutschland: 'DE',
}
const query = ref('')
const asWritten = computed(() => query.value.trim().toLowerCase())
const alias = computed(() => ALSO[asWritten.value])
const groups = computed(() => REGIONS
  .map(region => ({
    region,
    list: COUNTRIES
      .filter(c => c.region === region)
      .filter(c => !asWritten.value || c.name.toLowerCase().includes(asWritten.value) || c.code.toLowerCase() === asWritten.value || c.code === alias.value)
      .sort((a, b) => (b.ips || 0) - (a.ips || 0)),
  }))
  .filter(g => g.list.length))
const found = computed(() => groups.value.reduce((n, g) => n + g.list.length, 0))
const answer = computed(() => {
  if (!asWritten.value) return `${COUNTRIES.length} named here, ${FACTS.countries} in the pool`
  if (!found.value) return `nothing by that name here. The list builder has the rest of the ${FACTS.countries}`
  if (alias.value) return `the code for that is ${alias.value}`
  return `${found.value} of ${COUNTRIES.length}`
})

const faqs = [
  { q: 'Do USA rotating proxies stay in the USA?', a: 'Yes. Rotation takes another exit, and the country stays what you set. Leave the country empty and the next exit can be anywhere.', link: { to: '/backconnect-proxies', label: 'How one address reaches them all' } },
  { q: 'What makes a fast UK proxy, or a slow one?', a: 'Distance first. Your request travels to the gateway, on to the exit, then to the site, and the answer comes back the same way. An exit close to the site shortens the last part only. Then the pool: a server answers sooner than a home or a phone.' },
  { q: 'Can I choose the city?', a: 'On residential and mobile lines, wherever the pool has IPs in it. Datacenter lines take the country only.' },
  { q: 'Is every country there on every line?', a: 'No. The numbers here are homes. The mobile pool has a shorter list: the countries with a * are missing from it, Ireland, Belgium, Singapore and Hong Kong among them. Datacenter lines have a list of their own. The list builder shows what your line can reach. If your job hangs on one country, ask in a ticket before you load a wallet for it.', link: { to: '/contact', label: 'How to ask' } },
  { q: 'What do I type for the country?', a: 'In the list builder you pick a name. The API takes the two letters of the ISO code: US, DE, KR. People get three of them wrong: the UK is GB, Switzerland is CH and South Africa is ZA.' },
  { q: 'What does the number say?', a: 'How many residential IPs the pool has reported there. Homes go online and offline all day, so read it as a size and not as a count. A country without a number is in the pool too.' },
  { q: 'Japan proxy service: do you ship parcels too?', a: 'No. That one shops in Tokyo and posts it to you. We pass on data. A Korean proxy service or a Chinese proxy service is mostly the parcel trade as well, so look twice before you order one.' },
  { q: 'Why is my country not on the list?', a: `This page names ${COUNTRIES.length}. The list builder in the dashboard has the rest of the ${FACTS.countries}.` },
]

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: requestURL.origin },
        { '@type': 'ListItem', position: 2, name: 'Locations', item: `${requestURL.origin}/locations` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/locations</span>
          <h1 class="h-display text-[clamp(2rem,4.6vw,3.6rem)]">US proxy or UK proxy: <span class="glow-amber text-brand">the meter does not read flags</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            One rate per pool, the same in all {{ FACTS.countries }} countries. Call it a US proxy service, a UK proxy service or a Kenyan
            one: the country is a setting, and you can change it between two runs.
          </p>
        </div>
        <TermWindow title="residential, asked three times">
          <dl class="grid gap-3.5 py-1">
            <div v-for="a in asked" :key="a[0]" class="grid gap-0.5">
              <dt class="font-semibold"><span class="term-amber" aria-hidden="true">$ </span>{{ a[0] }}</dt>
              <dd class="term-dim">{{ a[1] }}</dd>
            </div>
          </dl>
        </TermWindow>
      </div>
    </section>

    <!-- What to know before you set one of the countries people ask for most -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x py-16 md:py-20">
        <div class="grid max-w-3xl gap-4">
          <h2 class="h-section">The rate stays. The details change with the country</h2>
          <p class="text-lg text-soft">
            Under each code: how many homes the pool has there. Phone and server lines have a rate of their own, and it does not look at
            the flag either. <NuxtLink :to="localePath('/pricing')" class="text-brand underline underline-offset-2">All three rates</NuxtLink>
          </p>
        </div>
        <div class="mt-10 grid gap-x-14 md:grid-cols-2">
          <div v-for="e in entries" :key="e.h" class="grid content-start gap-x-6 gap-y-2.5 border-t-2 border-line py-7 sm:grid-cols-[4.75rem_minmax(0,1fr)]">
            <p class="flex gap-x-6 gap-y-4 font-term sm:flex-col">
              <span v-for="c in e.codes" :key="c" class="flex items-baseline gap-x-2 sm:flex-col sm:gap-y-1.5">
                <span class="text-[1.6rem] font-extrabold leading-none tracking-[-0.06em] text-brand">{{ c }}</span>
                <span class="text-[13px] leading-none text-muted">{{ homes(c) }}<span class="sr-only"> homes</span></span>
              </span>
            </p>
            <div class="grid content-start gap-2">
              <h3 class="font-term text-[17px] font-bold leading-snug tracking-[-0.045em]">{{ e.h }}</h3>
              <p class="text-soft">{{ e.p }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- The whole list, with a filter -->
    <section class="container-x py-16 md:py-20">
      <h2 class="h-section">The list, largest first</h2>
      <p class="mt-4 max-w-2xl text-lg text-soft">Homes the pool has reported in each country. A * means home lines only: the mobile pool has no entry there.</p>
      <div class="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border-2 border-[#6A5A3B] bg-term-panel px-5 py-4 font-term text-[15px] text-term-fg transition focus-within:border-term-amber">
        <label for="grep-country" class="flex items-center gap-2"><span class="term-amber" aria-hidden="true">$</span><span aria-hidden="true">ls ~/locations | grep -i</span><span class="sr-only">Country or two-letter code</span></label>
        <input
          id="grep-country" v-model="query" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="japan"
          class="min-h-[44px] min-w-0 flex-1 basis-40 rounded-none border-0 border-b-2 border-dashed border-[#6A5A3B] bg-transparent px-1 text-base text-term-fg outline-none placeholder:text-term-muted"
        >
        <p class="term-dim basis-full text-[13px]" aria-live="polite"># {{ answer }}</p>
      </div>
      <div class="mt-12 flex flex-col gap-12">
        <div v-for="g in groups" :key="g.region" class="grid gap-x-12 gap-y-5 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h3 class="font-term text-xl font-extrabold tracking-[-0.05em]">{{ g.region }} <span class="text-sm font-semibold text-muted">{{ g.list.length }}</span></h3>
          <ul class="grid grid-cols-1 content-start gap-x-8 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">
            <li v-for="c in g.list" :key="c.code" class="leader py-1.5 font-term text-sm">
              <span class="text-brand" aria-hidden="true">{{ c.code }}</span><span>{{ c.name }}<template v-if="HOMES_ONLY.has(c.code)"><span class="text-brand" aria-hidden="true">*</span><span class="sr-only"> (home lines only)</span></template></span><template v-if="c.ips"><i aria-hidden="true" /><span class="text-muted">{{ fmtIps(c.ips) }}</span></template>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="border-t-2 border-line bg-surface">
      <div class="container-x py-16 md:py-20">
        <FaqMan :faqs="faqs" section="Before you set a country" />
      </div>
    </section>

    <ClosingPrompt id="start-locations" note="the country is a setting, change it any time">
      Pick a country. <em>Leave from there.</em>
    </ClosingPrompt>
  </div>
</template>
