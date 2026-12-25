<script setup lang="ts">
/** /crypto: which coins, how a top-up goes, what can go wrong on the way, and the card for everybody else. */
import { COINS, FACTS } from '~/data/site'

const localePath = useLocalePath()
const COUNT = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][COINS.length] ?? String(COINS.length)

useSeoMeta({
  title: `Pay for a proxy in crypto: ${COUNT} coins, from $${FACTS.minCrypto} | BurnerProxy`,
  description: `Seven coins load the wallet: Monero, Bitcoin, Litecoin, Ethereum, Solana, USDT and USDC. From $${FACTS.minCrypto} every time, no ID, and ${FACTS.firstTopUpBonusPct}% extra credit on the first top-up.`,
  ogTitle: `Pay in crypto, from $${FACTS.minCrypto}`,
  ogDescription: 'Which coins, how a top-up goes, and what to check before you send.',
  ogType: 'article',
})

const steps = [
  { n: '01', title: 'Say how much', body: `In the dashboard open Balance and type an amount, from $${FACTS.minCrypto}.` },
  { n: '02', title: 'Pick coin and network', body: 'The checkout of the payment company opens. Some coins live on more than one network. USDT, for example, comes on Tron and on Ethereum. Pick the one your wallet will send on.' },
  { n: '03', title: 'Send what it says', body: 'The full amount, in one transfer, to the address on the page. Do it while that page is open: coin prices move, and an old invoice runs out.' },
  { n: '04', title: 'Wait for the network', body: `The network of the coin confirms the transfer, then the credit shows up by itself. With your first top-up comes ${FACTS.firstTopUpBonusPct}% extra.` },
]

const faqs = [
  { q: 'Is the minimum the same every time?', a: `Yes. $${FACTS.minCrypto} for the first top-up in crypto and $${FACTS.minCrypto} for the fiftieth.` },
  { q: 'Who pays the network fee?', a: 'You do, to the network and not to us. If your wallet takes the fee out of the amount, less arrives than you typed, so look at what will arrive.' },
  { q: 'Less arrived than the invoice says. And now?', a: 'What arrived is credited. If it is far below the minimum, it waits: send the rest to the same address, or open a ticket.' },
  { q: 'I sent it on the wrong network.', a: 'Then it may never reach that address, and nobody can call it back. Check the network twice before you send, it is the one mistake that costs money.' },
  { q: 'Which coin says the least about me?', a: 'Monero. Its chain does not show amounts and addresses to everybody the way the Bitcoin chain does. Your account still has an email, whichever coin you use.' },
]
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1fr_1fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/topup</span>
          <h1 class="h-display text-[clamp(2rem,4.6vw,3.6rem)]">Pay in crypto, from ${{ FACTS.minCrypto }}, <span class="glow-amber inline-block text-brand">in {{ COUNT }} coins</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            No card, no bank, no name on a form. You send coins, the wallet fills up, and every gigabyte comes off it until it is
            empty. ${{ FACTS.minCrypto }} is enough to open a line in any pool.
          </p>
        </div>
        <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          <li v-for="c in COINS" :key="c.slug" class="flex items-center gap-3 rounded-lg border-2 border-line bg-surface px-4 py-4">
            <CoinIcon :slug="c.slug" class="h-9 w-9 shrink-0" />
            <span class="flex min-w-0 flex-col">
              <span class="font-term text-base font-extrabold tracking-[-0.04em]">{{ c.ticker }}</span>
              <span class="text-[13px] leading-snug text-muted">{{ c.note || c.name }}</span>
            </span>
          </li>
        </ul>
      </div>
    </section>

    <!-- A top-up, step by step -->
    <section class="border-t-2 border-line">
      <div class="container-x py-14 md:py-16">
        <h2 class="h-section mb-8">How a top-up goes</h2>
        <ol class="flex flex-col">
          <li v-for="s in steps" :key="s.n" class="grid gap-x-10 gap-y-2 border-t-2 border-line py-7 md:grid-cols-[5rem_minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,18rem)_minmax(0,1fr)]">
            <span class="font-term text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.07em] text-brand" aria-hidden="true">{{ s.n }}</span>
            <h3 class="font-term text-xl font-extrabold leading-snug tracking-[-0.05em]">{{ s.title }}</h3>
            <p class="text-lg text-soft">{{ s.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="border-y-2 border-line bg-surface">
      <div class="container-x py-16 md:py-20">
        <FaqMan :faqs="faqs" section="Before you send" />
      </div>
    </section>

    <!-- The card route -->
    <section class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-2">
      <div class="flex flex-col gap-4">
        <h2 class="h-section">No coins? A card works too</h2>
        <p class="text-lg text-soft">
          From ${{ FACTS.minCard }}, on the card company’s own page. It may ask you to confirm the payment with your bank. In some
          countries the same page offers PayPal. Your card number goes to that company and not to us.
        </p>
      </div>
      <TermWindow title="topup --help">
        <dl class="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 gap-y-2">
          <dt class="term-amber">crypto</dt><dd>from ${{ FACTS.minCrypto }}</dd>
          <dt class="term-amber">card</dt><dd>from ${{ FACTS.minCard }}</dd>
          <dt class="term-amber">first top-up</dt><dd>+{{ FACTS.firstTopUpBonusPct }}% credit</dd>
          <dt class="term-amber">id</dt><dd>none, at any amount</dd>
          <dt class="term-amber">credit</dt><dd>stays until you use it</dd>
          <dt class="term-amber">refunds</dt><dd><NuxtLink :to="localePath('/refund-policy')" class="text-term-amber underline underline-offset-2">what the policy says</NuxtLink></dd>
        </dl>
      </TermWindow>
    </section>

    <ClosingPrompt id="start-crypto" note="that is the whole entry fee">
      ${{ FACTS.minCrypto }}, any of <em>{{ COUNT }} coins</em>
    </ClosingPrompt>
  </div>
</template>
