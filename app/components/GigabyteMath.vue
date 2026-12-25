<script setup lang="ts">
/**
 * Pages times size: how many gigabytes a job needs, and what they cost at each
 * pool's lowest rate. A gigabyte is counted the way the bill counts it, as a
 * thousand million bytes.
 */
import { POOLS, usd } from '~/data/site'

const { floor } = usePricing()
const pages = ref(10000)
const size = ref(100)
const clean = (n: unknown, max: number) => Math.min(max, Math.max(0, Number(n) || 0))
const gigabytes = computed(() => (clean(pages.value, 1e9) * clean(size.value, 1e6)) / 1e6)
const shown = computed(() => {
  const g = gigabytes.value
  return g >= 100 ? Math.round(g).toLocaleString('en-US') : g >= 0.1 ? g.toFixed(1) : g > 0 ? 'under 0.1' : '0'
})
const cost = (rate: number) => {
  const c = gigabytes.value * rate
  return c >= 1000 ? `$${Math.round(c).toLocaleString('en-US')}` : usd(c)
}
</script>

<template>
  <div class="grid gap-5 rounded-2xl border-2 border-line bg-surface p-5 sm:p-7">
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="grid gap-1.5 text-[15px] text-soft" for="math-pages">Pages you want to load
        <input id="math-pages" v-model.number="pages" type="number" inputmode="numeric" min="0" step="1000" class="math-input">
      </label>
      <label class="grid gap-1.5 text-[15px] text-soft" for="math-size">Size of one page, in KB
        <input id="math-size" v-model.number="size" type="number" inputmode="numeric" min="0" step="50" class="math-input">
      </label>
    </div>
    <output for="math-pages math-size" class="grid gap-4 border-t-2 border-line pt-5">
      <span class="font-term text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold leading-none tracking-[-0.07em] text-brand">{{ shown }} GB</span>
      <span class="grid gap-2">
        <span v-for="p in POOLS" :key="p.slug" class="leader font-term text-sm">
          <span>{{ p.name }}</span><i aria-hidden="true" /><span class="font-semibold">from {{ cost(floor(p.slug)) }}</span>
        </span>
      </span>
    </output>
  </div>
</template>

<style scoped>
.math-input {
  width: 100%; min-height: 50px; padding: 0 14px; border: 2px solid rgb(var(--c-line)); border-radius: 10px; background: rgb(var(--c-bg)); color: rgb(var(--c-fg));
  font: 700 18px/1 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.04em;
}
.math-input:focus { border-color: rgb(var(--c-brand)); outline: none; }
</style>
