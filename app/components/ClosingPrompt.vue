<script setup lang="ts">
/**
 * The last block of every public page: one line that sums the page up, then
 * the start prompt. The default slot is the headline; wrap the words to light
 * up in <em>.
 */
defineProps<{ id: string; note?: string; label?: string; cta?: string }>()
</script>

<template>
  <section class="scanlines border-t-2 border-line">
    <div class="container-x flex max-w-4xl flex-col gap-7 py-20 md:py-24">
      <h2 class="closing h-display text-[clamp(1.9rem,4vw,3.25rem)]"><slot /></h2>
      <EmailStart :id="id" big :label="label" :cta="cta" />
      <span v-if="note" class="native-plain font-term text-[13px] text-muted"># {{ note }}</span>
    </div>
  </section>
</template>

<style scoped>
.closing :deep(em) {
  font-style: normal;
  color: rgb(var(--c-brand));
  text-shadow: 0 0 26px rgb(255 176 0 / 0.38);
}
</style>
