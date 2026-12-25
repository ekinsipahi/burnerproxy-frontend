<script setup lang="ts">
/**
 * The public layout. The pages are English, but a visitor who chose Arabic,
 * Farsi or Hebrew in the dashboard has <html dir="rtl"> from i18n, so the body
 * says lang="en" dir="ltr" itself, as header and footer do. A page in another
 * language sets its own inside it. The sign-in forms are translated and follow
 * the interface language.
 */
const route = useRoute()
const english = computed(() => !/^\/(login|register|forgot-password|reset-password)(\/|$)/.test(route.path))
</script>

<template>
  <div class="flex min-h-screen flex-col bg-bg text-fg">
    <SiteHeader />
    <main class="flex-1" :lang="english ? 'en' : undefined" :dir="english ? 'ltr' : undefined">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
