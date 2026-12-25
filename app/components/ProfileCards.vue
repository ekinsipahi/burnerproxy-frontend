<script setup lang="ts">
/** Three browser profiles, each with a proxy entry of its own: pick one and read its proxy fields. */
const PROFILES = [
  { name: 'Client shop, Germany', country: 'DE', hold: 'hold 60 min', colour: '#FFB000', login: 'USER-1' },
  { name: 'Client shop, Brazil', country: 'BR', hold: 'hold 60 min', colour: '#FF7A1A', login: 'USER-2' },
  { name: 'Ad checks, US', country: 'US', hold: 'new IP each time', colour: '#C9B48A', login: 'USER-3' },
]
const picked = ref(0)
const fields = computed(() => {
  const p = PROFILES[picked.value]!
  return [['Type', 'HTTP'], ['Country', p.country], ['Host', 'HOST'], ['Port', 'PORT'], ['Login', p.login], ['Password', '••••••••']]
})
</script>

<template>
  <div class="overflow-hidden rounded-2xl border-2 border-line bg-surface">
    <ul class="border-b-2 border-line">
      <li v-for="(p, i) in PROFILES" :key="p.login" :class="{ 'border-t-2 border-line': i }">
        <button
          type="button" :aria-pressed="picked === i"
          class="grid min-h-[66px] w-full grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3 border-l-[6px] px-4 py-2.5 text-left transition"
          :class="picked === i ? 'border-brand bg-surface-2' : 'border-transparent hover:bg-surface-2'"
          @click="picked = i"
        >
          <span class="h-9 w-9 rounded-[9px]" :style="{ background: p.colour, boxShadow: 'inset 0 -12px 0 #0003' }" aria-hidden="true" />
          <span class="min-w-0">
            <span class="block font-term text-[15px] font-bold leading-snug tracking-[-0.045em]">{{ p.name }}</span>
            <span class="block text-[15px] text-muted">{{ p.hold }}</span>
          </span>
          <span class="font-term text-[15px] font-bold text-brand">{{ p.country }}</span>
        </button>
      </li>
    </ul>
    <dl class="grid grid-cols-2 gap-3.5 p-5" aria-live="polite">
      <div v-for="f in fields" :key="f[0]" class="grid min-w-0 gap-1">
        <dt class="text-[14.5px] text-muted">{{ f[0] }}</dt>
        <dd class="rounded-lg border-2 border-line bg-bg px-3 py-2.5 font-term text-sm font-semibold tracking-[-0.04em]">{{ f[1] }}</dd>
      </div>
    </dl>
  </div>
</template>
