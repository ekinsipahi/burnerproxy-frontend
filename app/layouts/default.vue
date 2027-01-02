<script setup lang="ts">
/**
 * The public layout, always on soot, whatever dress the panel wears. The pages
 * are English, but a visitor who chose Arabic, Farsi or Hebrew in the dashboard has
 * <html dir="rtl"> from i18n, so the body says lang="en" dir="ltr" itself, as
 * header and footer do. A page in another language sets its own inside it. The
 * sign-in forms are translated and follow the interface language.
 */
const route = useRoute()
const form = computed(() => /^\/(login|register|forgot-password|reset-password)(\/|$)/.test(route.path))
useHead({ bodyAttrs: { class: 'soot' } })
</script>

<template>
  <div class="flex min-h-screen flex-col bg-bg text-fg">
    <SiteHeader />
    <main class="relative flex-1" :lang="form ? undefined : 'en'" :dir="form ? undefined : 'ltr'">
      <!-- behind the sign-in card, and outside of it: only the card turns -->
      <div v-if="form" class="firelight absolute inset-0 overflow-hidden" aria-hidden="true"><CardFan class="opacity-[0.3]" :width="330" :step="0.72" :tilt="12" /></div>
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
