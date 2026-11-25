<script setup lang="ts">
/** The error screen (404 and the rest), in the site's own voice. */
const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
const code = computed(() => props.error?.statusCode || 500)
const missing = computed(() => code.value === 404)

useSeoMeta({ title: () => (missing.value ? 'Page not found | BurnerProxy' : 'Something went wrong | BurnerProxy'), robots: 'noindex' })
const home = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="scanlines flex min-h-screen flex-col items-center justify-center bg-bg px-5 py-16 text-fg">
    <div class="flex w-full max-w-xl flex-col gap-7">
      <div class="flex items-center gap-3">
        <LogoMark :size="36" />
        <span class="font-term text-[22px] font-extrabold leading-none tracking-[-0.06em]">burnerproxy</span>
      </div>
      <TermWindow :title="missing ? 'no route to page' : 'request failed'">
        <div><span class="term-amber">$</span> curl -I {{ missing ? 'this-page' : 'this-request' }}</div>
        <div class="term-amber mt-2 text-2xl font-extrabold">HTTP {{ code }}</div>
        <div class="term-dim mt-2">{{ missing ? '# nothing lives at this address' : '# something broke on our side, not yours' }}</div>
      </TermWindow>
      <p class="text-lg text-soft">
        {{ missing ? 'The page you asked for is not here. It may have moved, or the link may be wrong.' : 'Try again in a moment. If it keeps happening, open a ticket from your dashboard.' }}
      </p>
      <button type="button" class="btn-term self-start !px-6 !py-3.5 !text-[15px]" @click="home">Back to the first page</button>
    </div>
  </div>
</template>
