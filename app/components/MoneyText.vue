<script setup lang="ts">
/** A sentence of a product page: `code` between backticks, a link as [words](/address). */
const props = defineProps<{ text: string }>()
const localePath = useLocalePath()
const parts = computed(() => props.text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map((piece) => {
  const link = piece.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
  if (link) return { text: link[1]!, to: link[2]! }
  return piece.startsWith('`') ? { text: piece.slice(1, -1), code: true } : { text: piece }
}))
</script>

<template><span><template v-for="(p, i) in parts" :key="i"><code v-if="p.code" class="code-chip" :class="{ 'code-chip-long': p.text.length > 29 }">{{ p.text }}</code><NuxtLink v-else-if="p.to" :to="localePath(p.to)">{{ p.text }}</NuxtLink><template v-else>{{ p.text }}</template></template></span></template>
