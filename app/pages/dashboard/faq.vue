<script setup lang="ts">
import { FACTS } from '~/data/site'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })
const { t } = useI18n()
useSeoMeta({ title: () => `${t('panel.faq')} — ${t('brand')}` })
const items = [
  { q: 'How am I billed?', a: 'You load credit and pay per GB as you use it — no subscriptions, credit never expires. Your per-GB rate is set by the deposit ladder below.' },
  { q: 'Does depositing more make it cheaper? (deposit ladder)', a: 'Yes. Your per-GB price is set by your single largest top-up: the more you load in one go, the lower the rate becomes — and it stays locked in for good, even when your balance runs low. On residential: under $50 → $1.79/GB, $50+ → $1.59, $250+ → $1.39, $1,000+ → $1.19, $2,000+ → $0.99 (our floor today). The cheaper $3,000+ → $0.59 and $5,000+ → $0.39 tiers are coming soon with our own residential network. After one top-up of $1,000 or more, everything you have ever paid in counts together, so later small top-ups bring your rate down as well. Only the money you pay in counts, not the bonus.' },
  { q: 'Rotating vs sticky?', a: `Rotating opens every new connection from another IP. Sticky holds one for a while: on residential ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, as long as that home stays online, on mobile about a minute. A datacenter line keeps an IP for about ten minutes, and you cannot change that.` },
  { q: 'How do I connect?', a: 'Open a proxy line and copy the connection string, or generate a proxy list in your format.' },
  { q: 'Minimum deposit?', a: `$${FACTS.minCrypto} in crypto or $${FACTS.minCard} by card. The deposit page shows the minimum before you pay.` },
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
