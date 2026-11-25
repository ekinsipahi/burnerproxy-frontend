<script setup lang="ts">
/**
 * The first-screen demo: the same request sent again and again, each time
 * leaving from a different exit IP. Sample output, labelled as such; the last
 * part of every address is masked. Deterministic, so the server render and the
 * browser agree.
 */
const EXITS: Array<[string, string]> = [
  ['91.64', 'Berlin, DE'],
  ['177.92', 'São Paulo, BR'],
  ['126.74', 'Osaka, JP'],
  ['73.158', 'San Jose, US'],
  ['86.9', 'Manchester, GB'],
  ['90.84', 'Lyon, FR'],
  ['49.36', 'Mumbai, IN'],
  ['24.114', 'Toronto, CA'],
]
const SHOWN = 6
const sent = ref(3)

const rows = computed(() => {
  const out: Array<{ n: number; ip: string; place: string }> = []
  for (let i = Math.max(0, sent.value - SHOWN); i < sent.value; i += 1) {
    const [prefix, place] = EXITS[i % EXITS.length]!
    out.push({ n: i, ip: `${prefix}.${((i * 37) + 23) % 230 + 10}.••`, place })
  }
  return out
})
</script>

<template>
  <div class="term flex flex-col">
    <div class="term-bar">
      <span class="term-dots" aria-hidden="true"><span /><span /><span /></span>
      <span>exit-ip-check · sample output</span>
    </div>
    <div class="term-body flex flex-1 flex-col !text-[0.92rem] !leading-8 sm:!p-6">
      <div><span class="term-amber">$</span> curl -x HOST:PORT -U USER:PASS ifconfig.me</div>
      <div class="mt-3 flex min-h-[12rem] flex-1 flex-col" aria-live="polite">
        <div v-for="r in rows" :key="r.n" class="flex flex-wrap gap-x-4">
          <span class="term-amber font-semibold">{{ r.ip }}</span>
          <span class="term-dim">{{ r.place }} · residential</span>
        </div>
      </div>
      <div class="mt-2" aria-hidden="true"><span class="term-amber">$</span> <span class="cursor-blink">_</span></div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t border-term-line px-5 py-4 sm:px-6">
      <button
        type="button"
        class="min-h-[46px] rounded-lg border-2 border-term-amber px-4 py-2 font-term text-sm font-semibold text-term-amber transition hover:bg-term-amber hover:text-term-bg"
        @click="sent += 1"
      >Send another request</button>
      <span class="font-term text-xs text-term-muted">{{ sent }} requests · {{ sent }} exit IPs</span>
    </div>
  </div>
</template>
