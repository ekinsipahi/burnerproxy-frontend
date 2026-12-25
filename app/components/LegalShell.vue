<script setup lang="ts">
/**
 * The frame of the four legal pages: all four listed beside the text, the
 * heading, the day the text last changed (data/pages.ts, the same date the
 * sitemap gives), then the text itself in the default slot.
 */
import { PUBLIC_PAGES } from '~/data/pages'

const props = defineProps<{ to: string; headline: string; lead: string }>()
const localePath = useLocalePath()
const papers = [
  { to: '/terms-of-service', label: 'Terms of service' },
  { to: '/privacy-policy', label: 'Privacy policy' },
  { to: '/refund-policy', label: 'Refund policy' },
  { to: '/acceptable-use-policy', label: 'Acceptable use' },
]
const changed = new Date(`${PUBLIC_PAGES[props.to]}T12:00:00Z`)
  .toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
</script>

<template>
  <div>
    <section class="scanlines border-b-2 border-line">
      <div class="container-x flex flex-col items-start gap-5 py-12 md:py-16">
        <span class="eyebrow">~/legal{{ to }}</span>
        <h1 class="h-display text-[clamp(1.9rem,4vw,3.1rem)]">{{ headline }}</h1>
        <p class="max-w-[62ch] text-[19px] leading-[1.6] text-soft">{{ lead }}</p>
        <p class="font-term text-[13px] text-muted"># this version is from {{ changed }}</p>
      </div>
    </section>
    <div class="container-x grid gap-x-16 gap-y-8 py-12 md:py-16 lg:grid-cols-[14.5rem_minmax(0,1fr)]">
      <nav aria-label="Legal pages" class="lg:sticky lg:top-28 lg:self-start">
        <ul class="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
          <li v-for="p in papers" :key="p.to">
            <NuxtLink
              :to="localePath(p.to)" class="block border-l-2 py-2 pl-3.5 text-[15px] leading-snug transition"
              :class="p.to === to ? 'border-brand font-semibold text-fg' : 'border-line text-soft hover:border-brand hover:text-fg'"
            >{{ p.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <article class="guide">
        <slot />
      </article>
    </div>
  </div>
</template>
