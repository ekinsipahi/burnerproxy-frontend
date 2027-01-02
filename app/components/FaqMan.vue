<script setup lang="ts">
/** Questions and answers in two columns. Each question is a heading under the one of the section. */
defineProps<{ faqs: Array<{ q: string; a: string; link?: { to: string; label: string } }>; section?: string }>()
const localePath = useLocalePath()
</script>

<template>
  <div class="grid gap-10">
    <h2 class="h-section">{{ section || 'Questions' }}</h2>
    <div class="grid gap-x-14 gap-y-9 md:grid-cols-2">
      <div v-for="f in faqs" :key="f.q" class="border-t-2 border-line pt-5">
        <h3 class="native-plain h-small">{{ f.q }}</h3>
        <p class="text-soft">
          {{ f.a }}
          <NuxtLink v-if="f.link" :to="localePath(f.link.to)" class="text-brand underline underline-offset-2">{{ f.link.label }}</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
