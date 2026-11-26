<script setup lang="ts">
import { RECORDS } from '~/data/site'

const localePath = useLocalePath()

useSeoMeta({
  title: 'What We Keep and What We Do Not | BurnerProxy',
  description: 'The records behind a BurnerProxy account, in plain words: an email, the gigabytes you used and your top-ups. No ID, and no record of the sites you visit.',
  ogTitle: 'What BurnerProxy keeps, and what it does not',
  ogDescription: 'An email, a gigabyte count and your top-ups. No ID. No record of where your traffic went.',
  ogType: 'article',
})

const detail: Record<string, string> = {
  email: 'You log in with it and password resets go to it. It is the only thing the sign-up form asks for.',
  gb_used: 'Each line has a counter of the gigabytes that went through it. Billing is that counter times your rate.',
  payments: 'For each top-up we keep the amount, the date and whether it came in as crypto or by card, so your balance can be explained.',
  sites_you_visit: 'We do not record the addresses you connect to, what you send or what comes back.',
  id_documents: 'There is no verification step. We do not ask for a passport, a selfie or a phone number, at any top-up size.',
}

const around = [
  { k: 'checkout', title: 'What the checkout sees', body: 'Crypto top-ups run on a hosted checkout: the payment processor sees the transaction, we receive the amount and the confirmation. Card top-ups run on a card processor’s page: the card number never reaches our servers.' },
  { k: 'website', title: 'What our website sees', body: 'Like every website, ours sees the IP address you reach it from when you sign in or pay. It is used for rate limits and to stop card abuse. It is not attached to your proxy traffic.' },
  { k: 'support', title: 'What support sees', body: 'A ticket holds what you write in it. Do not put passwords in a ticket; we never ask for them.' },
]

const limits = [
  { title: 'Your browser still looks like your browser', body: 'Screen size, fonts, time zone and dozens of other details make a fingerprint. A proxy does not change any of them.' },
  { title: 'An account is still an account', body: 'If you log in to a site, that site knows which account it is, whatever IP the request left from.' },
  { title: 'Browsers can leak', body: 'WebRTC can reveal your own IP from inside a browser, and DNS lookups can leave from your own connection unless they are sent through the proxy.' },
  { title: 'The rules still apply', body: 'What you may do through the proxies is set out in the acceptable-use policy. A different IP does not change the law.' },
]
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/retention.conf</span>
          <h1 class="h-display text-[clamp(2.25rem,5vw,4rem)]">What we keep, and <span class="glow-amber text-brand">what we do not</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">Enough to log you in and bill you. Nothing about where your traffic went.</p>
        </div>
        <TermWindow title="retention.conf">
          <div class="term-dim"># kept</div>
          <div v-for="r in RECORDS.filter(x => x.kept)" :key="r.key" class="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ r.key }}</span><span>= kept</span></div>
          <div class="term-dim mt-3"># not kept</div>
          <div v-for="r in RECORDS.filter(x => !x.kept)" :key="r.key" class="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ r.key }}</span><span>= {{ r.key === 'id_documents' ? 'never' : 'off' }}</span></div>
        </TermWindow>
      </div>
    </section>

    <!-- Every record, one row each -->
    <section class="container-x py-16">
      <dl class="flex flex-col">
        <div v-for="r in RECORDS" :key="r.key" class="grid gap-x-10 gap-y-2 border-t-2 border-line py-7 md:grid-cols-[15rem_11rem_minmax(0,1fr)]">
          <dt class="font-term text-lg font-extrabold tracking-[-0.05em]">{{ r.label }}</dt>
          <dd>
            <span
              class="inline-block rounded border-2 px-2.5 py-1 font-term text-xs font-extrabold uppercase tracking-[0.08em]"
              :class="r.kept ? 'border-line text-soft' : 'border-brand text-brand'"
            >{{ r.kept ? 'kept' : (r.key === 'id_documents' ? 'never asked' : 'not recorded') }}</span>
          </dd>
          <dd class="text-lg text-soft">{{ detail[r.key] }}</dd>
        </div>
      </dl>
    </section>

    <!-- The parts around the proxy -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid items-start gap-x-14 gap-y-10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div class="flex flex-col gap-3">
          <span class="eyebrow">~/around</span>
          <h2 class="h-section">The parts around the proxy</h2>
          <p class="text-[15px] text-muted">
            The legal version of this page is the
            <NuxtLink :to="localePath('/privacy-policy')" class="text-brand underline underline-offset-2">privacy policy</NuxtLink>.
          </p>
        </div>
        <dl class="flex flex-col">
          <div v-for="a in around" :key="a.k" class="grid gap-x-6 gap-y-1 border-t-2 border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
            <span class="font-term text-sm font-semibold text-brand" aria-hidden="true">{{ a.k }}</span>
            <div class="flex flex-col gap-1.5">
              <dt class="text-xl font-semibold leading-snug">{{ a.title }}</dt>
              <dd class="text-soft">{{ a.body }}</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>

    <!-- The limits, said plainly -->
    <section class="container-x flex flex-col gap-10 py-20">
      <div class="flex flex-col gap-3">
        <span class="eyebrow">~/limits</span>
        <h2 class="h-section">What a proxy does not do</h2>
        <p class="max-w-2xl text-lg text-soft">A proxy changes the IP a site sees. That is a real change and it is the only one. The rest is up to you.</p>
      </div>
      <ul class="grid gap-x-14 gap-y-8 md:grid-cols-2">
        <li v-for="l in limits" :key="l.title" class="flex gap-4">
          <span class="font-term text-xl font-extrabold leading-7 text-[#E9957F]" aria-hidden="true">-</span>
          <span class="flex flex-col gap-1.5">
            <span class="text-xl font-semibold leading-snug">{{ l.title }}</span>
            <span class="text-soft">{{ l.body }}</span>
          </span>
        </li>
      </ul>
      <NuxtLink :to="localePath('/acceptable-use-policy')" class="self-start font-term text-sm text-brand underline underline-offset-4">Read the acceptable-use policy</NuxtLink>
    </section>

    <ClosingPrompt id="start-keep" note="no ID, at any top-up size">
      An email <em>is the whole form.</em>
    </ClosingPrompt>
  </div>
</template>
