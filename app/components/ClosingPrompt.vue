<script setup lang="ts">
/**
 * The last block of every public page: one line that sums the page up, then
 * the start prompt. The default slot is the headline; wrap the words to light
 * up in <em>.
 */
defineProps<{ id: string; note?: string; label?: string; cta?: string }>()
</script>

<template>
  <section class="firelight-low relative overflow-hidden">
    <LogoMark :size="310" img-class="camp" />
    <div class="container-x relative flex flex-col items-start gap-8 pb-28 pt-20 md:pb-36 md:pt-28">
      <h2 class="closing h-display"><slot /></h2>
      <EmailStart :id="id" big :label="label" :cta="cta" />
      <span v-if="note" class="native-plain font-mono text-base text-muted">{{ note }}</span>
    </div>
  </section>
</template>

<style scoped>
/* a fire on the right, half behind the edge of the page below */
.camp { position: absolute; right: max(4vw, calc((100vw - 78rem) / 2 + 3rem)); bottom: -58px; display: none; filter: drop-shadow(0 -10px 60px rgb(255 100 18 / 0.55)); }
@media (min-width: 1100px) { .camp { display: block; } }
.closing :deep(em) {
  font-style: normal; color: transparent; background: linear-gradient(100deg, #FFD36B, #FF8A1E 38%, #FF4A08 72%, #FF9A2A) 0 0 / 220% 100%;
  -webkit-background-clip: text; background-clip: text; animation: heat 5s ease-in-out infinite alternate;
}
@media (prefers-reduced-motion: reduce) { .closing :deep(em) { animation: none; } }
</style>
