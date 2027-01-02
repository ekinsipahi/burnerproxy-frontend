<script setup lang="ts">
/** A window of code or logs: an ember and a title, the body, an optional last row. Always black. */
defineProps<{ title: string }>()
</script>

<template>
  <div class="term">
    <div class="term-bar">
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
