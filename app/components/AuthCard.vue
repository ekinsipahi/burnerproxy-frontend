<script setup lang="ts">
/** The frame of the four sign-in pages: one playing card, the mark and a suit in two corners, the form in the default slot. */
withDefaults(defineProps<{ title: string; line?: string }>(), { line: '' })
</script>

<template>
  <div class="relative flex min-h-[calc(100vh-66px)] items-start justify-center px-4 pb-20 pt-10 md:pt-14">
    <div class="bone w-full max-w-[28.5rem] rounded-[26px] bg-bg p-6 text-fg shadow-[0_30px_90px_-20px_rgba(255,90,10,0.55)] sm:p-9">
      <div class="flex items-start justify-between" aria-hidden="true">
        <LogoMark :size="50" />
        <SuitIcon kind="home" class="h-9 w-9" />
      </div>
      <h1 class="mt-4 font-head text-[clamp(2.6rem,11vw,3.4rem)] font-bold leading-[0.92]">{{ title }}</h1>
      <p v-if="line" class="mt-3 text-soft">{{ line }}</p>
      <slot />
      <p lang="en" dir="ltr" class="mt-7 border-t border-line pt-4 font-mono text-[15px] text-muted">No ID. No activity logs. Crypto or card.</p>
    </div>
  </div>
</template>
