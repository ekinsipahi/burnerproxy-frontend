<script setup lang="ts">
/** /how-it-works: the five steps, how a line can be written, how long an IP lasts per pool, the usual traps. */
import { GUIDES } from '~/data/guides'
import { FACTS, POOLS } from '~/data/site'

const localePath = useLocalePath()
const requestURL = useSiteURL()

useSeoMeta({
  title: 'How it works: five steps and the proxy URL format | BurnerProxy',
  description: `From an email to a working line in five steps, the proxy URL format your tool expects, and how long an IP lasts in each pool. Crypto from $${FACTS.minCrypto}, no ID.`,
  ogTitle: 'How it works: from an email to a working line',
  ogDescription: 'Five steps, the proxy URL format your tool expects, and how long an IP lasts in each pool.',
  ogType: 'article',
})

const steps = [
  { n: '01', title: 'Leave an email', body: 'An email address and a password, or the Google button. No ID, no phone number, nobody you have to talk to first.' },
  { n: '02', title: 'Load the wallet', body: `Crypto from $${FACTS.minCrypto} or a card from $${FACTS.minCard}, on the payment company’s own page. Your first top-up gets ${FACTS.firstTopUpBonusPct}% extra credit.` },
  { n: '03', title: 'Open a line', body: 'Pick a pool. A line is your own way into it and has its own username and password. It opens once the wallet holds about 1 GB of credit, and the smallest top-up covers that.' },
  { n: '04', title: 'Build the entries', body: 'Choose the country, the city where there is one, rotating or sticky, HTTP or SOCKS5. Then copy one entry, or a few thousand.' },
  { n: '05', title: 'Paste one and look', body: 'Put it into your tool and open this page through it. The box below shows which IP the page sees. When it is not yours any more, the line works.' },
]

const formats = [
  { code: 'http://USER:PASS@HOST:PORT', name: 'HTTP proxy format', use: 'curl, Python, Node, and most settings that ask for a proxy URL. Right for http and https pages.' },
  { code: 'socks5://USER:PASS@HOST:PORT', name: 'SOCKS5 proxy format', use: 'Programs that speak SOCKS5. Where the tool knows socks5h://, write that: the proxy then looks the site’s name up as well.' },
  { code: 'HOST:PORT:USER:PASS', name: 'List format', use: 'One entry per line, for desktop tools and for browsers with several profiles.' },
]

const notes = [
  { title: 'Leave the username as it is', body: 'Country, city and hold time are written into it by the list builder. One wrong letter and the whole login is refused.' },
  { title: 'Chrome cannot sign in to SOCKS5', body: 'Give it an HTTP entry. The same goes for the browsers built on Chrome.' },
  { title: 'A browser can give your IP away', body: 'WebRTC can show your own address although the pages come through the line. Switch it off, or use a browser profile that blocks it.' },
  { title: 'An open connection keeps its exit', body: 'If the IP does not change, your tool is still using the old connection. Close it, or open a new one for each job.' },
]

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: requestURL.origin },
    { '@type': 'ListItem', position: 2, name: 'How it works', item: `${requestURL.origin}/how-it-works` },
  ],
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/quickstart</span>
          <h1 class="h-display text-[clamp(1.95rem,4.3vw,3.35rem)]">How it works: from an email to <span class="glow-amber inline-block text-brand">a working line</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">The first four steps you do once, in the dashboard. The fifth is pasting a line into your tool. Nothing gets installed.</p>
        </div>
        <TermWindow title="steps">
          <a v-for="s in steps" :key="s.n" :href="`#step-${s.n}`" class="flex gap-4 py-1 text-term-fg hover:text-term-amber">
            <span class="term-amber font-semibold">{{ s.n }}</span><span>{{ s.title.toLowerCase() }}</span>
          </a>
        </TermWindow>
      </div>
    </section>

    <!-- The steps, as one numbered run -->
    <section class="container-x pt-8 md:pt-12">
      <ol class="flex flex-col">
        <li v-for="s in steps" :id="`step-${s.n}`" :key="s.n" class="grid scroll-mt-28 gap-x-10 gap-y-2 border-t-2 border-line py-8 md:grid-cols-[5rem_minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,20rem)_minmax(0,1fr)]">
          <span class="font-term text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.07em] text-brand" aria-hidden="true">{{ s.n }}</span>
          <h2 class="font-term text-xl font-extrabold leading-snug tracking-[-0.05em]">{{ s.title }}</h2>
          <p class="text-lg text-soft">{{ s.body }}</p>
        </li>
      </ol>
    </section>
    <section class="container-x grid items-start gap-x-14 gap-y-8 pb-16 md:pb-20 lg:grid-cols-2">
      <MyIp class="!max-w-none" title="The IP this page sees right now" country="Country" note="Open the page through your line and look again." wait="one moment" fail="The check did not answer. Reload the page." lang="en" />
      <LogDiff />
    </section>

    <!-- The ways to write a line -->
    <section id="format" class="scroll-mt-20 border-y-2 border-line bg-surface">
      <div class="container-x grid gap-8 py-16 md:py-20">
        <div class="grid max-w-3xl gap-4">
          <h2 class="h-section">Proxy URL format, and the other ways to write a line</h2>
          <p class="text-lg text-soft">Every tool wants the same four things: host, port, username, password. Only the order differs. The list builder writes them in the order you choose.</p>
        </div>
        <dl class="border-t-2 border-line">
          <div v-for="f in formats" :key="f.code" class="grid gap-x-10 gap-y-2 border-b-2 border-line py-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            <dt class="grid gap-1"><span class="font-term text-[17px] font-bold tracking-[-0.045em]">{{ f.name }}</span><code class="break-all font-term text-sm tracking-[-0.03em] text-brand">{{ f.code }}</code></dt>
            <dd class="text-soft">{{ f.use }}</dd>
          </div>
        </dl>
        <p class="max-w-3xl text-soft">
          A password with @ or : in it breaks the first two, because those signs separate the parts. Write %40 and %3A for them.
          <NuxtLink :to="localePath('/407-proxy-authentication-required#causes')" class="text-brand underline underline-offset-2">Other reasons a login is refused</NuxtLink>
        </p>
      </div>
    </section>

    <!-- Rotating against sticky, per pool -->
    <section class="container-x grid gap-8 py-16 md:py-20">
      <div class="grid max-w-3xl gap-4">
        <h2 class="h-section">Rotating or sticky: how long an IP lasts</h2>
        <p class="text-lg text-soft">You choose it per entry, and the price of a gigabyte is the same. Rotating gives every new connection a new exit. Sticky holds one, for as long as the pool allows:</p>
      </div>
      <div class="grid gap-4 md:grid-cols-3">
        <div v-for="p in POOLS" :key="p.slug" class="grid content-start gap-2 rounded-xl border-2 border-line p-5">
          <h3 class="font-term text-[17px] font-bold tracking-[-0.045em] text-brand">{{ p.dir }}</h3>
          <p class="text-lg leading-snug">{{ p.hold }}</p>
          <p class="text-soft">{{ p.slug === 'datacenter' ? 'Country only.' : 'Country, and a city where the pool has one.' }}</p>
        </div>
      </div>
      <p class="max-w-3xl text-soft">
        An IP that never changes is not on the list, because we do not sell one.
        <NuxtLink :to="localePath('/#api')" class="text-brand underline underline-offset-2">The same settings from code</NuxtLink>
      </p>
    </section>

    <!-- What trips people up -->
    <section class="border-t-2 border-line bg-surface">
      <div class="container-x grid gap-9 py-16 md:py-20">
        <h2 class="h-section">Four things that trip people up</h2>
        <dl class="grid gap-x-14 gap-y-8 md:grid-cols-2">
          <div v-for="n in notes" :key="n.title" class="grid content-start gap-1.5">
            <dt class="font-term text-[17px] font-bold leading-snug tracking-[-0.045em]">{{ n.title }}</dt>
            <dd class="text-soft">{{ n.body }}</dd>
          </div>
        </dl>
        <div class="grid gap-4 md:grid-cols-3">
          <NuxtLink v-for="g in GUIDES" :key="g.to" :to="localePath(g.to)" class="grid content-start gap-1 rounded-xl border-2 border-line bg-bg p-5 transition hover:border-brand">
            <span class="font-term text-[17px] font-extrabold tracking-[-0.05em] text-brand">{{ g.label }}</span>
            <span class="text-soft">{{ g.line }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <ClosingPrompt id="start-how" :note="`step two takes $${FACTS.minCrypto} in crypto`">
      Step one <em>takes an email</em>
    </ClosingPrompt>
  </div>
</template>
