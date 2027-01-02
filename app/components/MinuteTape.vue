<script setup lang="ts">
/** Ten minutes on a held entry, pool by pool: how often the exit changes by itself. */
import { FACTS } from '~/data/site'

const POOLS = [
  { name: 'mobile', exits: 10, said: 'about ten exits' },
  { name: 'datacenter', exits: 1, said: 'one exit, then the next' },
  { name: 'residential', exits: 1, said: `one exit, for up to ${FACTS.stickyMaxMinutes} minutes` },
]
</script>

<template>
  <TermWindow title="ten minutes, asked to hold">
    <ul class="grid gap-5">
      <li v-for="p in POOLS" :key="p.name" class="grid gap-2">
        <span class="flex flex-wrap items-baseline justify-between gap-x-4">
          <span class="font-semibold" :class="{ 'term-amber': p.exits > 1 }">{{ p.name }}</span>
          <span class="text-[15px]" :class="p.exits > 1 ? 'text-term-fg' : 'term-dim'">{{ p.said }}</span>
        </span>
        <span class="tape" aria-hidden="true">
          <span v-for="n in p.exits" :key="n" :class="{ odd: n % 2 === 0, one: p.exits === 1, on: p.name === 'residential' }" />
        </span>
      </li>
    </ul>
    <div class="mt-3 flex justify-between text-[15px] text-term-muted" aria-hidden="true"><span>0 min</span><span>5 min</span><span>10 min</span></div>
    <template #footer>
      <span class="font-term text-[15px] text-term-soft">mobile moves on by itself, no setting changes that</span>
    </template>
  </TermWindow>
</template>

<style scoped>
.tape { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 3px; }
.tape span { height: 34px; border-radius: 5px; background: #FFB01F; }
.tape .odd { background: #8A2F08; }
.tape .one { grid-column: 1 / -1; background: #4A3F36; }
/* the residential exit goes on after the ten minutes */
.tape .on { background: linear-gradient(90deg, #4A3F36 82%, rgb(74 63 54 / 0)); border-radius: 5px 0 0 5px; }
</style>
