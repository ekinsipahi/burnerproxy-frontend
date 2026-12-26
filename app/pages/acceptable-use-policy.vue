<script setup lang="ts">
const localePath = useLocalePath()

useSeoMeta({
  title: 'Acceptable use: what may not run through a line | BurnerProxy',
  description: 'Bots, scripts and scrapers are welcome. Fraud, attacks, spam and anything unlawful are not. What BurnerProxy does about abuse, and how to report it.',
  ogTitle: 'BurnerProxy acceptable use policy',
  ogDescription: 'Bots are welcome, harm is not. The list, what we do about it, and how to report abuse.',
  ogType: 'article',
})
</script>

<template>
  <LegalShell
    to="/acceptable-use-policy" headline="Acceptable use policy"
    lead="Bots, scripts and scrapers are what this service is for. Harm to other people is not. Here is where the one ends and the other begins."
  >
    <section>
      <h2>Not through our lines</h2>
      <p>You may not use the service for any of this, try it, or help somebody else do it:</p>
      <ul>
        <li>Whatever the law forbids: the law where you are, or the law where the site and its people are.</li>
        <li>Fraud, phishing and malware.</li>
        <li>Getting into accounts, systems or networks without permission, or disturbing them.</li>
        <li>
          Material that shows the sexual abuse of children: opening it, storing it, sending it or asking for it. There is no second
          chance here, and we report it to the authorities.
        </li>
        <li>Attacks that take a service down, and traffic so heavy that a site suffers from it.</li>
        <li>Spam, and any other messages in bulk that nobody asked for.</li>
      </ul>
    </section>

    <section>
      <h2>A bot with manners</h2>
      <p>
        Automation alone is no abuse. Let your script wait between requests, let it stop when a site answers 429 or 503, and do not
        fetch the same page twice when once is enough. A loop that hammers a small server falls under the list above, even if nobody
        meant it that way.
      </p>
    </section>

    <section>
      <h2>What we do about abuse</h2>
      <p>
        When something points to it, we look into it, and we may ask you, because we keep no record of the sites a line opens. An
        account that breaks these rules can be suspended or closed, and the gigabytes it used are not paid back.
      </p>
      <p>
        If an authority asks in the way the law requires, we answer with the records we have.
        <NuxtLink :to="localePath('/what-we-keep')">What we keep</NuxtLink> lists them.
      </p>
    </section>

    <section>
      <h2>Report something</h2>
      <p>
        Did abuse reach you from one of our exit IPs? Tell us the IP, the time with its time zone, and what happened. This is where to
        write: <SupportLink kind="abuse" />.
      </p>
      <p>
        This policy belongs to the <NuxtLink :to="localePath('/terms-of-service')">terms of service</NuxtLink>.
      </p>
    </section>
  </LegalShell>
</template>
