<script setup lang="ts">
import { FACTS } from '~/data/site'

const localePath = useLocalePath()

useSeoMeta({
  title: 'How It Works — From Sign-Up to First Request | BurnerProxy',
  description: 'Set up a rotating proxy in minutes: sign up with an email, top up in crypto from $5, open a line, build your list and send the first request. With curl and Python examples.',
  ogTitle: 'How BurnerProxy works',
  ogDescription: 'Sign up, top up, open a line, send a request. Examples for curl, Python and the browser.',
  ogType: 'article',
})

const steps = [
  { n: '01', title: 'Create an account', body: 'An email address and a password. There is no ID check, no phone number and nobody to talk to first.' },
  { n: '02', title: 'Top up the wallet', body: `Crypto from $${FACTS.minCrypto} on a hosted checkout, or a card from $${FACTS.minCard}. The first top-up is credited with ${FACTS.firstTopUpBonusPct}% extra. Credit does not expire.` },
  { n: '03', title: 'Open a line', body: 'In the dashboard pick a pool: residential, mobile or datacenter. A line is your own entry to that pool, with its own username and password.' },
  { n: '04', title: 'Build your proxy list', body: `Choose a country, and a city where the pool covers it. Choose rotating, or sticky for ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes on residential. Choose HTTP or SOCKS5 and how many lines you want, then copy them.` },
  { n: '05', title: 'Send the first request', body: 'Paste a line into your tool and ask an IP-check page who it thinks you are. The answer should be the exit IP, not yours.' },
]

const modes: Array<[string, string, string]> = [
  ['exit IP', 'new on every request', 'the same for the time you set'],
  ['lasts', 'one request', `${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes on residential`],
  ['good for', 'collecting data at volume', 'logins, checkouts, anything with a session'],
  ['set in', 'the list builder or the API', 'the list builder or the API'],
]

const notes = [
  { title: 'HOST and PORT', body: 'Use the host and port shown on your line in the dashboard. USER and PASS are the ones generated with it.' },
  { title: 'Sticky sessions', body: 'A sticky session comes from a generated line. Do not type a session id into the username by hand.' },
  { title: 'Chrome and SOCKS5', body: 'Chrome cannot log in to a SOCKS5 proxy with a username and password. Use the HTTP port in Chrome.' },
  { title: 'WebRTC in browsers', body: 'A browser can reveal your own IP through WebRTC even behind a proxy. Turn WebRTC off or use a profile that blocks it.' },
]
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/quickstart</span>
          <h1 class="h-display text-[clamp(2.25rem,5vw,4rem)]">From sign-up to <span class="glow-amber text-brand">first request</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">Four steps in the dashboard, then one line in your tool. Nothing to install.</p>
        </div>
        <TermWindow title="steps">
          <a v-for="s in steps" :key="s.n" :href="`#step-${s.n}`" class="flex gap-4 py-0.5 text-term-fg hover:text-term-amber">
            <span class="term-amber font-semibold">{{ s.n }}</span><span>{{ s.title.toLowerCase() }}</span>
          </a>
        </TermWindow>
      </div>
    </section>

    <!-- The steps, as one numbered run -->
    <section class="container-x pb-6 pt-16">
      <ol class="flex flex-col">
        <li v-for="s in steps" :id="`step-${s.n}`" :key="s.n" class="grid scroll-mt-28 gap-x-10 gap-y-2 border-t-2 border-line py-8 md:grid-cols-[7rem_minmax(0,22rem)_minmax(0,1fr)]">
          <span class="font-term text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.07em] text-brand">{{ s.n }}</span>
          <h2 class="font-term text-xl font-extrabold leading-snug tracking-[-0.05em]">{{ s.title }}</h2>
          <p class="text-lg text-soft">{{ s.body }}</p>
        </li>
      </ol>
    </section>

    <!-- The first request, three ways -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x flex flex-col gap-9 py-20">
        <div class="flex flex-col gap-3">
          <span class="eyebrow">~/first-request</span>
          <h2 class="h-section">Step five, three ways</h2>
        </div>
        <div class="grid gap-6 lg:grid-cols-2">
          <TermWindow title="curl · HTTP">
            <div><span class="term-amber">$</span> curl -x http://USER:PASS@HOST:PORT https://ifconfig.me</div>
            <div class="term-dim mt-2"># prints the exit IP</div>
          </TermWindow>
          <TermWindow title="curl · SOCKS5">
            <div><span class="term-amber">$</span> curl -x socks5h://USER:PASS@HOST:PORT https://ifconfig.me</div>
            <div class="term-dim mt-2"># socks5h also sends the DNS lookup through the proxy</div>
          </TermWindow>
          <TermWindow title="python · requests" class="lg:col-span-2">
            <pre class="whitespace-pre-wrap"><span class="term-dim">import</span> requests

proxy = <span class="term-amber">"http://USER:PASS@HOST:PORT"</span>
r = requests.get(<span class="term-amber">"https://ifconfig.me"</span>, proxies={<span class="term-amber">"http"</span>: proxy, <span class="term-amber">"https"</span>: proxy}, timeout=30)
print(r.text)  <span class="term-dim"># the exit IP</span></pre>
          </TermWindow>
        </div>
        <dl class="grid gap-x-12 gap-y-7 md:grid-cols-2">
          <div v-for="n in notes" :key="n.title" class="flex flex-col gap-1.5">
            <dt class="font-term text-[15px] font-semibold text-brand">{{ n.title }}</dt>
            <dd class="text-soft">{{ n.body }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Rotating against sticky -->
    <section class="container-x flex flex-col gap-8 py-20">
      <div class="flex flex-col gap-3">
        <span class="eyebrow">~/sessions</span>
        <h2 class="h-section">Rotating or sticky</h2>
        <p class="max-w-2xl text-lg text-soft">You choose per list, not per account, and the price per GB is the same either way.</p>
      </div>
      <div class="overflow-x-auto rounded-lg border-2 border-line bg-surface">
        <table class="w-full min-w-[36rem] border-collapse text-left">
          <caption class="sr-only">Rotating and sticky sessions compared</caption>
          <thead>
            <tr class="border-b-2 border-line font-term text-sm">
              <td class="px-5 py-4" />
              <th scope="col" class="px-5 py-4 font-extrabold tracking-[-0.04em] text-brand">rotating</th>
              <th scope="col" class="px-5 py-4 font-extrabold tracking-[-0.04em] text-brand">sticky</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in modes" :key="m[0]" class="border-t border-line">
              <th scope="row" class="label px-5 py-4 font-normal">{{ m[0] }}</th>
              <td class="px-5 py-4">{{ m[1] }}</td>
              <td class="px-5 py-4">{{ m[2] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-[15px] text-muted">
        Prefer code to clicks? Everything the dashboard does is also in the API.
        <NuxtLink :to="localePath('/dashboard/api')" class="text-brand underline underline-offset-2">The reference is in the dashboard</NuxtLink>
      </p>
    </section>

    <ClosingPrompt id="start-how" :note="`step two takes $${FACTS.minCrypto} in crypto`">
      Step one <em>takes an email.</em>
    </ClosingPrompt>
  </div>
</template>
