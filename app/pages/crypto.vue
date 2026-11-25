<script setup lang="ts">
import { COINS, FACTS } from '~/data/site'

const localePath = useLocalePath()

useSeoMeta({
  title: 'Pay for Proxies with Crypto — BTC, XMR, USDT from $5 | BurnerProxy',
  description: 'Top up a BurnerProxy wallet with Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC or Solana. From $5 every time, no ID, and 10% extra on the first top-up.',
  ogTitle: 'BurnerProxy works in crypto',
  ogDescription: 'Bitcoin, Monero, USDT and more. Top up from $5, with no ID.',
  ogType: 'article',
})

const steps = [
  { n: '01', title: 'Choose an amount', body: `In the dashboard open Balance and enter what you want to add, from $${FACTS.minCrypto}.` },
  { n: '02', title: 'Pick a coin and a network', body: 'A hosted checkout opens. Choose the coin and, for coins that live on several networks, the network you will send on.' },
  { n: '03', title: 'Send the amount shown', body: 'Send the full amount to the address on the checkout page, in one transfer, on the network you picked.' },
  { n: '04', title: 'Credit lands after confirmation', body: `When the network has confirmed the transfer, the credit is in your wallet. On a first top-up it comes with ${FACTS.firstTopUpBonusPct}% extra.` },
]

const faqs = [
  { q: 'Is the minimum always the same?', a: `Yes. Every crypto top-up starts at $${FACTS.minCrypto}, the first one and all the later ones.` },
  { q: 'Who pays the network fee?', a: 'The fee for sending is set by the network and your wallet, and it is paid on your side. Make sure the amount that arrives is the amount on the invoice.' },
  { q: 'What if less arrives than the invoice?', a: `We credit what arrived. A transfer that lands well under the $${FACTS.minCrypto} minimum is not credited on its own: open a ticket and we will sort it out with you.` },
  { q: 'What if I send on the wrong network?', a: 'A transfer sent on a network other than the one you picked may not reach the checkout address. Check the network before you send.' },
]
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1fr_1fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/topup</span>
          <h1 class="h-display text-[clamp(2.5rem,5.4vw,4.5rem)]">We work <span class="glow-amber text-brand">in crypto.</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            Top up your wallet with any of these coins, from ${{ FACTS.minCrypto }}. No bank statement, no card details, no name. Use
            Monero if you want the payment itself to stay private.
          </p>
        </div>
        <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          <li v-for="c in COINS" :key="c.slug" class="flex items-center gap-3 rounded-lg border-2 border-line bg-surface px-4 py-4">
            <CoinIcon :slug="c.slug" class="h-9 w-9 shrink-0" />
            <span class="flex min-w-0 flex-col">
              <span class="font-term text-base font-extrabold tracking-[-0.04em]">{{ c.ticker }}</span>
              <span class="truncate text-xs text-muted">{{ c.note || c.name }}</span>
            </span>
          </li>
        </ul>
      </div>
    </section>

    <section class="bg-term-amber text-term-bg">
      <dl class="container-x grid grid-cols-2 gap-x-8 gap-y-8 py-10 lg:grid-cols-4">
        <div class="flex flex-col-reverse gap-2"><dt class="font-term text-xs font-semibold uppercase tracking-[0.08em]">minimum, every time</dt><dd class="font-term text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em]">${{ FACTS.minCrypto }}</dd></div>
        <div class="flex flex-col-reverse gap-2"><dt class="font-term text-xs font-semibold uppercase tracking-[0.08em]">coins accepted</dt><dd class="font-term text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em]">{{ COINS.length }}</dd></div>
        <div class="flex flex-col-reverse gap-2"><dt class="font-term text-xs font-semibold uppercase tracking-[0.08em]">on your first top-up</dt><dd class="font-term text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em]">+{{ FACTS.firstTopUpBonusPct }}%</dd></div>
        <div class="flex flex-col-reverse gap-2"><dt class="font-term text-xs font-semibold uppercase tracking-[0.08em]">ID documents asked</dt><dd class="font-term text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-none tracking-[-0.07em]">0</dd></div>
      </dl>
    </section>

    <!-- A top-up, step by step -->
    <section class="container-x pb-6 pt-16">
      <div class="mb-8 flex flex-col gap-3">
        <span class="eyebrow">~/topup/steps</span>
        <h2 class="h-section">How a top-up goes</h2>
      </div>
      <ol class="flex flex-col">
        <li v-for="s in steps" :key="s.n" class="grid gap-x-10 gap-y-2 border-t-2 border-line py-7 md:grid-cols-[7rem_minmax(0,22rem)_minmax(0,1fr)]">
          <span class="font-term text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.07em] text-brand">{{ s.n }}</span>
          <h3 class="font-term text-xl font-extrabold leading-snug tracking-[-0.05em]">{{ s.title }}</h3>
          <p class="text-lg text-soft">{{ s.body }}</p>
        </li>
      </ol>
    </section>

    <section class="border-y-2 border-line bg-surface">
      <div class="container-x py-20">
        <FaqMan :faqs="faqs" section="BEFORE YOU SEND" />
      </div>
    </section>

    <!-- The card route -->
    <section class="container-x grid items-start gap-x-14 gap-y-10 py-20 lg:grid-cols-2">
      <div class="flex flex-col gap-4">
        <span class="eyebrow">~/topup --card</span>
        <h2 class="h-section">No crypto? A card works.</h2>
        <p class="text-lg text-soft">
          Card top-ups start at ${{ FACTS.minCard }} and go through a card processor’s own checkout page with 3-D Secure. Your bank
          will see a card payment; we never see the card number.
        </p>
      </div>
      <TermWindow title="topup --help">
        <dl class="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 gap-y-2">
          <dt class="term-amber">crypto</dt><dd>from ${{ FACTS.minCrypto }}, every time</dd>
          <dt class="term-amber">card</dt><dd>from ${{ FACTS.minCard }}</dd>
          <dt class="term-amber">first top-up</dt><dd>+{{ FACTS.firstTopUpBonusPct }}% credit</dd>
          <dt class="term-amber">id check</dt><dd>none</dd>
          <dt class="term-amber">credit</dt><dd>never expires</dd>
          <dt class="term-amber">refunds</dt><dd><NuxtLink :to="localePath('/refund-policy')" class="text-term-amber underline underline-offset-2">see the refund policy</NuxtLink></dd>
        </dl>
      </TermWindow>
    </section>

    <ClosingPrompt id="start-crypto" note="that is the whole entry fee">
      ${{ FACTS.minCrypto }} in any of <em>{{ COINS.length }} coins.</em>
    </ClosingPrompt>
  </div>
</template>
