<script setup lang="ts">
/** The frame of the four sign-in pages: a prompt line, the heading, the form in the default slot. */
withDefaults(defineProps<{ command: string; title: string; line?: string }>(), { line: '' })
</script>

<template>
  <div class="scanlines flex min-h-[calc(100vh-78px)] items-center justify-center px-5 py-12 md:py-16">
    <div class="w-full max-w-[28rem]">
      <div class="overflow-hidden rounded-xl border-2 border-line bg-surface">
        <p dir="ltr" class="border-b-2 border-line bg-bg px-5 py-3 font-term text-[13px] text-muted sm:px-7" aria-hidden="true"><span class="text-brand">$</span> {{ command }}</p>
        <div class="p-5 sm:p-7">
          <h1 class="font-term text-[clamp(1.45rem,6vw,1.75rem)] font-extrabold leading-tight tracking-[-0.06em]">{{ title }}</h1>
          <p v-if="line" class="mt-2 text-soft">{{ line }}</p>
          <slot />
        </div>
      </div>
      <p lang="en" dir="ltr" class="mt-4 text-center font-term text-xs text-muted"># no ID · no activity logs · crypto or card</p>
    </div>
  </div>
</template>
