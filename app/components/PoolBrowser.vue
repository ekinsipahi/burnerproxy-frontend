<script setup lang="ts">
/**
 * The three pools as three cards in one hand: pick one, read what it is for
 * beside it. Public pages show the "from" price only; the full rate
 * table by top-up size lives in the dashboard.
 */
import { productOf } from '~/data/products'
import { POOLS, usd, type PoolSlug } from '~/data/site'

const localePath = useLocalePath()
const { floor } = usePricing()
const picked = ref<PoolSlug>('residential')
const pool = computed(() => POOLS.find(p => p.slug === picked.value)!)
const page = computed(() => productOf(picked.value))
</script>

<template>
  <div class="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
    <div class="pools" role="tablist" aria-label="Pools">
      <button
        v-for="(p, i) in POOLS" :key="p.slug" type="button" role="tab" :aria-selected="picked === p.slug" aria-controls="pool-panel"
        class="pcard" :class="['pcard-fire', 'pcard-soot', ''][i]" @click="picked = p.slug"
      >
        <SuitIcon :kind="p.slug" />
        <span class="name">{{ p.name }}</span>
        <span class="from">from <b>{{ usd(floor(p.slug)) }} a GB</b></span>
      </button>
      <p>One wallet pays for all three.</p>
    </div>

    <div id="pool-panel" class="box flex flex-col gap-6 sm:!p-8" role="tabpanel" :aria-label="pool.name">
      <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 class="font-head text-4xl font-bold leading-none">{{ pool.name }}</h3>
        <span class="font-mono text-lg font-semibold text-brand">from {{ usd(floor(pool.slug)) }}/GB</span>
      </div>
      <p class="text-lg text-soft">{{ pool.summary }}</p>
      <dl class="kv border-t border-line pt-5">
        <template v-for="row in pool.rows" :key="row[0]">
          <dt>{{ row[0] }}</dt><dd>{{ row[1] }}</dd>
        </template>
        <dt>billing</dt><dd>per GB from one wallet</dd>
        <dt>your rate</dt><dd>lower after a larger top-up</dd>
      </dl>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
        <NuxtLink :to="localePath('/register')" class="btn-term">Open a {{ pool.slug }} line</NuxtLink>
        <NuxtLink :to="localePath(`/${page.slug}`)" class="font-semibold text-brand underline underline-offset-4">Read on: {{ page.name }}</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* three cards held in one hand; the picked one stands out and burns */
.pools { display: flex; flex-wrap: wrap; justify-content: center; padding-top: 1.5rem; }
.pools p { flex-basis: 100%; margin-top: 2.25rem; text-align: center; color: rgb(var(--c-muted)); }
.pools .pcard {
  display: flex; flex-direction: column; align-items: flex-start; justify-content: space-between; width: min(32%, 205px); aspect-ratio: 5 / 7; margin-inline: -4px; padding: clamp(0.7rem, 2.6vw, 1.25rem); border-radius: clamp(12px, 3vw, 20px);
  text-align: left; cursor: pointer;
}
.pools .pcard:nth-child(1) { transform: rotate(-6deg) translateY(10px); }
.pools .pcard:nth-child(3) { transform: rotate(6deg) translateY(10px); }
.pools .pcard svg { width: clamp(28px, 7vw, 46px); height: auto; aspect-ratio: 1; }
.pools .pcard[aria-selected='true'] { z-index: 2; transform: translateY(-16px); box-shadow: 0 -6px 60px 0 rgb(255 110 20 / 0.7), 0 30px 50px -20px #000; }
.pools .name { margin-top: auto; font: 700 clamp(1.25rem, 4.6vw, 2.1rem)/0.95 var(--f-head); }
.pools .from { margin-top: 0.4rem; font: 600 clamp(0.8125rem, 2.6vw, 1rem)/1.3 var(--f-mono); letter-spacing: -0.02em; }
.pools .from b { white-space: nowrap; }
.pools .pcard-soot { box-shadow: inset 0 0 0 2px #4A3D33, 0 20px 36px -18px #000; }
/* too narrow for three beside each other: one below the other, name and price in one line */
@media (max-width: 389px) {
  .pools { flex-flow: column nowrap; gap: 10px; padding-top: 0; }
  .pools .pcard:nth-child(n), .pools .pcard[aria-selected='true'] { flex-direction: row; align-items: center; gap: 12px; width: 100%; aspect-ratio: auto; margin: 0; padding: 12px; transform: none; }
  .pools .name { margin: 0; font-size: 1.4rem; }
  .pools .from { width: min-content; margin: 0 0 0 auto; text-align: right; }
  .pools p { flex-basis: auto; margin-top: 0.75rem; }
}
</style>
