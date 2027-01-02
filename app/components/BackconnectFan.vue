<script setup lang="ts">
/** One address in, many IPs out: your script, the gateway and six sample exits, lit one after the other. */
import { sampleExit } from '~/data/exits'

const EXITS = [0, 1, 4, 3, 5, 8].map(i => ({ i, ...sampleExit(i) }))
const lit = ref(1)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => { lit.value = (lit.value + 1) % EXITS.length }, 1700)
})
onBeforeUnmount(() => clearInterval(timer))
const wire = (row: number) => `M0 180C55 180 45 ${30 + row * 60} 100 ${30 + row * 60}`
</script>

<template>
  <div class="fan" role="img" aria-label="Your script connects to one address, HOST:PORT. The gateway behind it sends each connection out through a different exit IP: Berlin, San Jose, São Paulo, Osaka, Lyon, Jakarta.">
    <div class="node" aria-hidden="true">your script<small>one login, one setting</small></div>
    <svg class="wire" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path class="on" d="M0 5H100" /></svg>
    <div class="node gate" aria-hidden="true">HOST:PORT<small>the gateway picks the exit</small></div>
    <svg class="wire tall" viewBox="0 0 100 360" preserveAspectRatio="none" aria-hidden="true">
      <path v-for="(e, row) in EXITS" :key="e.i" :class="{ on: row === lit }" :d="wire(row)" />
    </svg>
    <ol class="exits" aria-hidden="true">
      <li v-for="(e, row) in EXITS" :key="e.i" :class="{ on: row === lit }"><b>{{ e.country }}</b><span>{{ e.ip }}</span></li>
    </ol>
  </div>
</template>

<style scoped>
.fan { display: grid; grid-template-columns: minmax(0, 1fr); font-family: var(--f-mono); }
.node {
  position: relative; display: grid; align-content: center; gap: 5px; margin-bottom: 28px; padding: 20px;
  border: 2px solid rgb(var(--c-line)); border-radius: 16px; background: rgb(var(--c-surface)); font-size: 16px; font-weight: 700;
}
.node small { font: 400 15px/1.45 var(--f-body); letter-spacing: 0; color: rgb(var(--c-muted)); }
.node::after { content: ''; position: absolute; left: 50%; top: calc(100% + 2px); height: 28px; border-left: 3px solid rgb(var(--c-brand)); }
.gate { border-color: transparent; background: linear-gradient(170deg, #FFB235, #FF6D14 60%, #F2540F); color: #17120F; font-size: 20px; font-weight: 700; box-shadow: 0 -4px 44px -6px rgb(255 110 20 / 0.7); }
.gate small { color: #2A1304; }
.wire { display: none; }
/* On a narrow screen the wire ends on a rail and the exits hang below it. */
.exits { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding-top: 14px; border-top: 3px solid rgb(var(--c-brand)); }
.exits li {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; padding: 8px 11px; white-space: nowrap;
  border: 2px solid rgb(var(--c-line)); border-radius: 10px; font-size: 15px; font-weight: 500; color: rgb(var(--c-soft)); transition: border-color 0.3s ease, background-color 0.3s ease;
}
.exits b { color: rgb(var(--c-brand)); }
.exits .on { border-color: rgb(var(--c-brand)); background: rgb(var(--c-surface-2)); color: rgb(var(--c-fg)); }
@media (max-width: 374px) { .exits li { padding: 8px 9px; font-size: 15px; } }
@media (max-width: 359px) { .exits { grid-template-columns: minmax(0, 1fr); } }
@media (min-width: 900px) {
  .fan { grid-template-columns: 200px 70px 236px 150px minmax(0, 1fr); align-items: center; }
  .node { margin: 0; }
  .node::after { display: none; }
  .wire { display: block; width: 100%; height: 10px; }
  .tall { height: 360px; }
  .wire path { fill: none; stroke: rgb(var(--c-muted) / 0.45); stroke-width: 2.5; vector-effect: non-scaling-stroke; }
  .wire .on { stroke: rgb(var(--c-brand)); stroke-width: 4; }
  .exits { grid-template-columns: 1fr; grid-auto-rows: 60px; gap: 0; align-items: center; padding-top: 0; border-top: 0; }
  .exits li { padding: 8px 14px; font-size: 14px; }
}
</style>
