<script setup lang="ts">
/**
 * One country's flag, as high as the text beside it. The picture is a file of its
 * own (/flags/us.svg, out of the flag-icons package, see nuxt.config.ts) and is
 * fetched when it comes into view. The package's stylesheet holds every flag of
 * the world, and each visitor would load all of them to see one or none.
 */
defineProps<{ code: string }>()
const hide = (e: Event) => { (e.target as HTMLImageElement).style.visibility = 'hidden' } // a code nobody has a flag for
</script>

<template>
  <img
    :key="code" :src="`/flags/${code.toLowerCase()}.svg`" alt="" width="20" height="15" loading="lazy" decoding="async"
    class="inline-block h-[1em] w-[1.3333em] object-cover" @error="hide"
  />
</template>
