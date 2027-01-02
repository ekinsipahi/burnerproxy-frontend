<script setup lang="ts">
/**
 * The BurnerProxy mark: the spade of a playing card, drawn as a flame. Inline,
 * so there is no image request. `size` is its height in CSS pixels; with `alt`
 * it is announced as an image, without it is decoration.
 */
withDefaults(defineProps<{
  size?: number
  alt?: string
  imgClass?: string
}>(), { size: 40, alt: '', imgClass: '' })
</script>

<template>
  <svg
    :width="Math.round(size * 0.83)" :height="size" viewBox="0 0 48 58" class="shrink-0" :class="imgClass"
    :role="alt ? 'img' : undefined" :aria-label="alt || undefined" :aria-hidden="alt ? undefined : 'true'"
  >
    <path fill="#E8420B" d="M25 0c2 9 10 13 15 21 5 7 6 12 6 17a12 12 0 0 1-19 9.6c.4 4 2.4 7.4 6 10.4H15c3.6-3 5.6-6.4 6-10.4A12 12 0 0 1 2 38c0-7 4-12 8-17 .6 3 1.8 5 4 6.5C13 17 19 9 25 0Z" />
    <path fill="#FFB01F" d="M25 21c1 6 8 8 8 15.5A8.5 8.5 0 0 1 24 45a8.5 8.5 0 0 1-9-8.5c0-3.5 1.8-6 3.8-8 .4 1.8 1 3 2.4 4C21 28 22.5 24 25 21Z" />
  </svg>
</template>
