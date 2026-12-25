<script setup lang="ts">
/**
 * Beside the heading of the curl guide: the same command run again and again.
 * Each curl command opens a connection of its own, so each one leaves from
 * another exit IP. Sample output (data/exits.ts), labelled as such.
 */
import { sampleExit } from '~/data/exits'

const SHOWN = 6
const runs = ref(3)
const rows = computed(() => {
  const first = Math.max(0, runs.value - SHOWN)
  return Array.from({ length: runs.value - first }, (_, n) => ({ n: first + n, ...sampleExit(first + n) }))
})
</script>

<template>
  <div class="term flex flex-col">
    <div class="term-bar">
      <span class="term-dots" aria-hidden="true"><span /><span /><span /></span>
      <span>exit-ip-check · sample output</span>
    </div>
    <div class="term-body flex flex-1 flex-col !text-[0.92rem] !leading-8 sm:!p-6">
      <div><span class="term-amber">$</span> curl -x HOST:PORT -U USER:PASS https://ifconfig.me/ip</div>
      <div class="mt-3 flex min-h-[12rem] flex-1 flex-col" aria-live="polite">
        <div v-for="r in rows" :key="r.n" class="flex flex-wrap gap-x-4">
          <span class="term-amber font-semibold">{{ r.ip }}</span>
          <span class="term-dim">{{ r.city }}, {{ r.country }} · residential</span>
        </div>
      </div>
      <div class="mt-2" aria-hidden="true"><span class="term-amber">$</span> <span class="cursor-blink">_</span></div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t border-term-line px-5 py-4 sm:px-6">
      <button
        type="button"
        class="min-h-[46px] rounded-lg border-2 border-term-amber px-4 py-2 font-term text-sm font-semibold text-term-amber transition hover:bg-term-amber hover:text-term-bg"
        @click="runs += 1"
      >Run it again</button>
      <span class="font-term text-xs text-term-muted">{{ runs }} commands · {{ runs }} connections · {{ runs }} exit IPs</span>
    </div>
  </div>
</template>
