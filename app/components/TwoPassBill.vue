<script setup lang="ts">
/**
 * Servers first, home lines for the pages that refused them: what a gigabyte costs on
 * average, by the share of pages that refuse. At the lowest rate of both pools. Stands
 * on the amber band.
 */
import { usd } from '~/data/site'

const { floor } = usePricing()
const servers = floor('datacenter'), homes = floor('residential')
const ROWS = ([['No page', 0], ['1 page in 10', 0.1], ['1 page in 4', 0.25], ['Every second page', 0.5], ['Every page', 1]] as Array<[string, number]>)
  .map(([label, share]) => {
    const rate = servers * (1 - share) + homes * share
    return { label, rate: usd(rate), server: `${((servers * (1 - share)) / homes) * 100}%`, home: `${share * 100}%` }
  })
</script>

<template>
  <table class="bill">
    <thead><tr><th scope="col">refuses servers</th><th scope="col" class="mid">server IPs, then home lines</th><th scope="col">per GB</th></tr></thead>
    <tbody>
      <tr v-for="r in ROWS" :key="r.label">
        <th scope="row">{{ r.label }}</th>
        <td class="mid" aria-hidden="true"><span class="bar"><i :style="{ width: r.server }" /><b :style="{ width: r.home }" /></span></td>
        <td class="sum">{{ r.rate }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.bill { width: 100%; border-collapse: collapse; font-family: "Martian Mono", ui-monospace, monospace; letter-spacing: -0.04em; color: #0E0C09; }
.bill th, .bill td { padding: 11px 0; border-top: 2px solid rgb(14 12 9 / 0.22); text-align: left; font-size: 15px; font-weight: 600; }
.bill thead th { padding: 0 0 10px; border-top: 0; font-size: 12.5px; font-weight: 500; }
.bill th:last-child, .bill .sum { text-align: right; }
.bill .sum { font-size: clamp(18px, 2.2vw, 23px); font-weight: 800; letter-spacing: -0.06em; }
.mid { display: none; }
.bar { display: flex; width: 100%; height: 22px; }
.bar i { display: block; background: #0E0C09; }
.bar b { display: block; background: repeating-linear-gradient(90deg, #0E0C09 0 5px, transparent 5px 9px); }
@media (min-width: 720px) { .bill .mid { display: table-cell; width: 54%; padding-inline: 24px; } }
</style>
