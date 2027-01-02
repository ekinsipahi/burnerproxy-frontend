<script setup lang="ts">
/** How long to hold an IP: twelve connections over two hours, and the number of exits they use. For a residential line. */
import { sampleExit } from '~/data/exits'

const HOLDS = [0, 20, 30, 60, 120]
const step = ref(2)
const hold = computed(() => HOLDS[step.value] ?? 0)
/** Which exit the n-th connection leaves from: they are ten minutes apart. */
const group = (n: number) => (hold.value ? Math.floor((n * 10) / hold.value) : n)
const exits = computed(() => group(11) + 1)
const cells = computed(() => Array.from({ length: 12 }, (_, n) => ({ n, net: sampleExit(group(n) * 3 + 1).net, odd: group(n) % 2 === 1 })))
const said = computed(() => `${hold.value ? `Hold ${hold.value} minutes` : 'New IP each time'}: ${exits.value} exit ${exits.value === 1 ? 'IP' : 'IPs'}`)
</script>

<template>
  <div class="hold">
    <label for="hold-range">Twelve connections over two hours, one every ten minutes</label>
    <output for="hold-range">{{ said }}</output>
    <input id="hold-range" v-model.number="step" type="range" min="0" :max="HOLDS.length - 1" step="1" :aria-valuetext="said">
    <div class="ticks" aria-hidden="true"><span v-for="h in HOLDS" :key="h">{{ h ? (h === 120 ? '120' : `${h} min`) : 'each' }}</span></div>
    <ol class="cells" aria-hidden="true">
      <li v-for="c in cells" :key="c.n" :class="{ odd: c.odd }">{{ c.net }}<small>{{ c.n * 10 }} min</small></li>
    </ol>
  </div>
</template>

<style scoped>
.hold {
  display: grid; gap: 14px; padding: clamp(20px, 3vw, 32px); border: 2px solid rgb(var(--c-line)); border-radius: 18px;
  background: rgb(var(--c-surface));
}
.hold label { color: rgb(var(--c-soft)); }
.hold output { font: 700 clamp(1.7rem, 3vw, 2.4rem)/1 var(--f-head); color: rgb(var(--c-brand)); }
input[type='range'] { appearance: none; width: 100%; height: 44px; margin: 0; background: none; cursor: pointer; }
input[type='range']::-webkit-slider-runnable-track { height: 10px; border-radius: 5px; background: rgb(var(--c-line)); }
input[type='range']::-moz-range-track { height: 10px; border-radius: 5px; background: rgb(var(--c-line)); }
input[type='range']::-webkit-slider-thumb { appearance: none; width: 32px; height: 32px; margin-top: -11px; border: 0; border-radius: 9px; background: rgb(var(--c-brand)); }
input[type='range']::-moz-range-thumb { width: 32px; height: 32px; border: 0; border-radius: 9px; background: rgb(var(--c-brand)); }
/* five marks under the middle of the thumb at each step */
.ticks {
  display: grid; grid-template-columns: repeat(5, 0); justify-content: space-between; justify-items: center; margin-top: -12px; padding-inline: 16px;
  white-space: nowrap; font: 600 15px/1.2 var(--f-mono); color: rgb(var(--c-muted));
}
.cells { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.cells li {
  padding: 9px 4px 10px; border-radius: 8px; background: linear-gradient(170deg, #FFB235, #FF7A1F); color: #17120F; text-align: center;
  font: 700 15px/1.35 var(--f-mono);
}
.cells small { display: block; font: 500 15px/1.3 var(--f-body); letter-spacing: 0; color: #2A1304; }
.cells .odd { background: rgb(var(--c-surface-2)); color: rgb(var(--c-brand)); }
.cells .odd small { color: rgb(var(--c-muted)); }
@media (min-width: 560px) { .cells { grid-template-columns: repeat(6, minmax(0, 1fr)); } }
@media (max-width: 374px) { .cells { grid-template-columns: repeat(3, minmax(0, 1fr)); } .ticks span:nth-child(even) { visibility: hidden; } }
</style>
