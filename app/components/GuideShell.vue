<script setup lang="ts">
/**
 * The frame of a guide: heading, lead, when the code was run, a contents list
 * that stays beside the text on a wide screen, the other guides, the prompt.
 * Slots: `title` (inside the h1), `aside` (right of it), default (sections).
 */
import { GUIDES } from '~/data/guides'
import { CHECKED } from '~/data/samples'
import { SITE } from '~/data/site'

const props = defineProps<{ to: string; headline: string; description: string; lead: string; checked: string; contents: Array<{ id: string; label: string }> }>()
const localePath = useLocalePath()
const { origin } = useSiteURL()
const guide = GUIDES.find(g => g.to === props.to)!
const others = GUIDES.filter(g => g.to !== props.to)

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: props.headline,
      description: props.description,
      url: `${origin}${props.to}`,
      datePublished: CHECKED.iso,
      dateModified: CHECKED.iso,
      inLanguage: 'en',
      author: { '@type': 'Organization', name: SITE.name, url: origin },
      publisher: { '@id': `${origin}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
        { '@type': 'ListItem', position: 2, name: guide.label, item: `${origin}${props.to}` },
      ],
    },
  ],
}))
</script>

<template>
  <div>
    <section class="firelight overflow-hidden">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-12 md:py-16 lg:grid-cols-[1.08fr_1fr]">
        <div class="flex flex-col items-start gap-5">
          <h1 class="h-display"><slot name="title" /></h1>
          <p class="max-w-[62ch] text-[19px] leading-[1.6] text-soft">{{ lead }}</p>
          <p class="max-w-[62ch] font-mono text-[15px] leading-6 text-muted">{{ checked }}</p>
        </div>
        <CardHand v-if="$slots.aside"><slot name="aside" /></CardHand>
        <CardHand v-else />
      </div>
    </section>

    <div class="container-x grid gap-x-16 gap-y-10 py-14 md:py-16 lg:grid-cols-[14.5rem_minmax(0,1fr)]">
      <nav aria-label="On this page" class="lg:sticky lg:top-28 lg:self-start">
        <p class="label mb-3">On this page</p>
        <ul class="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
          <li v-for="c in contents" :key="c.id"><a :href="`#${c.id}`" class="block border-l-2 border-line py-2 pl-4 text-base leading-snug text-soft transition hover:border-brand hover:text-fg">{{ c.label }}</a></li>
        </ul>
      </nav>
      <article class="guide">
        <slot />
      </article>
    </div>

    <section class="ash">
      <div class="container-x grid gap-5 py-4 md:grid-cols-2">
        <NuxtLink v-for="g in others" :key="g.to" :to="localePath(g.to)" class="box box-live grid gap-1">
          <span class="h-small !mb-0 text-brand">{{ g.label }}</span>
          <span class="text-soft">{{ g.line }}</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
