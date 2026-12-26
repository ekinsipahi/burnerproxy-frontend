<script setup lang="ts">
/**
 * /what-we-keep: the privacy policy in plain words. It prints the same list as
 * the home page (KEPT and NOT_KEPT in data/site.ts) and adds what stands around
 * it. If the backend stores something new about a customer, it belongs here, in
 * the privacy policy and in that list on the same day.
 */
import { KEPT, NOT_KEPT } from '~/data/site'

const localePath = useLocalePath()

useSeoMeta({
  title: 'No log proxy? The whole list of what we keep | BurnerProxy',
  description: 'Proxy privacy without the slogan: the five things an account leaves with us, the three it does not, who else is on the way, and what a proxy never hides.',
  ogTitle: 'Proxy privacy: what we write down, and what we do not',
  ogDescription: 'Five things an account leaves with us, three it does not, and what a proxy never hides.',
  ogType: 'article',
})

const words = [
  { k: 'true here', title: 'No activity logs', body: 'We keep no record of the sites you open, of what you send or of what comes back. There is no such list here to look at, to lose or to hand over.' },
  { k: 'not true here', title: 'No records at all', body: 'A service that bills by the gigabyte has to count gigabytes, and one with a login has to know the login. So there are records, and they are the ones on this page.' },
  { k: 'worth knowing', title: 'We are not alone on the way', body: 'The networks that carry the lines see the address you come from and the address a connection goes to, as every network in the middle does. For an https page they do not see what is inside.' },
]

const around = [
  { k: 'checkout', title: 'What a payment shows', body: 'You pay on the payment company’s page, not on ours. With crypto we get the amount, the coin and a reference. With a card the company sees your name and your card, and the number never reaches our servers. If a card is refused, we keep a code that stands for it, the IP and the email, so that somebody with a stack of stolen cards is noticed.' },
  { k: 'account', title: 'The small things', body: 'A display name if you set one, the language of your dashboard, the settings of your lines and the lists you saved, the link, the campaign or the customer who brought you here, and when you last signed in. The Google button adds your name, the ID Google has for you and the address of your profile picture.' },
  { k: 'chat', title: 'Who reads the chat', body: 'An assistant answers first. It sees what you write and a short summary of your account: name, balance, top-ups, lines. A ticket goes to a person.' },
  { k: 'website', title: 'Counting visits', body: 'If we count visits to these pages, Google Analytics does it. In Europe it asks you first, and the link at the bottom of every page changes your answer.' },
]

const limits = [
  { title: 'Your browser stays your browser', body: 'Screen size, fonts, time zone and a dozen other details make a fingerprint. Not one of them changes with the IP.' },
  { title: 'An account stays an account', body: 'Sign in somewhere and that site knows who you are, wherever the connection came from.' },
  { title: 'A browser can talk past the proxy', body: 'WebRTC can show your own IP, and a name lookup can leave through your own connection. Switch the first off and use socks5h:// for the second.' },
  { title: 'The rules stay the rules', body: 'What you may run through the lines stands in the acceptable use policy. Another IP does not change the law.' },
]

const faqs = [
  { q: 'Is this a no log proxy?', a: 'It is a proxy without activity logs: the sites you open and the data you send are not recorded. Your email, your gigabytes, your top-ups, the IPs you came from and what you write to us are.' },
  { q: 'Will you ask for an ID later?', a: 'No. There is no verification step at any amount, because there is no verification.' },
  { q: 'Can you tell me which sites I opened last week?', a: 'No, and nobody here can. The dashboard shows gigabytes per line and day, and that is all there is.' },
]
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div>
    <section class="scanlines">
      <div class="container-x grid items-center gap-x-14 gap-y-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col items-start gap-6">
          <span class="eyebrow">~/retention.conf</span>
          <h1 class="h-display text-[clamp(2rem,4.6vw,3.6rem)]">Proxy privacy: what we write down, <span class="glow-amber text-brand">and what we do not</span></h1>
          <p class="max-w-xl text-xl leading-relaxed text-soft">Ask for a no log proxy and most answers are two words long. Here is the whole list instead.</p>
        </div>
        <TermWindow title="retention.conf">
          <div class="term-dim"># kept</div>
          <div v-for="r in KEPT" :key="r.key" class="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ r.key }}</span><span>= {{ r.short }}</span></div>
          <div class="term-dim mt-3"># not kept</div>
          <div v-for="r in NOT_KEPT" :key="r.key" class="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] gap-x-3"><span class="term-amber">{{ r.key }}</span><span>= {{ r.short }}</span></div>
        </TermWindow>
      </div>
    </section>

    <!-- Every record, one row each -->
    <section class="container-x grid gap-12 py-14 md:py-16">
      <div v-for="part in [{ h: 'What an account leaves with us', rows: KEPT, mark: 'kept' }, { h: 'What it does not', rows: NOT_KEPT, mark: 'not kept' }]" :key="part.h">
        <h2 class="h-section mb-6">{{ part.h }}</h2>
        <dl class="flex flex-col">
          <div v-for="r in part.rows" :key="r.key" class="grid gap-x-10 gap-y-2 border-t-2 border-line py-6 md:grid-cols-[14rem_7.5rem_minmax(0,1fr)]">
            <dt class="font-term text-[17px] font-extrabold leading-snug tracking-[-0.05em]">{{ r.label }}</dt>
            <dd>
              <span
                class="inline-block whitespace-nowrap rounded border-2 px-2.5 py-1 font-term text-xs font-bold"
                :class="part.mark === 'kept' ? 'border-line text-soft' : 'border-brand text-brand'"
              >{{ part.mark }}</span>
            </dd>
            <dd class="text-lg text-soft">{{ r.detail }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- What the slogan can mean -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x grid gap-9 py-16 md:py-20">
        <div class="grid max-w-3xl gap-4">
          <h2 class="h-section">“Proxy, no logs”: what the words can mean</h2>
          <p class="text-lg text-soft">Two different promises hide behind them. Only one can be kept by a shop that sends a bill.</p>
        </div>
        <div class="grid gap-4 md:grid-cols-3">
          <div v-for="w in words" :key="w.title" class="grid content-start gap-2 rounded-xl border-2 border-line bg-bg p-6">
            <span class="font-term text-[13px] font-semibold text-brand">{{ w.k }}</span>
            <h3 class="font-term text-lg font-bold leading-snug tracking-[-0.045em]">{{ w.title }}</h3>
            <p class="text-soft">{{ w.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- The parts around the proxy -->
    <section class="container-x grid items-start gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <div class="flex flex-col gap-3">
        <h2 class="h-section">The parts around the proxy</h2>
        <p class="text-soft">
          The full version, with retention times and your rights, is the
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
    </section>

    <!-- The limits, said plainly -->
    <section class="border-y-2 border-line bg-surface">
      <div class="container-x flex flex-col gap-10 py-16 md:py-20">
        <div class="grid max-w-3xl gap-4">
          <h2 class="h-section">What no proxy hides</h2>
          <p class="text-lg text-soft">The IP is what changes. Everything below stays as it was, proxy or not.</p>
        </div>
        <ul class="grid gap-x-14 gap-y-8 md:grid-cols-2">
          <li v-for="l in limits" :key="l.title" class="grid content-start gap-1.5">
            <h3 class="text-xl font-semibold leading-snug">{{ l.title }}</h3>
            <p class="text-soft">{{ l.body }}</p>
          </li>
        </ul>
        <NuxtLink :to="localePath('/acceptable-use-policy')" class="self-start font-term text-sm text-brand underline underline-offset-4">Read the acceptable use policy</NuxtLink>
      </div>
    </section>

    <section class="container-x py-16 md:py-20">
      <FaqMan :faqs="faqs" section="Asked often" />
    </section>

    <ClosingPrompt id="start-keep" note="no ID, at any amount">
      An email <em>is the whole form</em>
    </ClosingPrompt>
  </div>
</template>
