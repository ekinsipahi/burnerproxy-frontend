<script setup lang="ts">
/**
 * Home: the private and backconnect proxy page of this shop, for people who
 * point scripts, bots and browsers at a proxy. The three guides and the pool
 * pages go deeper into their own subject; here each gets a few lines and a link.
 */
import { MONEY_PAGES } from '~/data/money'
import { API_LIST, API_LIST_ANSWER } from '~/data/samples'
import { COINS, FACTS, KEPT, NOT_KEPT, POOLS, usd } from '~/data/site'

const localePath = useLocalePath()
const { floor } = usePricing()
await useIntlAlternates('home')
const lowest = computed(() => usd(Math.min(...POOLS.map(p => floor(p.slug)))))

useSeoMeta({
  title: 'Private proxy service: your login, burner IPs | BurnerProxy',
  description: () => `Private proxy service for bots and scripts. The login is yours alone, the ${FACTS.pool} exit IPs are shared and change with every new connection. From ${lowest.value}/GB.`,
  ogTitle: 'Private proxy service: the login is yours, the IPs are burners',
  ogDescription: () => `One address and one login in your script, ${FACTS.pool} exit IPs behind it. Pay by the gigabyte, from ${lowest.value}.`,
  ogType: 'website',
})

const split = [
  {
    sign: '+', title: 'Yours alone', lines: [
      'The username and password. Nobody else spends your gigabytes.',
      'The line behind them: its country, its hold time, its usage count.',
      'What you do with it. The sites you open are not recorded.',
    ],
  },
  {
    sign: '~', title: 'Shared', lines: [
      'The exit IPs. Everyone on a pool draws from the same addresses.',
      'An address you just left can carry somebody else’s request next.',
    ],
  },
  {
    sign: '-', title: 'Not sold here', lines: [
      'One IP reserved for you. Shops call that a static, dedicated or ISP proxy.',
      'If a site has to see the same address next month, this is the wrong tool.',
    ],
  },
]

const specs: Array<[string, string]> = [
  ['Protocols', 'HTTP(S) and SOCKS5'],
  ['Exit IPs', 'IPv4'],
  ['Targeting', 'country, often city'],
  ['Login', 'username and password'],
]

const prices = POOLS.map(p => ({
  ...p,
  to: `/${MONEY_PAGES.find(m => m.pool === p.slug)?.slug}`,
  about: {
    residential: 'IPs on home internet lines. A site sees an ordinary visitor.',
    mobile: 'IPs of phone carriers, for apps and social platforms.',
    datacenter: 'Server IPs, and a site that looks can tell. The lowest rate of the three, made for big jobs.',
  }[p.slug],
}))

const calls: Array<[string, string]> = [
  ['POST /proxies', 'Opens a line: residential, mobile or datacenter.'],
  ['POST /proxies/{id}/list', 'The proxy list API. Up to 3,000 entries at once, by country and city, HTTP or SOCKS5.'],
  ['GET /proxies/{id}/usage', 'Gigabytes per day for one line.'],
  ['GET /account', 'Your balance and the rates you pay right now.'],
  ['DELETE /proxies/{id}', 'Closes a line you no longer need.'],
]

const stuck = [
  { h: 'The login never left your tool', p: 'Chrome takes no login in its proxy setting. It asks for one in a window instead, and a script cannot see that window.' },
  { h: 'A sign in the password broke the address', p: 'Inside a proxy address, write @ as %40 and : as %3A. Or hand the login over in a field of its own.' },
  { h: 'You are looking for an IP allowlist', p: 'There is none. The login travels with the connection, so it works from any machine you own.' },
]

const faqs = [
  { q: 'Is this a VPN?', a: 'No. A VPN moves the whole machine. This carries the one tool you point at it.' },
  { q: 'Can I keep one IP for good?', a: `No. ${FACTS.stickyMaxMinutes} minutes is the longest hold, on a residential line, and it ends sooner if that home goes offline. After that the pool hands you another one.` },
  { q: 'Can I test it first?', a: `There is no trial. The smallest test is a $${FACTS.minCrypto} top-up in crypto, which is at least a gigabyte in every pool. What is left over waits in the wallet.` },
  { q: 'Do I have to register the IP I connect from?', a: 'No. Username and password are enough, so a script can move to another server without a change on our side.' },
  { q: 'Who answers when something breaks?', a: 'A person, if you open a ticket from the dashboard. In the chat next to it an assistant answers first.' },
]
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div>
    <!-- First screen: what it is, and the burner phone at work -->
    <section class="hero overflow-hidden border-b-2 border-line">
      <div class="container-x grid gap-x-14 gap-y-2 lg:min-h-[650px] lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)]">
        <div class="flex flex-col gap-6 pt-10 md:pt-16 lg:pb-16 lg:pt-[72px]">
          <h1 class="h-display text-[clamp(1.85rem,4vw,3.1rem)]">
            Private proxy service: the login is yours, <span class="text-brand">the IPs are burners</span>
          </h1>
          <p class="max-w-[60ch] text-[19px] leading-[1.6] text-soft">
            Put one address and one login in your script. Every new connection leaves through another of {{ FACTS.pool }} home IPs
            in {{ FACTS.countries }} countries, and that IP is what the site logs. Yours stays out of it.
          </p>
          <div class="max-w-[560px]">
            <EmailStart id="start-top" />
            <p class="mt-2.5 text-[15px] text-muted">From {{ lowest }} a GB. Crypto from ${{ FACTS.minCrypto }}. An email, no ID.</p>
          </div>
          <p class="max-w-[52ch] text-sm text-muted">
            Press the yellow key on the phone: every new connection burns one IP. Sample output, the last part of each address is hidden.
          </p>
        </div>
        <BurnerPhone />
      </div>
    </section>

    <!-- What "private" covers -->
    <section class="container-x band">
      <div class="grid max-w-3xl gap-[18px]">
        <h2 class="h-section">Private proxy server: what is yours, what is shared</h2>
        <p class="text-[19px] leading-[1.6] text-soft">“Private” gets stretched a lot in this trade. Here is the split, before you pay for anything.</p>
      </div>
      <div class="mt-9 grid gap-4 md:grid-cols-3">
        <div
          v-for="(s, i) in split" :key="s.title" class="grid content-start gap-3.5 rounded-2xl border-2 p-6"
          :class="i === 0 ? 'border-term-amber bg-term-amber text-term-bg' : 'border-line'"
        >
          <h3 class="flex items-center gap-3 font-term text-[19px] font-bold tracking-[-0.045em]">
            <span class="text-[28px] font-extrabold leading-none" :class="['text-term-bg', 'text-brand', 'text-[#C4573A] dark:text-[#E9957F]'][i]" aria-hidden="true">{{ s.sign }}</span>{{ s.title }}
          </h3>
          <ul class="grid gap-3" :class="{ 'text-soft': i }"><li v-for="l in s.lines" :key="l">{{ l }}</li></ul>
        </div>
      </div>
      <div class="mt-14 grid items-center gap-x-16 gap-y-9 lg:grid-cols-2 lg:pt-4">
        <div class="grid gap-[18px]">
          <h2 class="h-section !text-[clamp(1.4rem,2.3vw,1.9rem)]">Want a private proxy? Buy the login, pick the country</h2>
          <p class="text-lg text-soft">
            A private proxy, US or elsewhere, is a setting here and not another product: choose the country on the line and every
            connection leaves from there. The United States is the largest part of the pool, and a residential line can often be
            narrowed down to a city.
          </p>
          <NuxtLink :to="localePath('/locations')" class="arrow-link">The countries, with the number of IPs in each</NuxtLink>
        </div>
        <CountryBars />
      </div>
    </section>

    <!-- Backconnect, drawn -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x band">
        <div class="grid max-w-3xl gap-[18px]">
          <h2 class="h-section">Backconnect proxy service: one address in, {{ FACTS.pool }} IPs out</h2>
          <p class="text-[19px] leading-[1.6] text-soft">
            What is a backconnect proxy? One gateway you connect to, with a whole pool behind it. Your side never changes, the exit
            does. So there is no list of a thousand IPs to load, test and weed out.
          </p>
        </div>
        <BackconnectFan class="mt-10" />
        <dl class="mt-9 grid gap-x-8 gap-y-4 border-t-2 border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="s in specs" :key="s[0]"><dt class="text-[15px] text-muted">{{ s[0] }}</dt><dd class="font-term text-[15.5px] font-bold tracking-[-0.045em]">{{ s[1] }}</dd></div>
        </dl>
        <p class="mt-6 max-w-[64ch] text-soft">Backconnect proxies go by other names too: rotating proxies, gateway proxies. The idea is the same.</p>
      </div>
    </section>

    <!-- Prices, loud -->
    <section class="band-amber">
      <div class="container-x band">
        <h2 class="h-section">Buy backconnect proxy traffic by the gigabyte</h2>
        <div class="mt-8 grid border-t-[3px] border-term-bg md:grid-cols-3">
          <div v-for="(p, i) in prices" :key="p.slug" class="grid content-start gap-2.5 border-b-[3px] border-term-bg py-7 md:px-5 lg:px-7" :class="i ? 'md:border-l-[3px]' : 'md:!pl-0'">
            <h3 class="font-term text-[17px] font-bold tracking-[-0.045em]">{{ p.name }}</h3>
            <p class="flex flex-col gap-1">
              <span class="font-term text-base font-bold tracking-[-0.04em]">from</span>
              <strong class="price font-term">{{ usd(floor(p.slug)) }}</strong>
              <span class="font-term text-base font-bold tracking-[-0.04em]">a GB</span>
            </p>
            <p>{{ p.about }}</p>
            <NuxtLink :to="localePath(p.to)" class="justify-self-start font-semibold">More about the {{ p.slug }} pool</NuxtLink>
          </div>
        </div>
        <div class="mt-7 grid items-center gap-x-12 gap-y-5 lg:grid-cols-2">
          <p class="text-lg">
            With a backconnect proxy, buy data, not addresses: nothing is charged per IP or per port. The more you top up at once,
            the lower your rate, and it does not go back up. Crypto starts at ${{ FACTS.minCrypto }}, a card at ${{ FACTS.minCard }}, and your
            first top-up gets {{ FACTS.firstTopUpBonusPct }}% on top. Nothing renews. Credit waits in the wallet until you use it.
            <NuxtLink :to="localePath('/pricing')" class="font-semibold">How the rates work</NuxtLink>
          </p>
          <ul class="flex flex-wrap gap-2.5" aria-label="Coins you can pay with">
            <li v-for="c in COINS" :key="c.slug" class="flex items-center gap-2 rounded-full bg-term-bg py-1.5 pl-2 pr-3.5 font-term text-sm font-semibold tracking-[-0.03em] text-term-fg">
              <CoinIcon :slug="c.slug" class="h-6 w-6" />{{ c.name }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Rotation or hold -->
    <section class="container-x band grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
      <div class="grid gap-[18px]">
        <h2 class="h-section">Rotate IP address by address, or hold one for up to two hours</h2>
        <p class="text-[19px] leading-[1.6] text-soft">How to rotate proxies without writing your own IP rotator: leave it to the gateway. You only set the rhythm.</p>
        <div class="mt-1 grid gap-5">
          <div>
            <h3 class="h-small">Change IP address automatically</h3>
            <p class="text-soft">The default. Each new connection gets a new exit. Keep the IP rotating for pages that have nothing to do with each other: listings, prices, stock.</p>
          </div>
          <div>
            <h3 class="h-small">Same IP for a while</h3>
            <p class="text-soft">For logins, carts and anything else with a session. On residential you choose {{ FACTS.stickyMinMinutes }} to {{ FACTS.stickyMaxMinutes }} minutes. Mobile moves on after about a minute, datacenter after about ten.</p>
          </div>
          <div>
            <h3 class="h-small">What counts is the connection</h3>
            <p class="text-soft">A tool that keeps one connection open keeps its exit, whatever the line is set to. Open a new one when you want a new IP.</p>
          </div>
        </div>
      </div>
      <div class="grid gap-4">
        <HoldSlider />
        <p class="text-[15px] text-muted">A held IP is somebody’s home line. If that home goes offline, the line moves on to another one.</p>
      </div>
    </section>

    <!-- Bots and code -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x band">
        <div class="grid max-w-3xl gap-[18px]">
          <h2 class="h-section">Proxies for bots, scrapers and scripts</h2>
          <p class="text-[19px] leading-[1.6] text-soft">
            There is no special bot proxy. What gets sold as bot proxies is one of these three kinds of IP. If a tool takes a proxy
            address, it takes ours: <code class="code-chip">http://USER:PASS@HOST:PORT</code>, or <code class="code-chip">socks5h://</code>
            when the name lookup should go through the proxy too.
          </p>
        </div>
        <ToolTabs class="mt-8" />
        <div class="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-3">
          <div>
            <h3 class="h-small">The best proxy for bots</h3>
            <p class="text-soft">The lowest-priced pool that still gets an answer. Start with datacenter. If the site turns servers away, move the same script to residential, then to mobile. The best proxies for bots that stay signed in are residential ones with a hold time.</p>
          </div>
          <div>
            <h3 class="h-small">What people run</h3>
            <p class="text-soft">Price monitors, stock alerts, browser automation, test runs, collectors of public data.</p>
          </div>
          <div>
            <h3 class="h-small">Not on this network</h3>
            <p class="text-soft">Spam, break-ins, attacks. The <NuxtLink :to="localePath('/acceptable-use-policy')" class="text-brand underline underline-offset-2">acceptable use policy</NuxtLink> does not care whether a person or a script did it.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Browser profiles -->
    <section class="container-x band grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
      <div class="grid gap-[18px]">
        <h2 class="h-section">Multi account browser: one profile, one proxy</h2>
        <p class="text-[19px] leading-[1.6] text-soft">A fingerprint browser gives each profile its own cookies, fonts and canvas. The IP is the part it cannot make up. That part comes from here.</p>
        <p class="text-soft">Give your browser profiles an entry each, with its own country, hold time and login. We do not make the browser, only what goes into its proxy fields. What a site says about several accounts still applies to you.</p>
        <p class="text-soft">Plain Chrome profiles need the HTTP port: Chrome has no way to sign in to a SOCKS5 proxy. And switch WebRTC off, or the browser may still show your own IP.</p>
      </div>
      <ProfileCards />
    </section>

    <!-- The API -->
    <section id="api" class="scroll-mt-20 border-y-2 border-line bg-surface">
      <div class="container-x band">
        <div class="grid max-w-3xl gap-[18px]">
          <h2 class="h-section">Proxy server API: lines, lists and usage from code</h2>
          <p class="text-[19px] leading-[1.6] text-soft">The proxy API does the parts you would script: open a line, build a list, read the meter. This call makes three entries in the US that hold their IP for 30 minutes.</p>
        </div>
        <div class="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <CodeBlock :code="API_LIST" lang="shell" title="request" />
          <CodeBlock :code="API_LIST_ANSWER" lang="output" title="answer" />
        </div>
        <p class="mt-5 max-w-[66ch] text-soft">
          Set <code class="code-chip">session_mode</code> to <code class="code-chip">rotating</code> and the same call is a rotating
          proxy API: one entry is enough then, and every new connection through it gets another exit.
        </p>
        <ul class="mt-8 grid border-t-2 border-line">
          <li v-for="c in calls" :key="c[0]" class="grid gap-x-8 gap-y-1 border-b-2 border-line py-3.5 md:grid-cols-[17.5rem_minmax(0,1fr)]">
            <code class="font-term text-sm font-semibold tracking-[-0.04em] text-brand">{{ c[0] }}</code><span class="text-soft">{{ c[1] }}</span>
          </li>
        </ul>
        <p class="mt-5 max-w-[70ch] text-[15px] text-muted">120 calls a minute per account. You can create a key after your first top-up. Top-ups and tickets stay in the dashboard.</p>
      </div>
    </section>

    <!-- The most common dead end -->
    <section class="band-amber">
      <div class="container-x band grid gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div class="grid content-start gap-4">
          <span class="big-code font-term" aria-hidden="true">407</span>
          <h2 class="h-section">First run, first error? <span class="inline-block">It is the login</span></h2>
          <p class="text-lg">The proxy answered, but it did not get a username and password it knows. The site you wanted never saw the request.</p>
          <NuxtLink :to="localePath('/407-proxy-authentication-required')" class="justify-self-start text-lg font-semibold">Every cause of a 407, tool by tool</NuxtLink>
        </div>
        <ul class="grid border-t-[3px] border-term-bg">
          <li v-for="s in stuck" :key="s.h" class="border-b-[3px] border-term-bg py-5">
            <h3 class="h-small !text-[18px]">{{ s.h }}</h3>
            <p>{{ s.p }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- What we end up knowing -->
    <section class="container-x band">
      <div class="grid max-w-3xl gap-[18px]">
        <h2 class="h-section">What a burner proxy knows about you</h2>
        <p class="text-[19px] leading-[1.6] text-soft">Take it as a temporary proxy for one job, or as a one-time proxy for a single request. There is no plan to cancel afterwards. The account still leaves five things with us, and here they are.</p>
      </div>
      <ul class="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="k in KEPT" :key="k.key" class="grid content-start gap-1 rounded-xl border-2 border-line p-5">
          <b class="font-term text-[15.5px] tracking-[-0.045em]">{{ k.label }}</b><span class="text-soft">{{ k.short }}</span>
        </li>
        <li v-for="k in NOT_KEPT" :key="k.key" class="grid content-start gap-1 rounded-xl border-2 border-dashed border-line p-5">
          <b class="font-term text-[15.5px] tracking-[-0.045em] text-muted line-through decoration-brand decoration-2">{{ k.label }}</b><span class="text-soft">{{ k.short }}</span>
        </li>
      </ul>
      <p class="mt-6 max-w-[70ch] text-soft">
        What a proxy does not change: your cookies, your logins and your browser’s fingerprint. It swaps the IP. That is the whole
        trick. <NuxtLink :to="localePath('/what-we-keep')" class="text-brand underline underline-offset-2">Each of these, explained</NuxtLink>
      </p>
    </section>

    <!-- Questions -->
    <section class="border-t-2 border-line bg-surface">
      <div class="container-x band">
        <h2 class="h-section">Short questions, short answers</h2>
        <dl class="mt-9 grid gap-x-14 gap-y-8 md:grid-cols-2">
          <div v-for="f in faqs" :key="f.q" class="grid content-start gap-1.5">
            <dt class="font-term text-[16.5px] font-bold leading-snug tracking-[-0.045em]">{{ f.q }}</dt><dd class="text-soft">{{ f.a }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <ClosingPrompt id="start-end" note="residential, mobile and datacenter from one wallet">
      An email, five dollars, and <em>your IP stays home</em>
    </ClosingPrompt>
  </div>
</template>

<style scoped>
.hero { background: radial-gradient(60% 90% at 78% 100%, rgb(255 176 0 / 0.2) 0, rgb(255 176 0 / 0.07) 45%, transparent 78%); }
.price { font-size: clamp(3.6rem, 7.2vw, 5.6rem); font-weight: 800; line-height: 0.95; letter-spacing: -0.11em; margin-left: -0.05em; }
.big-code { font-size: clamp(5rem, 11vw, 8.5rem); font-weight: 800; line-height: 0.85; letter-spacing: -0.11em; margin-left: -0.05em; }
.h-small { margin-bottom: 0.3rem; font: 700 17px/1.4 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.045em; }
.arrow-link { justify-self: start; font-family: "Martian Mono", ui-monospace, monospace; font-size: 14px; color: rgb(var(--c-brand)); text-decoration: underline; text-underline-offset: 4px; }
</style>
