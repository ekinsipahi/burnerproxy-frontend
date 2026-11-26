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
  title: 'Contact and Support | BurnerProxy',
  description: 'BurnerProxy support is a ticket system in your dashboard, answered by people. What to include so one reply is enough.',
  ogTitle: 'Contact BurnerProxy',
  ogDescription: 'Open a support ticket in the dashboard. What to include so one reply is enough.',
  ogType: 'website',
})

const include = [
  { k: 'proxy', t: 'A proxy that will not connect', d: 'The line it is on, the country you target, the tool you use, the exact error text and roughly when it happened, with your time zone.' },
  { k: 'top-up', t: 'A top-up that has not arrived', d: 'For crypto: the coin, the network and the transaction hash. For a card: the amount and the time. Never send card numbers.' },
  { k: 'account', t: 'An account problem', d: 'The email address the account uses. We never ask for your password, so do not send it.' },
  { k: 'other', t: 'Anything else', d: 'What you were trying to do, what you expected and what happened instead. One clear example beats a long description.' },
]
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/support</span>
          <h1 class="h-display text-[clamp(2.5rem,5.4vw,4.5rem)]">Open <span class="glow-amber text-brand">a ticket.</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">
            Support is a ticket system inside your dashboard. A person answers every ticket, and the whole conversation stays in one thread.
          </p>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <NuxtLink :to="localePath('/dashboard/support')" class="btn-term !px-6 !py-3.5 !text-[15px]">Open a ticket</NuxtLink>
            <span class="text-[15px] text-muted">You will be asked to sign in first.</span>
          </div>
          <p v-if="supportEmail" class="text-[15px] text-muted">
            Cannot sign in? Write to
            <a :href="`mailto:${supportEmail}`" class="text-brand underline underline-offset-2">{{ supportEmail }}</a>
            from the address your account uses.
          </p>
        </div>
        <TermWindow title="ticket · what a good one looks like">
          <div><span class="term-amber">category</span>  proxy</div>
          <div><span class="term-amber">line</span>      the one named in your dashboard</div>
          <div><span class="term-amber">target</span>    country and, if set, city</div>
          <div><span class="term-amber">tool</span>      what you are running</div>
          <div><span class="term-amber">error</span>     the exact text, pasted</div>
          <div><span class="term-amber">when</span>      time and your time zone</div>
          <div class="term-dim mt-3"># never: passwords, card numbers</div>
        </TermWindow>
      </div>
    </section>

    <section class="border-t-2 border-line bg-surface">
      <div class="container-x grid items-start gap-x-14 gap-y-10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div class="flex flex-col gap-3">
          <span class="eyebrow">~/support/include</span>
          <h2 class="h-section">What to include, so one reply is enough</h2>
          <p class="text-[15px] text-muted">
            Reporting misuse of our network? Open a ticket with the IP addresses involved, the time in UTC and what happened. We act
            on reports under the
            <NuxtLink :to="localePath('/acceptable-use-policy')" class="text-brand underline underline-offset-2">acceptable-use policy</NuxtLink>.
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
  </div>
</template>
