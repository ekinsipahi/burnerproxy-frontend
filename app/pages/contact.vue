<script setup lang="ts">
/**
 * /contact: support runs on tickets inside the dashboard. An email address is
 * shown only when one is configured (NUXT_PUBLIC_SUPPORT_EMAIL), so the page
 * never prints an address nobody reads.
 */
const localePath = useLocalePath()
const config = useRuntimeConfig()
const supportEmail = computed(() => String(config.public.supportEmail || ''))

useSeoMeta({
  title: 'Contact: open a ticket and a person reads it | BurnerProxy',
  description: 'How to reach BurnerProxy: a ticket in your dashboard, read by a person. What to write for a line that does not connect, a missing top-up or a report of misuse.',
  ogTitle: 'Contact BurnerProxy',
  ogDescription: 'A ticket in your dashboard, read by a person. What to write so that one answer is enough.',
  ogType: 'website',
})

const include = [
  { k: 'line', t: 'A line does not connect', d: 'Which line, which country, which tool, and the error exactly as it stands on your screen. A time helps too, with your time zone. Leave the password out.' },
  { k: 'top-up', t: 'A top-up is missing', d: 'For crypto the transaction ID, and which coin and network it was. If you paid by card, when and how much. Leave the card number out.' },
  { k: 'account', t: 'You cannot get in', d: 'The email the account uses, and what happens when you try. Nobody here will ask for your password.' },
  { k: 'misuse', t: 'Somebody misuses our network', d: 'The IP, the time in UTC, and what it did, with a few lines of your log. We look at every report.' },
]
const guides = [
  { to: '/407-proxy-authentication-required', label: 'It says 407', line: 'the proxy did not get your login' },
  { to: '/how-it-works', label: 'The IP does not change', line: 'your tool keeps its connection open' },
  { to: '/crypto', label: 'The coins are on their way', line: 'what happens between sending and credit' },
]
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/support</span>
          <h1 class="h-display text-[clamp(2rem,4.6vw,3.6rem)]">Contact: open a ticket, <span class="glow-amber text-brand">a person reads it</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            Tickets live in your dashboard. The whole conversation stays in one thread, so you never have to explain it twice.
          </p>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <NuxtLink :to="localePath('/dashboard/support')" class="btn-term !px-6 !py-3.5 !text-[15px]">Open a ticket</NuxtLink>
            <span class="text-[15px] text-muted">You sign in first.</span>
          </div>
          <p v-if="supportEmail" class="text-[15px] text-muted">
            Locked out, or no account? Write to
            <a :href="`mailto:${supportEmail}`" class="text-brand underline underline-offset-2">{{ supportEmail }}</a>.
          </p>
        </div>
        <TermWindow title="a ticket that needs one answer">
          <dl class="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-1.5">
            <dt class="term-amber">line</dt><dd>residential, “price check”</dd>
            <dt class="term-amber">country</dt><dd>Germany, sticky 30 min</dd>
            <dt class="term-amber">tool</dt><dd>curl 8.5 on Ubuntu</dd>
            <dt class="term-amber">error</dt><dd>curl: (56) CONNECT tunnel failed, response 407</dd>
            <dt class="term-amber">since</dt><dd>today, 14:10 UTC</dd>
          </dl>
          <div class="term-dim mt-3"># no passwords, no card numbers</div>
        </TermWindow>
      </div>
    </section>

    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-start gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div class="flex flex-col gap-3">
          <h2 class="h-section">What to write, so that one answer is enough</h2>
          <p class="text-soft">
            What is allowed on the network and what is not stands in the
            <NuxtLink :to="localePath('/acceptable-use-policy')" class="text-brand underline underline-offset-2">acceptable use policy</NuxtLink>.
          </p>
        </div>
        <dl class="flex flex-col">
          <div v-for="i in include" :key="i.k" class="grid gap-x-6 gap-y-1 border-t-2 border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
            <span class="font-term text-sm font-semibold text-brand" aria-hidden="true">{{ i.k }}</span>
            <div class="flex flex-col gap-1.5">
              <dt class="text-xl font-semibold leading-snug">{{ i.t }}</dt>
              <dd class="text-soft">{{ i.d }}</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>

    <section class="container-x grid gap-8 py-16 md:py-20">
      <h2 class="h-section">Maybe it is one of these three</h2>
      <div class="grid gap-4 md:grid-cols-3">
        <NuxtLink v-for="g in guides" :key="g.to" :to="localePath(g.to)" class="grid content-start gap-1 rounded-xl border-2 border-line p-5 transition hover:border-brand">
          <span class="font-term text-[17px] font-extrabold tracking-[-0.05em] text-brand">{{ g.label }}</span>
          <span class="text-soft">{{ g.line }}</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
