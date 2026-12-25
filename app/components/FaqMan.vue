<script setup lang="ts">
/** Questions and answers laid out as a manual page. */
defineProps<{ faqs: Array<{ q: string; a: string; link?: { to: string; label: string } }>; section?: string }>()
const localePath = useLocalePath()
</script>

<template>
  <div class="flex flex-col gap-7">
    <div class="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b-2 border-line pb-3 font-term text-[13px] text-muted" aria-hidden="true">
      <span>BURNERPROXY(1)</span><span>User Manual</span><span class="hidden sm:inline">BURNERPROXY(1)</span>
    </div>
    <h2 class="font-term text-base font-extrabold tracking-[0.06em]">{{ section || 'QUESTIONS' }}</h2>
    <dl class="grid gap-x-14 gap-y-8 md:grid-cols-2 md:pl-12">
      <div v-for="f in faqs" :key="f.q" class="flex flex-col gap-2">
        <dt class="font-term text-[15px] font-semibold text-brand">{{ f.q }}</dt>
        <dd class="text-soft">
          {{ f.a }}
          <NuxtLink v-if="f.link" :to="localePath(f.link.to)" class="text-brand underline underline-offset-2">{{ f.link.label }}</NuxtLink>
        </dd>
      </div>
    </dl>
  </div>
</template>
