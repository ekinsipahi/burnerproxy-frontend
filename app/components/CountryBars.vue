<script setup lang="ts">
/** Residential IPs by country, the eight largest, as a bar chart built from blocks. */
import { FACTS, TOP_COUNTRIES } from '~/data/site'

const top = Math.max(...TOP_COUNTRIES.map(c => c.millions))
const rows = TOP_COUNTRIES.map(c => ({ ...c, width: `${Math.round((c.millions / top) * 100)}%`, value: `${c.millions.toFixed(1)}M` }))
</script>

<template>
  <figure class="m-0 flex flex-col gap-4 font-term text-sm">
    <figcaption class="label">Residential IPs by country, the eight largest</figcaption>
    <ul class="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)_3.25rem] items-center gap-x-3 gap-y-3 sm:grid-cols-[9.5rem_minmax(0,1fr)_3.25rem]">
      <li v-for="r in rows" :key="r.code" class="contents">
        <span class="font-semibold tracking-[-0.04em]">{{ r.name }}</span>
        <span class="h-4"><span class="bars block h-4" :style="{ width: r.width }" aria-hidden="true" /></span>
        <span class="text-right font-semibold text-brand">{{ r.value }}</span>
      </li>
    </ul>
    <span class="text-[13px] text-muted">{{ FACTS.countries }} countries in the pool</span>
  </figure>
</template>

<style scoped>
.bars {
  background-image: repeating-linear-gradient(90deg, rgb(var(--c-brand)) 0px, rgb(var(--c-brand)) 7px, transparent 7px, transparent 10px);
}
</style>
