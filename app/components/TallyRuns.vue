<script setup lang="ts">
/** Two runs of tally.sh (data/samples.ts) and how to read them. Sample output, labelled as such. */
const RUNS = [
  { site: 'a site that does not look', lines: [['20', '200']], then: 'Stay in this pool. You are done.' },
  { site: 'a site that does', lines: [['17', '403'], ['3', '200']], then: 'It minds servers. Try a home line.' },
]
</script>

<template>
  <TermWindow title="tally.sh · sample output">
    <div class="grid gap-6">
      <div v-for="r in RUNS" :key="r.site" class="grid gap-1">
        <span class="term-dim"># {{ r.site }}</span>
        <span><span class="term-amber">$</span> sh tally.sh</span>
        <span v-for="[n, code] in r.lines" :key="code" class="whitespace-pre font-semibold" :class="code === '200' ? 'term-amber' : 'text-[#E9957F]'">{{ n!.padStart(7) }} {{ code }}</span>
        <span class="mt-1 text-term-soft">{{ r.then }}</span>
      </div>
    </div>
    <template #footer>
      <span class="font-term text-[13px] text-term-soft">20 requests, 20 exits, one answer</span>
    </template>
  </TermWindow>
</template>
