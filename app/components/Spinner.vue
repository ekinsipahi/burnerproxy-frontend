<script setup lang="ts">
// Reusable loading spinner. Drop it in wherever data is still loading:
//   <Spinner v-if="loading" :label="..." />
withDefaults(defineProps<{ size?: number; label?: string; pad?: boolean }>(), {
  size: 28,
  pad: true,
})
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-3 text-muted" :class="pad ? 'py-12' : ''">
    <span
      class="spinner"
      :style="{ width: size + 'px', height: size + 'px', borderWidth: Math.max(2, Math.round(size / 10)) + 'px' }"
    />
    <span v-if="label" class="text-sm">{{ label }}</span>
  </div>
</template>

<style scoped>
.spinner {
  display: inline-block;
  border-radius: 50%;
  border-style: solid;
  border-color: rgb(var(--c-line));
  border-top-color: rgb(var(--c-brand));
  animation: spinner 0.7s linear infinite;
}
@keyframes spinner {
  to { transform: rotate(360deg); }
}
</style>
