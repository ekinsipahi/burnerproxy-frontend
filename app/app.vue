<script setup lang="ts">
// Site-wide head. i18n provides <html lang/dir> (the dashboard runs in 27
// languages, three of them right-to-left) and the canonical link.
import { SITE } from '~/data/site'

const requestURL = useSiteURL()
const localeHead = useLocaleHead()
const { question } = useVisitMeter()

// Dismiss the global "signing you in" overlay as soon as any post-auth
// navigation lands: dashboard, reseller panel, or a ?next= target. The auth
// pages themselves are excluded so that it covers the time until arrival.
const router = useRouter()
const authLoading = useAuthLoading()
router.afterEach((to) => {
  if (!/^\/(?:[a-z]{2}\/)?(?:login|register)(?:\/|$)/.test(to.path)) authLoading.stop()
})

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs ?? {},
  link: localeHead.value.link ?? [],
  // og:locale:alternate would advertise language versions these URLs do not
  // have: the interface language is restored in the browser only.
  meta: (localeHead.value.meta ?? []).filter(m => m.property !== 'og:locale:alternate'),
}))

useSeoMeta({
  ogSiteName: SITE.name,
  ogImage: () => `${requestURL.origin}/og.png`,
  ogImageAlt: 'BurnerProxy: your login, burner IPs',
  twitterCard: 'summary_large_image',
  twitterImage: () => `${requestURL.origin}/og.png`,
})

// Site-wide structured data: who publishes the site, and the site itself.
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${requestURL.origin}/#organization`,
      name: SITE.name,
      url: requestURL.origin,
      logo: { '@type': 'ImageObject', url: `${requestURL.origin}/favicon-512.png`, width: 512, height: 512 },
      description: 'Rotating residential, mobile and datacenter proxies, prepaid per GB, paid in crypto or by card.',
    },
    {
      '@type': 'WebSite',
      '@id': `${requestURL.origin}/#website`,
      name: SITE.name,
      url: requestURL.origin,
      publisher: { '@id': `${requestURL.origin}/#organization` },
    },
  ],
}))
</script>

<template>
  <ChainLoader />
  <AuthOverlay />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ClientOnly><LazyVisitMeter v-if="question" /></ClientOnly>
</template>
