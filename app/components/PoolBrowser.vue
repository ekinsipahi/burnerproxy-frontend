<script setup lang="ts">
/**
 * The three pools as a file browser: pick one on the left, read its whole
 * price ladder and its facts on the right. Prices are live when the pricing
 * API answers (usePricing), the static ladders otherwise.
 */
import { POOLS, topUp, usd, type PoolSlug } from '~/data/site'

const localePath = useLocalePath()
const { ladder, entry, floor } = usePricing()
const picked = ref<PoolSlug>('residential')
const pool = computed(() => POOLS.find(p => p.slug === picked.value)!)
const tiers = computed(() => {
  const rows = ladder(picked.value)
  const top = rows[0]![1]
  return rows.map(([min, price], i) => ({
    label: topUp(min),
    price: usd(price),
    width: `${Math.max(18, Math.round((price / top) * 100))}%`,
    last: i === rows.length - 1,
  }))
})
</script>

<template>
  <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
    <div class="flex flex-col gap-3" role="tablist" aria-label="Pools">
      <button
        v-for="p in POOLS" :key="p.slug" type="button" role="tab" :aria-selected="picked === p.slug"
        class="grid min-h-[84px] w-full grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border-2 px-5 py-4 text-left font-term transition"
        :class="picked === p.slug ? 'border-brand bg-surface-2' : 'border-line bg-surface hover:border-brand/50'"
        @click="picked = p.slug"
      >
        <span class="text-lg font-extrabold text-brand" aria-hidden="true">{{ picked === p.slug ? '>' : '' }}</span>
        <span class="flex min-w-0 flex-col gap-1">
          <span class="text-lg font-extrabold tracking-[-0.05em] text-brand">{{ p.dir }}</span>
          <span class="text-xs text-muted">{{ p.what }}</span>
        </span>
        <span class="whitespace-nowrap text-sm font-semibold text-fg">from {{ usd(floor(p.slug)) }}/GB</span>
      </button>
      <p class="mt-1 text-[15px] text-muted">One wallet pays for all three. Credit never expires and nothing renews.</p>
    </div>

    <div class="flex flex-col gap-6 rounded-lg border-2 border-line bg-surface p-6 sm:p-7" role="tabpanel">
      <div class="flex flex-col gap-2">
        <h3 class="font-term text-2xl font-extrabold tracking-[-0.05em]">{{ pool.name }}</h3>
        <p class="text-soft">{{ pool.summary }}</p>
      </div>

      <div class="flex flex-col gap-2.5 font-term text-[13px]">
        <div class="label grid grid-cols-[6rem_minmax(0,1fr)_4rem] gap-3"><span>Top-up</span><span>Price per GB</span><span /></div>
        <div v-for="t in tiers" :key="t.label" class="grid grid-cols-[6rem_minmax(0,1fr)_4rem] items-center gap-3">
          <span class="text-soft">{{ t.label }}</span>
          <span class="h-3.5 rounded-sm" :class="t.last ? 'bg-brand' : 'bg-brand/35'" :style="{ width: t.width }" aria-hidden="true" />
          <span class="text-right font-semibold" :class="t.last ? 'text-brand' : 'text-fg'">{{ t.price }}</span>
        </div>
      </div>

      <dl class="kv border-t border-line pt-5">
        <dt>starts at</dt><dd>{{ usd(entry(pool.slug)) }}/GB</dd>
        <template v-for="row in pool.rows" :key="row[0]">
          <dt>{{ row[0] }}</dt><dd>{{ row[1] }}</dd>
        </template>
      </dl>

      <NuxtLink :to="localePath('/register')" class="btn-term self-start !text-[13px]">Get {{ pool.slug }}</NuxtLink>
    </div>
  </div>
</template>
