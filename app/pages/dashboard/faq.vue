<script setup lang="ts">
import { FACTS, LADDERS, usd } from '~/data/site'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })
const { t } = useI18n()
useSeoMeta({ title: () => `${t('panel.faq')} — ${t('brand')}` })
const [entry, ...steps] = LADDERS.residential
/** "$1.68 from $25, $1.48 from $150, ...": the steps after the entry rate. */
const lower = steps.map(([topUp, price]) => `${usd(price)} from $${topUp.toLocaleString('en-US')}`).join(', ')
const items = [
  { q: 'What does an idle line cost?', a: 'Nothing. You are charged for the gigabytes that pass, out of your wallet, at your rate. No plan sits behind it, and what is left in the wallet has no last day.' },
  { q: 'What makes my rate drop?', a: `A bigger top-up, made in one go. A residential GB starts at ${usd(entry![1])}. Then it is ${lower}. Your largest payment decides; after one of $1,000 or more, the sum of all of them does. The bonus is a gift, not a payment, so it moves nothing. A low balance never pushes the rate back up.` },
  { q: 'New IP every time, or hold one?', a: `New every time for scripts that fetch page after page: each new connection leaves from another IP. Hold one for a login. A residential line keeps a home for ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, if that home stays up. A mobile line manages about a minute, a datacenter line about ten, and no setting changes those two.` },
  { q: 'What do I paste where?', a: 'Open a line and copy its string into the proxy field of your tool. If the tool wants a file, the list builder writes one.' },
  { q: 'What is the smallest top-up?', a: `$${FACTS.minCrypto} with a coin, $${FACTS.minCard} with a card. The second one is no different from the first.` },
]
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.faq') }}</h1>
    <div class="mt-6 max-w-2xl space-y-3">
      <details v-for="(it, i) in items" :key="i" class="card">
        <summary class="cursor-pointer font-semibold text-fg">{{ it.q }}</summary>
        <p class="mt-2 text-sm text-muted">{{ it.a }}</p>
      </details>
    </div>

    <!-- Escalation: FAQ didn't cut it → ticket -->
    <div class="card mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-4">
      <div>
        <div class="font-semibold text-fg">{{ t('support.title') }}</div>
        <p class="mt-1 text-sm text-muted">{{ t('support.subtitle') }}</p>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="useLocalePath()('/dashboard/support')" class="btn-primary">💬 {{ t('support.newTicket') }}</NuxtLink>
      </div>
    </div>
  </div>
</template>
