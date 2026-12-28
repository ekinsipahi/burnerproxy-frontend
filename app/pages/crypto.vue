<script setup lang="ts">
/** /crypto: which coins, how a top-up goes, what can go wrong on the way, and the card for everybody else. */
import { COINS, FACTS } from '~/data/site'

const localePath = useLocalePath()
const COUNT = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][COINS.length] ?? String(COINS.length)

useSeoMeta({
  title: 'Where to buy proxies with crypto and not lose a coin | BurnerProxy',
  description: `Buy proxies with crypto, from $${FACTS.minCrypto} every time and without ID: what to check for Bitcoin, Monero, USDT, Litecoin, Ethereum, USDC and Solana. Or take a card.`,
  ogTitle: 'Buy proxies with crypto. Check the network twice.',
  ogDescription: `${COINS.length} coins from $${FACTS.minCrypto}, how a top-up goes, and the one mistake that costs money.`,
  ogType: 'article',
})

const steps = [
  { n: '01', title: 'Say how much', body: `In the dashboard open Balance and type an amount, from $${FACTS.minCrypto}.` },
  { n: '02', title: 'Coin first, then its network', body: 'The checkout of the payment company opens. Some coins live on more than one network. USDT, for example, comes on Tron and on Ethereum. Pick the one your wallet will send on.' },
  { n: '03', title: 'Send what it says', body: 'The full amount, in one transfer, to the address on the page. Do it while that page is open: coin prices move, and an old invoice runs out.' },
  { n: '04', title: 'Wait for the network', body: `The network of the coin confirms the transfer, then the credit shows up by itself. With your first top-up comes ${FACTS.firstTopUpBonusPct}% extra.` },
]

/** One card per coin: the command that does not exist (as on the home page), then what to know before you send. */
const notes = [
  { icons: ['usdt'], cmd: 'buy proxies --usdt', h: 'USDT: settle the network before the amount', p: 'To buy proxies with USDT, your wallet and the checkout have to name the same network: Tron (TRC20) or Ethereum (ERC20). An address with a T at the front is Tron. 0x is Ethereum here, but other chains write it that way too, so go by the name and not by the look.' },
  { icons: ['litecoin'], cmd: 'buy proxies --ltc', h: 'Buy proxies with LTC when the top-up is small', p: 'One chain, no network to choose, and a fee that is usually a small part of even the smallest top-up. If you buy proxies with Litecoin from an exchange, let it send on Litecoin’s own network.' },
  { icons: ['monero'], cmd: 'buy proxies --xmr', h: 'Buy proxy with Monero and the chain keeps quiet', p: 'Its chain does not show amounts and addresses to everybody the way the Bitcoin chain does. Of the coins on this page it says the least about you. Your account still has an email.' },
  { icons: ['bitcoin'], cmd: 'buy proxy --bitcoin', h: 'Bitcoin: read the fee first', p: 'On a quiet day it is fine. On a busy one the network can ask for more than a small top-up is worth, and the first confirmation takes its time. The more you load at once, the less that matters.' },
  { icons: ['ethereum'], cmd: 'buy proxies --ethereum', h: 'Ethereum: the fee moves while you look', p: 'It changes by the hour, and your wallet shows it before you send. If it looks silly next to the amount, take another coin or another hour.' },
  { icons: ['solana', 'usdc'], cmd: 'buy proxies --solana', h: 'Solana is quick, USD Coin depends', p: 'Solana confirms fast and asks for very little. USDC lives on several chains, like USDT, so match the network the checkout names.' },
]
/** The same joke for the card page: made-up commands, answers that hold. */
const cardWishes: Array<[string, string]> = [
  ['buy proxy --stripe', `a card, from $${FACTS.minCard}, on Stripe’s own page.`],
  ['buy proxy --paypal', 'same page, if your country gets the button.'],
  ['buy proxy --show-id', 'nobody asks for one, at any amount.'],
]

const faqs = [
  { q: 'Is the minimum the same every time?', a: `Yes. $${FACTS.minCrypto} for the first top-up in crypto and $${FACTS.minCrypto} for the fiftieth.` },
  { q: 'Do you take the network fee?', a: 'No, the network does, and you pay it on top. If your wallet takes the fee out of the amount, less arrives than you typed, so look at what will arrive.' },
  { q: 'Less arrived than the invoice says. And now?', a: 'What arrived is credited. If it is far below the minimum, it waits: send the rest to the same address, or open a ticket.' },
  { q: 'I sent it on the wrong network.', a: 'Then it may never reach that address, and nobody can call it back. Check the network twice before you send, it is the one mistake that costs money.' },
  { q: 'What if I want my money back?', a: 'Credit you have not used is covered by the refund policy.', link: { to: '/refund-policy', label: 'When and how' } },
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
          <h1 class="h-display text-[clamp(2rem,4.6vw,3.6rem)]">Buy proxies with crypto. <span class="glow-amber text-brand">Check the network twice</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            No card, no bank, no name on a form. You send one of {{ COUNT }} coins, the wallet fills up, and every gigabyte comes off it
            until it is empty. ${{ FACTS.minCrypto }} is enough to open a line in any pool.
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
        <h2 class="h-section mb-8">What it takes to buy proxy with crypto</h2>
        <ol class="flex flex-col">
          <li v-for="s in steps" :key="s.n" class="grid gap-x-10 gap-y-2 border-t-2 border-line py-7 md:grid-cols-[5rem_minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,18rem)_minmax(0,1fr)]">
            <span class="font-term text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.07em] text-brand" aria-hidden="true">{{ s.n }}</span>
            <h3 class="font-term text-xl font-extrabold leading-snug tracking-[-0.05em]">{{ s.title }}</h3>
            <p class="text-lg text-soft">{{ s.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- One note per coin -->
    <section id="coins" class="scroll-mt-20 border-y-2 border-line bg-surface">
      <div class="container-x py-16 md:py-20">
        <div class="grid max-w-3xl gap-4">
          <h2 class="h-section">Same credit, different coins</h2>
          <p class="text-lg text-soft">${{ FACTS.minCrypto }} of one coin buys as many gigabytes as ${{ FACTS.minCrypto }} of another. What differs is the fee, the wait and what the chain tells other people.</p>
        </div>
        <div class="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div v-for="n in notes" :key="n.cmd" class="grid content-start gap-3 rounded-2xl border-2 border-line bg-bg p-6">
            <div class="flex items-center gap-2">
              <CoinIcon v-for="i in n.icons" :key="i" :slug="i" class="h-8 w-8" />
              <span class="ml-1 font-term text-[13px] tracking-[-0.04em] text-muted"><span class="text-brand" aria-hidden="true">$ </span>{{ n.cmd }}</span>
            </div>
            <h3 class="font-term text-[17px] font-bold leading-snug tracking-[-0.045em]">{{ n.h }}</h3>
            <p class="text-soft">{{ n.p }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="container-x py-16 md:py-20">
      <FaqMan :faqs="faqs" section="Before you send" />
    </section>

    <!-- The card route -->
    <section id="card" class="scroll-mt-20 border-t-2 border-line bg-surface">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-2">
        <div class="flex flex-col gap-4">
          <h2 class="h-section">No coins? Buy proxy with credit card, from ${{ FACTS.minCard }}</h2>
          <p class="text-lg text-soft">
            The card page belongs to Stripe, and your card number goes there and not to us. Your bank may want you to approve the payment.
          </p>
          <div>
            <h3 class="font-term text-[17px] font-bold leading-snug tracking-[-0.045em]">Where can I buy proxy with PayPal?</h3>
            <p class="mt-1.5 text-soft">
              On the card page, if Stripe offers it in your country. Look for the button before you type in a card number. Buy
              proxies with PayPal, a card or a coin: a gigabyte costs the same.
            </p>
            <p class="mt-1.5 text-soft">
              The best proxy for PayPal itself is none. PayPal knows where you usually sign in, so pay from your own connection.
            </p>
          </div>
        </div>
        <TermWindow title="if it were one command">
          <dl class="grid gap-3.5 py-1">
            <div v-for="w in cardWishes" :key="w[0]" class="grid gap-0.5">
              <dt class="font-semibold"><span class="term-amber" aria-hidden="true">$ </span>{{ w[0] }}</dt>
              <dd class="term-dim">{{ w[1] }}</dd>
            </div>
          </dl>
        </TermWindow>
      </div>
    </section>

    <ClosingPrompt id="start-crypto" note="that is the whole entry fee">
      ${{ FACTS.minCrypto }}, any of <em>{{ COUNT }} coins</em>
    </ClosingPrompt>
  </div>
</template>
