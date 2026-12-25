<script setup lang="ts">
/** A plain sentence in which `words between backticks` are set as code. A short piece stays on one line. */
const props = defineProps<{ text: string }>()
const parts = computed(() => props.text.split('`'))
</script>

<template><span><template v-for="(p, i) in parts" :key="i"><code v-if="i % 2" class="code-chip" :class="{ 'code-chip-long': p.length > 29 }">{{ p }}</code><template v-else>{{ p }}</template></template></span></template>
