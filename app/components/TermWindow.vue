<script setup lang="ts">
/** A terminal window: title bar, body, optional footer row. Fixed dark colours. */
defineProps<{ title: string }>()
</script>

<template>
  <div class="term">
    <div class="term-bar">
      <span class="term-dots" aria-hidden="true"><span /><span /><span /></span>
      <span>{{ title }}</span>
    </div>
    <div class="term-body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t border-term-line px-5 py-3.5">
      <slot name="footer" />
    </div>
  </div>
</template>
