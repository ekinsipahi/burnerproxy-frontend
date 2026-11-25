<script setup lang="ts">
/**
 * The BurnerProxy mark: a burner phone. Drawn inline, so there is no image
 * request and it takes the brand colour of the current theme. `size` is the
 * laid-out size in CSS pixels; with `alt` it is announced as an image,
 * without it is decoration.
 */
withDefaults(defineProps<{
  size?: number
  alt?: string
  imgClass?: string
}>(), { size: 40, alt: '', imgClass: '' })
</script>

<template>
  <svg
    :width="size" :height="size" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
    class="shrink-0 text-brand" :class="imgClass"
    :role="alt ? 'img' : undefined" :aria-label="alt || undefined" :aria-hidden="alt ? undefined : 'true'"
  >
    <path d="M15 3.5V1.5" />
    <rect x="6.5" y="3.5" width="11" height="18" rx="2.5" />
    <rect x="9" y="6.3" width="6" height="4.2" rx="0.8" fill="currentColor" stroke="none" />
    <circle cx="9.9" cy="14.2" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="14.2" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="14.1" cy="14.2" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="9.9" cy="17.4" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="17.4" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="14.1" cy="17.4" r="0.9" fill="currentColor" stroke="none" />
  </svg>
</template>
