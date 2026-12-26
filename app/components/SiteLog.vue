<script setup lang="ts">
/**
 * What a site writes down about six visits, ten minutes apart: through a line that
 * rotates, through one that holds for 30 minutes, and without a proxy. Sample exits
 * (data/exits.ts), labelled as such.
 */
import { sampleExit } from '~/data/exits'

const MODES = [
  { tab: 'rotate', title: 'residential proxy, rotating', said: '6 visits, 6 homes, none of them yours' },
  { tab: 'hold 30 min', title: 'residential proxy, holding', said: '6 visits, 2 homes, none of them yours' },
  { tab: 'no proxy', title: 'no proxy at all', said: '6 visits, 1 address, and it is yours' },
]
const mode = ref(0)
const rows = computed(() => Array.from({ length: 6 }, (_, n) => {
  const time = `21:${n}0`
  if (mode.value === 2) return { time, ip: 'your own IP', where: 'your city, your provider' }
  const exit = sampleExit(mode.value === 1 ? (n < 3 ? 2 : 7) : n)
  return { time, ip: exit.ip, where: `${exit.city}, ${exit.country}` }
}))
</script>

<template>
  <TermWindow :title="`access.log · ${MODES[mode]!.title}`">
    <div class="mb-4 flex flex-wrap gap-2" role="group" aria-label="How the visits are made">
      <button
        v-for="(m, i) in MODES" :key="m.tab" type="button" :aria-pressed="mode === i"
        class="min-h-[44px] rounded-lg border-2 px-3.5 text-[13px] font-semibold tracking-[-0.03em] transition"
        :class="mode === i ? 'border-term-amber bg-term-amber text-term-bg' : 'border-[#5C4E33] text-term-soft hover:border-term-amber'"
        @click="mode = i"
      >{{ m.tab }}</button>
    </div>
    <ol class="grid gap-y-1" aria-live="polite">
      <li v-for="r in rows" :key="r.time" class="grid grid-cols-[3.4rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[3.4rem_minmax(0,1fr)_minmax(0,1fr)]">
        <span class="term-dim">{{ r.time }}</span>
        <span class="font-semibold" :class="mode === 2 ? 'text-[#E9957F]' : 'term-amber'">{{ r.ip }}</span>
        <span class="col-start-2 sm:col-start-3" :class="mode === 2 ? 'text-[#E9957F]' : 'text-term-soft'">{{ r.where }}</span>
      </li>
    </ol>
    <template #footer>
      <span class="font-term text-[13px] text-term-soft">{{ MODES[mode]!.said }}</span>
      <span class="font-term text-xs text-term-muted">a site’s log, sample</span>
    </template>
  </TermWindow>
</template>
