<script setup lang="ts">
/**
 * Home: the private proxy service page of this shop, and the first stop for
 * somebody who typed "buy rotating proxies", "buy proxy" or "proxy provider":
 * what is sold, what it costs, how to buy, what is not sold, how to judge a
 * shop. The product pages and the guides go deeper into their own subject;
 * here each gets a few lines and a link.
 */
import { PRODUCTS, productOf } from '~/data/products'
import { API_LIST, API_LIST_ANSWER } from '~/data/samples'
import { COINS, FACTS, KEPT, NOT_KEPT, POOLS, usd } from '~/data/site'

const localePath = useLocalePath()
const { floor } = usePricing()
await useIntlAlternates('home')
const lowest = computed(() => usd(Math.min(...POOLS.map(p => floor(p.slug)))))

useSeoMeta({
  title: 'Private proxy service: buy rotating proxies, burn IPs | BurnerProxy',
  description: () => `Rotating proxies for sale by the gigabyte: a private login, shared exit IPs, another one for every new connection. Home, phone and server IPs from ${lowest.value}/GB.`,
  ogTitle: 'Buy rotating proxies: the login is yours, the IPs are burners',
  ogDescription: () => `One address and one login in your script, ${FACTS.pool} exit IPs behind it. Pay by the gigabyte, from ${lowest.value}.`,
  ogType: 'website',
})

/* What is sold, with the page of each pool */
const about = {
  residential: 'IPs on home internet lines. A site sees a household.',
  mobile: 'IPs of phone carriers, for apps and social platforms.',
  datacenter: 'Server IPs, and a site that looks can tell. The lowest rate of the three, made for big jobs.',
}
const prices = POOLS.map(p => ({ ...p, page: productOf(p.slug), about: about[p.slug] }))
const [backconnect, socks] = ['backconnect-proxies', 'buy-socks5-proxies'].map(s => PRODUCTS.find(p => p.slug === s)!)

const steps: Array<[string, string]> = [
  ['An email', 'It opens the account. No ID, no phone number.'],
  ['A top-up', `$${FACTS.minCrypto} is enough in crypto, a card starts at $${FACTS.minCard}. Even the smallest one is at least a gigabyte, in every pool.`],
  ['A line', 'Residential, mobile or datacenter, a country, and whether the IP changes or stays for a while.'],
  ['Four strings', 'HOST, PORT, username, password. Paste them wherever a tool asks for a proxy. They work from any machine, there is no IP to register first.'],
]
/** A command that does not exist, with answers that hold. */
const wishes: Array<[string, string]> = [
  ['buy proxy --rotating', 'yes, from the first connection. a hold time stops it for a while.'],
  ['buy proxy --http', 'yes. HTTP, HTTPS and SOCKS5 are on every line.'],
  ['buy proxy --ipv4', 'yes, every exit. IPv6 is not sold.'],
  ['buy proxy --private', 'the login, yes. an IP for you alone, no.'],
  ['buy proxy --unlimited', 'no. gigabytes are counted, new IPs are not.'],
]

/* What "private" covers */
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
      'When you buy shared proxy traffic, the neighbours come with it.',
    ],
  },
  {
    sign: '-', title: 'Not sold here', lines: [
      'One IP reserved for you. Shops call that a static, dedicated or ISP proxy.',
      'If a site has to see the same address next month, this is the wrong tool.',
    ],
  },
]
/* Four questions for any shop */
const askThem = [
  { q: 'Is the price on the page?', bad: '“Contact sales.” On a proxy service website that means: it depends on who is asking.', here: 'The lowest rate of each pool is. The rest of the table opens with your account.' },
  { q: 'What is the smallest bill?', bad: 'A month, or a bundle with an end date.', here: `$${FACTS.minCrypto} with a coin, $${FACTS.minCard} with a card. Whatever is left over waits for you.` },
  { q: 'What if an exit goes offline?', bad: '“That does not happen.”', here: 'It happens. The line moves on to another one, and an IP you were holding is gone.' },
  { q: 'Who answers when it breaks?', bad: 'A page of frequently asked questions.', here: 'A person, on a ticket. In the chat an assistant answers first.' },
]
/** Run against a local proxy: 200 200, 200 403, 200 429, 407 000 and 000 000 are what curl 8.5 prints. */
const TWENTY = `# twenty requests to the page you need, answers counted
for i in $(seq 20); do
  curl -s -o /dev/null -m 20 \\
    -w '%{http_connect} %{http_code}\\n' \\
    -x http://USER:PASS@HOST:PORT https://example.com/
done | sort | uniq -c`
const answers: Array<[string, string]> = [
  ['200 200', 'The page came back.'],
  ['200 403, 200 429', 'The proxy worked, the site said no.'],
  ['407 000', 'The login is wrong.'],
  ['000 000', 'Nothing answered at that address.'],
]

const faqs = [
  { q: 'If I buy rotating proxy access, what changes and what stays?', a: 'The exit IP burns: every new connection gets another one. Host, port, username and password stay, so you edit your script once. To watch it happen, ask ifconfig.me/ip twice through the line, in two curl commands: two addresses come back, and neither is yours.' },
  { q: 'Do I buy proxy servers by the piece?', a: 'No. Nobody has to buy proxy IP address by address here. Stop counting proxy servers, buy gigabytes, and every new connection brings another IP. There is no single proxy for sale, and no pack of fifty either.' },
  { q: 'Do you sell bulk proxies?', a: 'Not as a pack. People buy cheap private proxies by the hundred to have enough addresses; here one line draws on the whole pool. A tool that insists on a list gets one: up to 3,000 entries, at no extra charge.' },
  { q: 'Which is the best proxy reseller program?', a: 'One that lets you see your customers’ traffic without asking anybody. Here you apply from your account. After a yes you open lines for your own customers, watch what each of them uses, and can do both through the API.' },
  { q: 'Will somebody call me if I buy a proxy service online?', a: 'No. Nobody calls you, and there is no form for a quote. You buy proxies online here the way you top up a phone.' },
  { q: 'Which is the best proxy website for a small job?', a: `One that takes a small payment and lets the rest wait. Here that is $${FACTS.minCrypto}, and credit does not expire. The best proxies to buy for a small job are the ones you can walk away from. A good proxy service also puts its “no” on the page. Ours is further up, under “Not sold here”.` },
  { q: 'What is a good proxy?', a: 'One the site still answers. It does not have to be fast, foreign or expensive. Good proxies for a price monitor are the lowest-priced ones that get the page, and good proxy servers are dull: they answer, and that is the whole story. The best proxy server for a picky app may be a phone.' },
  { q: 'Is this a VPN?', a: 'No. A VPN moves the whole machine. This carries the one tool you point at it.' },
  { q: 'Can I keep one IP for good?', a: `No. ${FACTS.stickyMaxMinutes} minutes is the longest hold, on a residential line, and it ends sooner if that home goes offline. After that the pool hands you another one.` },
  { q: 'Can I test it first?', a: `There is no trial. The best proxy buy for a test is the smallest one, a $${FACTS.minCrypto} top-up in crypto, which is at least a gigabyte in every pool. What is left over waits in the wallet.` },
]
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div>
    <!-- First screen: what it is, and a hand of cards that burn -->
    <BurnTable>
      <h1 class="h-display home">
        Buy rotating proxies: the login is yours, <span class="hot">the IPs are burners</span>
      </h1>
      <p class="max-w-[38rem] text-xl leading-relaxed text-soft">
        The private part of this private proxy service is a username and a password. Put them in your script once. Every new
        connection then leaves through another of {{ FACTS.pool }} home IPs in {{ FACTS.countries }} countries, and that IP is what
        the site logs. Yours stays out of it.
      </p>
      <div>
        <EmailStart id="start-top" />
        <p class="mt-3 text-base text-muted">Home, phone and server IPs, from {{ lowest }} a GB. Crypto from ${{ FACTS.minCrypto }}. An email, no ID.</p>
      </div>
      <p class="max-w-[36rem] text-base text-muted">
        Press “New connection”: every new connection burns one IP. Sample addresses, with the end of each one blacked out.
      </p>
    </BurnTable>

    <!-- What is sold and what it costs: three cards -->
    <section class="ash">
      <div class="container-x band">
        <div class="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <h2 class="h-section">Buy proxy service like prepaid phone credit</h2>
          <p class="text-xl leading-relaxed">Load the wallet, burn gigabytes, load it again when it is empty. Nothing renews, and nothing is charged per IP or per port. There are three kinds of rotating proxies for sale, each at its own rate:</p>
        </div>
        <div class="deck">
          <div v-for="(p, i) in prices" :key="p.slug" class="pcard pcard-live" :class="['pcard-fire', 'pcard-soot', ''][i]">
            <p class="corner" aria-hidden="true">from <SuitIcon :kind="p.slug" /></p>
            <p class="middle">
              <SuitIcon :kind="p.slug" />
              <span class="sr-only">from</span>
              <strong>{{ usd(floor(p.slug)) }}</strong>
              <span>a GB</span>
            </p>
            <div>
              <h3>{{ p.name }}</h3>
              <p>{{ p.about }}</p>
              <NuxtLink :to="localePath(`/${p.page.slug}`)">{{ p.page.name }}</NuxtLink>
            </div>
          </div>
        </div>
        <div class="mt-12 grid items-start gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <div class="grid gap-3 text-lg">
            <p>
              Two more ways to spend the same gigabytes:
              <NuxtLink :to="localePath(`/${backconnect.slug}`)" class="font-semibold">{{ backconnect.name }}</NuxtLink>, one address with a whole pool behind it, and
              <NuxtLink :to="localePath(`/${socks.slug}`)" class="font-semibold">{{ socks.name }}</NuxtLink>, for programs that do not speak HTTP.
            </p>
            <p>
              The more you top up at once, the lower your rate, and the step you reach is yours. Your first top-up gets {{ FACTS.firstTopUpBonusPct }}%
              on top. <NuxtLink :to="localePath('/pricing#amounts')" class="font-semibold">Rotating proxy pricing for 5, 10, 50 and 100 GB</NuxtLink>
            </p>
          </div>
          <ul class="flex flex-wrap gap-2.5" aria-label="Coins you can pay with">
            <li v-for="c in COINS" :key="c.slug" class="flex items-center gap-2 rounded-full bg-term-bg py-1.5 pl-2 pr-4 font-semibold text-term-fg">
              <CoinIcon :slug="c.slug" class="h-6 w-6" />{{ c.name }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- How to buy, and the command that does not exist -->
    <section class="container-x band">
      <h2 class="h-section max-w-3xl">Buy HTTP proxy access in four steps, SOCKS5 included</h2>
      <ol class="four">
        <li v-for="(s, i) in steps" :key="s[0]" class="pcard pcard-live">
          <span class="number" aria-hidden="true">{{ i + 1 }}</span>
          <span class="sign" aria-hidden="true">
            <template v-if="i === 0">@</template>
            <template v-else-if="i === 1">${{ FACTS.minCrypto }}</template>
            <template v-else-if="i === 2"><SuitIcon kind="home" /><SuitIcon kind="cell" /><SuitIcon kind="rack" /></template>
            <template v-else><b>HOST</b><b>PORT</b><b>USER</b><b>PASS</b></template>
          </span>
          <h3>{{ s[0] }}</h3>
          <p>{{ s[1] }}</p>
        </li>
      </ol>
      <div class="mt-14 grid items-center gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div class="grid gap-4">
          <p class="text-xl leading-relaxed text-soft">There is no such command. The answers hold anyway.</p>
          <NuxtLink :to="localePath('/how-it-works')" class="justify-self-start font-semibold text-brand underline underline-offset-4">The long version, up to the first answer</NuxtLink>
        </div>
        <TermWindow title="if it were one command">
          <dl class="grid gap-3.5 py-1">
            <div v-for="w in wishes" :key="w[0]" class="grid gap-0.5">
              <dt class="font-semibold"><span class="term-amber" aria-hidden="true">$ </span>{{ w[0] }}</dt>
              <dd class="term-dim">{{ w[1] }}</dd>
            </div>
          </dl>
        </TermWindow>
      </div>
    </section>

    <!-- What "private" covers -->
    <section id="private" class="ash scroll-mt-28">
      <div class="container-x band">
        <div class="grid max-w-3xl gap-5">
          <h2 class="h-section">Private proxy server: what is yours, what is shared</h2>
          <p class="text-xl leading-relaxed text-soft">“Private” gets stretched a lot in this trade. Here is the split, before you pay for anything.</p>
        </div>
        <div class="split">
          <div v-for="(s, i) in split" :key="s.title">
            <span :class="{ 'text-brand': !i }" aria-hidden="true">{{ s.sign }}</span>
            <h3>{{ s.title }}</h3>
            <ul><li v-for="l in s.lines" :key="l">{{ l }}</li></ul>
          </div>
        </div>
        <div class="mt-14 grid items-start gap-x-16 gap-y-10 lg:grid-cols-2">
          <div class="grid gap-7">
            <div>
              <h3 class="h-small">Best private proxy service: which “private” do you need?</h3>
              <p class="text-soft">
                “Best private proxies” is the name of two different goods. If the IP has to be yours alone, buy the IP itself, by the month, from
                a shop that rents them. If it may be a shared proxy, buy traffic: your own login, and a new address for each connection, or one that you hold for up to two hours.
              </p>
            </div>
            <div>
              <h3 class="h-small">The cheapest private proxies are billed while you sleep</h3>
              <p class="text-soft">
                Even the cheapest private proxy costs the same at three in the morning, and bulk private proxies are the same bill
                a hundred times. A private proxy server paid by the month has no off switch. Most people who buy private proxies cheap are buying idle time: a hundred IPs, five of them busy. If any new address
                will do, look for a cheap private proxy service with a meter. Here a GB starts at {{ lowest }}, and a line costs nothing
                while it waits.
              </p>
            </div>
          </div>
          <div class="grid gap-5">
            <div>
              <h3 class="h-small">Want a private proxy? Buy the login, pick the country</h3>
              <p class="text-soft">
                A private proxy, US or elsewhere, is a setting here and not another product: choose the country on the line and every
                connection leaves from there.
                <NuxtLink :to="localePath('/locations')" class="text-brand underline underline-offset-2">The countries, and how many homes each one has</NuxtLink>
              </p>
            </div>
            <CountryBars />
          </div>
        </div>
      </div>
    </section>

    <!-- One address in, drawn -->
    <section class="container-x band">
      <div class="grid max-w-3xl gap-5">
        <h2 class="h-section">Online proxy service: one address in, {{ FACTS.pool }} IPs out</h2>
        <p class="text-xl leading-relaxed text-soft">
          A website proxy service has an address bar: you type a site in, and its server fetches the page for you. This is the other
          kind of proxy service. Web pages, API calls, app traffic: your browser, bot or script sends all of it to one gateway with
          the whole pool behind it, and each new connection comes out somewhere else. No list of a thousand IPs to load, test and
          weed out.
        </p>
      </div>
      <BackconnectFan class="mt-10" />
      <p class="mt-7 max-w-[70ch] text-soft">
        The trade calls this a backconnect gateway.
        <NuxtLink :to="localePath(`/${backconnect.slug}`)" class="text-brand underline underline-offset-2">When one address beats a list, and when it does not</NuxtLink>
      </p>

      <div class="mt-20 grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
        <div class="grid gap-5">
          <h2 class="h-section">Rotate IP address by address, or hold one for up to two hours</h2>
          <p class="text-xl leading-relaxed text-soft">How to rotate proxies without writing your own IP rotator: leave it to the gateway. Nobody has to buy proxy IP rotation on top, because every line has it, at the same rate. You only set the rhythm.</p>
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
              <p class="text-soft">While a tool keeps a connection open it keeps the exit too, whatever the line is set to. Open a new one when you want a new IP.</p>
            </div>
          </div>
        </div>
        <div class="grid gap-4">
          <HoldSlider />
          <p class="text-[15px] text-muted">A held IP is somebody’s home line. If that home goes offline, the line moves on to another one.</p>
        </div>
      </div>
    </section>

    <!-- Bots and code -->
    <section class="ash">
      <div class="container-x band">
        <div class="grid max-w-3xl gap-5">
          <h2 class="h-section">Proxies for bots, scrapers and scripts</h2>
          <p class="text-xl leading-relaxed text-soft">
            There is no special bot proxy. What gets sold as bot proxies is one of these three kinds of IP. If a tool takes a proxy
            address with a login in it, it takes ours: <code class="code-chip">http://USER:PASS@HOST:PORT</code>, or <code class="code-chip">socks5h://</code>
            when the name lookup should go through the proxy too.
          </p>
        </div>
        <ToolTabs class="mt-8" />
        <p class="mt-6 text-soft">
          First run, first error? If it says 407, the proxy did not get a login it knows.
          <NuxtLink :to="localePath('/407-proxy-authentication-required')" class="text-brand underline underline-offset-2">Every cause of a 407, tool by tool</NuxtLink>
        </p>
        <div class="mt-11 grid gap-x-14 gap-y-8 md:grid-cols-2">
          <div>
            <h3 class="h-small">The best proxy to buy first</h3>
            <p class="text-soft">You cannot buy “best”. Proxy pools are cheap or dear, and a site takes them or not. The best proxy for bots is the lowest-priced one that still gets an answer, so start with datacenter. If the site turns servers away, move the same script to residential, then to mobile. The best proxies for bots that stay signed in are residential ones with a hold time.</p>
          </div>
          <div>
            <h3 class="h-small">A proxy service for web scraping swaps the IP, and only that</h3>
            <p class="text-soft">The site sees another IP on each new connection. Parsing, retries and good manners stay with your code. And the best paid proxies in the world do not help when every request carries the same cookie.</p>
          </div>
          <div>
            <h3 class="h-small">Is there a proxy service YouTube accepts?</h3>
            <p class="text-soft">Nobody can promise you that, us included. What is certain is the meter: video is the heaviest thing you can send through a line. Fine for a look at a page or an ad from another country, a waste for watching.</p>
          </div>
          <div>
            <h3 class="h-small">What people run, and what may not run</h3>
            <p class="text-soft">Price monitors, stock alerts, browser automation, test runs, collectors of public data. No spam, no break-ins, no attacks: the <NuxtLink :to="localePath('/acceptable-use-policy')" class="text-brand underline underline-offset-2">acceptable use policy</NuxtLink> does not care whether a person or a script did it.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Browser profiles -->
    <section class="container-x band grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
      <div class="grid gap-5">
        <h2 class="h-section">Multi account browser: one profile, one proxy</h2>
        <p class="text-xl leading-relaxed text-soft">A fingerprint browser gives each profile its own cookies, fonts and canvas. The IP is the part it cannot make up. That part comes from here.</p>
        <p class="text-soft">Give your browser profiles an entry each, with its own country, hold time and login. We do not make the browser, only what goes into its proxy fields. What a site says about several accounts still applies to you.</p>
        <p class="text-soft">Plain Chrome profiles need the HTTP port: Chrome does not send a login to a SOCKS5 proxy. And switch WebRTC off, or the browser may still show your own IP.</p>
      </div>
      <ProfileCards />
    </section>

    <!-- How to judge a shop -->
    <section id="provider" class="ash scroll-mt-28">
      <div class="container-x band">
        <div class="grid max-w-3xl gap-5">
          <h2 class="h-section">Proxy companies sound alike. Four questions tell them apart</h2>
          <p class="text-xl leading-relaxed text-soft">
            Open five paid proxy sites and every proxy provider has millions of IPs, a big button and “premium proxy servers”. Any of them can call an IP proxy premium. Nobody can
            tell you where to buy proxy server access without knowing the site you are after. First the site, then the kind of
            proxies, provider last. These questions work for any proxy vendor, this one included.
          </p>
        </div>
        <div class="ask mt-9">
          <p class="ask-row ask-head" aria-hidden="true"><span>Ask the proxy service provider</span><span>A bad sign</span><span>Here</span></p>
          <div v-for="a in askThem" :key="a.q" class="ask-row">
            <h3 class="h-small !mb-0">{{ a.q }}</h3>
            <p class="signed text-soft"><b class="text-no" aria-hidden="true">-</b><span><span class="sr-only">A bad sign: </span>{{ a.bad }}</span></p>
            <p class="signed"><b class="text-brand" aria-hidden="true">+</b><span><span class="sr-only">Here: </span>{{ a.here }}</span></p>
          </div>
        </div>

        <div class="mt-14 grid items-start gap-x-14 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
          <div>
            <h3 class="h-small">Best proxy provider? Ask your script, not a top ten</h3>
            <p class="mt-2 text-soft">
              Lists called “Top 10 proxy providers”, “Best proxy services 2027” or “Best paid proxy sites” often earn a commission from the
              top proxy providers they name. Look for the word “affiliate” at the bottom.
            </p>
            <p class="mt-3 text-soft">
              The best proxy providers for one site fail on the next, and no proxy server provider can know yours. So load the smallest
              amount with two proxy service providers, point this at the page you need and count. The best proxy service provider is the
              one that brings more pages back. A best proxy IP provider for every site does not exist.
            </p>
          </div>
          <div class="grid gap-4">
            <CodeBlock :code="TWENTY" lang="shell" title="twenty.sh" />
            <dl class="grid gap-x-5 gap-y-1.5 sm:grid-cols-[max-content_minmax(0,1fr)]">
              <template v-for="a in answers" :key="a[0]"><dt class="font-mono text-base font-semibold text-brand">{{ a[0] }}</dt><dd class="text-soft">{{ a[1] }}</dd></template>
            </dl>
          </div>
        </div>

        <div class="mt-12 grid gap-x-10 gap-y-7 border-t border-line pt-9 md:grid-cols-3">
          <div>
            <h3 class="h-small">Premium proxies: ask what the plain ones lack</h3>
            <p class="text-soft">Before you buy premium proxies, ask for the number behind the word. Nothing makes a proxy server premium except the person writing the page. One shop calls its residential proxies premium, at the next a premium proxy server just has fewer customers on it. Before you pick the best premium proxy service, let each of them say what a premium proxy IP does that a plain one does not. The best premium proxies come with a number there. You cannot buy premium proxy access here, because there is no lesser one: the smallest wallet draws from the same pools as the biggest.</p>
          </div>
          <div>
            <h3 class="h-small">Paid proxy servers or a list from a forum</h3>
            <p class="text-soft">An open list does not say who runs an address, or whether it still answers in ten minutes. A paid proxy server comes with a login, a meter and somebody to complain to. The best proxies, paid or not, are the ones you can check, and the best paid proxy service shows you all three before you pay. One that shows none is a list with a checkout.</p>
          </div>
          <div>
            <h3 class="h-small">What makes a fast proxy service fast</h3>
            <p class="text-soft">The last stretch of road. Fast private proxies and fast shared ones owe it to the same thing, the line behind the exit. A datacenter exit hangs on server bandwidth and answers first. A home line is as quick as that home, a phone as quick as its mast. The best fast proxy is a short detour: to buy fast proxy traffic for big files, take datacenter in a country near the site.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- The API -->
    <section id="api" class="container-x band scroll-mt-28">
      <div class="grid max-w-3xl gap-5">
        <h2 class="h-section">Proxy server API: lines, lists and usage from code</h2>
        <p class="text-xl leading-relaxed text-soft">The proxy API does the parts you would script: open a line, build a list, read the meter, close the line again. This is the proxy list API at work on a residential line: three entries in the US that hold their IP for 30 minutes.</p>
      </div>
      <div class="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <CodeBlock :code="API_LIST" lang="shell" title="request" />
        <CodeBlock :code="API_LIST_ANSWER" lang="output" title="answer" />
      </div>
      <p class="mt-5 max-w-[66ch] text-soft">
        Set <code class="code-chip">session_mode</code> to <code class="code-chip">rotating</code> and the same call is a rotating
        proxy API: one entry is enough then, and every new connection through it gets another exit.
      </p>
      <p class="mt-3 max-w-[70ch] text-[15px] text-muted">API is the base address on the API page of your dashboard, KEY your key, LINE the id of the line. Up to 3,000 entries at once, 120 calls a minute. You can create a key after your first top-up.</p>
    </section>

    <!-- What we end up knowing -->
    <section>
      <div class="container-x band">
        <div class="grid max-w-3xl gap-5">
          <h2 class="h-section">Anonymous proxy services “know nothing”. This one shows you its list</h2>
          <p class="text-xl leading-relaxed text-soft">
            An anonymous proxy service hides you from the site, not from itself. Take a burner proxy as a temporary proxy for one job, or as
            a one-time proxy for a single request: there is no plan to cancel afterwards. The account still leaves a few things with us.
            Here are the five that matter, and <NuxtLink :to="localePath('/what-we-keep')" class="text-brand underline underline-offset-2">the small ones have a page too</NuxtLink>.
          </p>
        </div>
        <ul class="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="k in KEPT" :key="k.key" class="box grid content-start gap-1">
            <b class="text-lg">{{ k.label }}</b><span class="text-soft">{{ k.short }}</span>
          </li>
          <li v-for="k in NOT_KEPT" :key="k.key" class="grid content-start gap-1 rounded-[18px] border-2 border-dashed border-line p-6">
            <b class="text-lg text-muted line-through decoration-brand decoration-2">{{ k.label }}</b><span class="text-soft">{{ k.short }}</span>
          </li>
        </ul>
        <div class="mt-9 grid gap-x-14 gap-y-7 md:grid-cols-2">
          <div>
            <h3 class="h-small">Is the proxy service anonymous if I pay in crypto?</h3>
            <p class="text-soft">More than with a card, because a card puts your name in the payment company’s books. If you buy anonymous proxy access for one job, use an email address made for it, and Monero. The IPs you sign up and sign in from stay on the list above. <NuxtLink :to="localePath('/crypto')" class="text-brand underline underline-offset-2">What a coin gives away</NuxtLink></p>
          </div>
          <div>
            <h3 class="h-small">What no proxy changes</h3>
            <p class="text-soft">Your cookies, your logins and your browser’s fingerprint. An IP proxy service swaps the IP. That is the whole trick. <NuxtLink :to="localePath('/what-we-keep')" class="text-brand underline underline-offset-2">Each record, explained</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <!-- Questions -->
    <section class="ash">
      <div class="container-x band">
        <h2 class="h-section">Short questions, short answers</h2>
        <div class="mt-9 grid gap-x-14 gap-y-8 md:grid-cols-2">
          <div v-for="f in faqs" :key="f.q" class="grid content-start gap-1.5">
            <h3 class="h-small !mb-0">{{ f.q }}</h3><p class="text-soft">{{ f.a }}</p>
          </div>
        </div>
      </div>
    </section>

    <ClosingPrompt id="start-end" note="residential, mobile and datacenter from one wallet">
      An email, five dollars, and <em>your IP stays home</em>
    </ClosingPrompt>
  </div>
</template>

<style scoped>
.home { font-size: clamp(2.8rem, 5.1vw, 5.25rem); line-height: 0.92; }
/* the three pools, three cards on the table */
.deck { display: grid; gap: 1.75rem; max-width: 22rem; margin: 3.25rem auto 0; }
.deck .pcard { display: grid; grid-template-rows: auto 1fr auto; aspect-ratio: 5 / 7; padding: 1.1rem 1.4rem 1.5rem; }
.deck .corner { display: flex; align-items: flex-start; justify-content: space-between; font: 800 2.4rem/0.95 var(--f-head); }
.deck .corner svg { width: 2rem; height: 2rem; margin-top: 0.25rem; }
.deck .middle { display: grid; place-content: center; justify-items: center; gap: 0.35rem; }
.deck .middle svg { width: min(8rem, 42%); height: auto; aspect-ratio: 1; margin-bottom: 0.5rem; }
.deck .middle strong { font: 800 clamp(3.9rem, 6.6vw, 5.6rem)/0.8 var(--f-head); }
.deck .middle span { font: 600 1.05rem/1.4 var(--f-mono); }
.deck h3 { font: 700 2.1rem/1 var(--f-head); }
.deck h3 + p { margin: 0.35rem 0 0.5rem; line-height: 1.45; }
.deck a { font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
.deck a::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
@media (min-width: 860px) {
  .deck { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(1rem, 2.4vw, 2rem); max-width: none; }
  .deck .pcard:nth-child(1) { transform: rotate(-2.4deg); }
  .deck .pcard:nth-child(2) { transform: translateY(-14px) rotate(0.5deg); }
  .deck .pcard:nth-child(3) { transform: rotate(2.2deg); }
  .deck .pcard:hover { transform: translateY(-20px); }
}
@media (min-width: 860px) and (max-width: 1099px) { .deck .pcard { aspect-ratio: auto; min-height: 27rem; padding-inline: 1.1rem; } }
/* the four steps, a hand fanned out */
.four { display: grid; justify-items: center; margin-top: 2.75rem; }
.four li { display: flex; flex-direction: column; gap: 0.6rem; width: min(20rem, 88%); padding: 1.25rem 1.6rem 3.4rem; box-shadow: -10px 10px 30px -10px #000; }
.four li + li { margin-top: -1.5rem; }
.four li:nth-child(odd) { transform: rotate(-2.6deg) translateX(-12px); }
.four li:nth-child(even) { transform: rotate(2.6deg) translateX(12px); }
.four .number { font: 800 4.6rem/0.8 var(--f-head); color: #E8420B; }
.four .sign { position: absolute; top: 1.35rem; right: 1.6rem; display: flex; align-items: center; gap: 0.5rem; font: 800 3.6rem/0.8 var(--f-head); }
.four .sign svg { width: 2rem; height: 2rem; }
.four .sign b { padding: 0.35rem 0.45rem; border: 2px solid currentColor; border-radius: 7px; font: 700 0.875rem/1 var(--f-mono); }
.four .sign b:nth-child(n + 3) { display: none; }
.four h3 { font: 700 2rem/1 var(--f-head); }
.four p { line-height: 1.45; }
@media (min-width: 900px) {
  .four { display: flex; justify-content: center; padding-block: 1.5rem 2rem; }
  .four li { flex: 0 1 20rem; aspect-ratio: 5 / 7.3; margin-inline: -8px; padding: 1.25rem 2.9rem 1.5rem 1.5rem; }
  .four li:last-child { padding-right: 1.5rem; }
  .four li + li { margin-top: 0; }
  .four .sign { position: static; flex-wrap: wrap; justify-content: center; margin: auto 0; gap: 0.7rem; font-size: clamp(5rem, 9vw, 7.5rem); }
  .four .sign svg { width: 3.4rem; height: 3.4rem; }
  .four .sign b { min-width: 42%; padding: 0.7rem 0.5rem; font-size: 1.125rem; text-align: center; }
  .four .sign b:nth-child(n + 3) { display: block; }
  .four li:nth-child(1) { transform: rotate(-7deg) translateY(24px); }
  .four li:nth-child(2) { transform: rotate(-2.3deg); }
  .four li:nth-child(3) { transform: rotate(2.3deg); }
  .four li:nth-child(4) { transform: rotate(7deg) translateY(24px); }
  .four li:hover { transform: translateY(-20px); }
}
@media (min-width: 900px) and (max-width: 1179px) { .four li { aspect-ratio: auto; min-height: 24rem; padding-inline: 1.1rem 1.4rem; } .four .number { font-size: 3.4rem; } .four h3 { font-size: 1.6rem; } }
/* yours, shared, not sold */
.split { margin-top: 2.75rem; border-top: 2px solid rgb(var(--c-fg)); }
.split > div { display: grid; grid-template-columns: 3.25rem minmax(0, 1fr); gap: 0.5rem 1rem; align-items: baseline; padding-block: 1.6rem; border-bottom: 2px solid rgb(var(--c-fg)); }
.split span { font: 700 2.6rem/1 var(--f-mono); }
.split h3 { font: 700 2.1rem/1 var(--f-head); }
.split ul { display: grid; grid-column: 2; gap: 0.6rem; font-size: 1.125rem; color: rgb(var(--c-soft)); }
@media (min-width: 860px) { .split > div { grid-template-columns: 5.5rem minmax(0, 0.55fr) minmax(0, 1fr); gap: 1.75rem; } .split ul { grid-column: auto; } .split span { font-size: 3.2rem; line-height: 0.8; } }
/* Four questions, a bad sign and our answer: three columns, stacked on a phone */
.ask { border-top: 2px solid rgb(var(--c-fg)); }
.ask-row { display: grid; gap: 6px 2.25rem; padding: 1.25rem 0; border-bottom: 1px solid rgb(var(--c-line)); }
.ask-head { display: none; }
.signed { display: grid; grid-template-columns: 1.4rem minmax(0, 1fr); }
.signed b { font: 700 1.2rem/1.35 var(--f-mono); }
@media (min-width: 860px) {
  .ask-row { grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr) minmax(0, 1.15fr); align-items: baseline; }
  .ask-head { display: grid; padding: 0.8rem 0; font-weight: 600; color: rgb(var(--c-muted)); }
}
</style>
