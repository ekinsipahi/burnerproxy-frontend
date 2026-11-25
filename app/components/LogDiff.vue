<script setup lang="ts">
/** One visit as a site logs it, shown as a diff: without a proxy, then through one. */
const before: Array<[string, string]> = [
  ['ip', 'your real IP'],
  ['location', 'your city'],
  ['network', 'your internet provider'],
]
const after: Array<[string, string]> = [
  ['ip', '91.64.118.••'],
  ['location', 'Berlin, DE'],
  ['network', 'a German home ISP'],
]
</script>

<template>
  <div class="term !shadow-none" role="img" aria-label="A log entry before and after: the IP, location and network that pointed at you are replaced by those of an exit IP.">
    <div class="term-bar"><span class="term-dots" aria-hidden="true"><span /><span /><span /></span><span>access.log · one visit to a site</span></div>
    <div class="py-3 text-[0.9rem] leading-8" aria-hidden="true">
      <div class="px-5 text-[#E9957F]">--- without a proxy</div>
      <div class="px-5 text-term-amber">+++ through burnerproxy</div>
      <div v-for="row in before" :key="'b' + row[0]" class="flex gap-4 bg-[#E9957F]/10 px-5 text-[#E9957F]">
        <span>-</span><span class="w-24 shrink-0">{{ row[0] }}</span><span>{{ row[1] }}</span>
      </div>
      <div v-for="row in after" :key="'a' + row[0]" class="flex gap-4 bg-term-amber/10 px-5 font-semibold text-term-amber">
        <span>+</span><span class="w-24 shrink-0">{{ row[0] }}</span><span>{{ row[1] }}</span>
      </div>
      <div class="px-5 pt-2 text-term-muted">3 lines changed. Nothing else about the request did.</div>
    </div>
  </div>
</template>
