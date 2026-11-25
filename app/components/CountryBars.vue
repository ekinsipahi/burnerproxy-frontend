<script setup lang="ts">
/** Residential IPs by country, the eight largest, as a bar chart built from blocks. */
import { TOP_COUNTRIES } from '~/data/site'

const top = Math.max(...TOP_COUNTRIES.map(c => c.millions))
const rows = TOP_COUNTRIES.map(c => ({ ...c, width: `${Math.round((c.millions / top) * 100)}%`, value: `${c.millions.toFixed(1)}M` }))
</script>

<template>
  <figure class="m-0 flex flex-col gap-4 font-term text-sm">
    <figcaption class="label">Residential IPs by country, top 8</figcaption>
    <ul class="grid grid-cols-[2.25rem_minmax(0,1fr)_3.25rem] items-center gap-x-3 gap-y-3">
      <template v-for="r in rows" :key="r.code">
        <li class="contents">
          <span class="font-semibold text-brand" :title="r.name">{{ r.code }}</span>
          <span class="bars h-4" :style="{ width: r.width }" aria-hidden="true" />
          <span class="text-right font-semibold">{{ r.value }}</span>
        </li>
      </template>
    </ul>
    <span class="text-xs text-muted">+ 170 more countries in the dashboard</span>
  </figure>
</template>

<style scoped>
.bars {
  background-image: repeating-linear-gradient(90deg, rgb(var(--c-brand)) 0px, rgb(var(--c-brand)) 7px, transparent 7px, transparent 10px);
}
</style>
