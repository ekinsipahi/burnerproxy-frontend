<script setup lang="ts">
useSeoMeta({
  title: 'Refund Policy | BurnerProxy',
  description: 'BurnerProxy refund policy for prepaid proxy credit — when refunds apply, how unused credit works, and how to reach support. Credit never expires.',
  ogTitle: 'Refund Policy | BurnerProxy',
})
</script>

<template>
  <div class="container-x py-20">
    <div class="article-body mx-auto max-w-3xl">
      <h1 class="text-3xl font-extrabold text-fg">Refund Policy</h1>
      <p><strong>Last updated: July 2026.</strong> This Refund Policy forms part of, and is incorporated into, our
        <NuxtLink to="/terms-of-service" class="text-brand underline">Terms of Service</NuxtLink>. It sets out the circumstances in which refunds are, and are not, available in respect of the BurnerProxy Service. BurnerProxy is operated by <strong>Sterr Technologies OÜ</strong> (Estonian Business Register code 17591465, Tornimäe tn 5, 10145 Tallinn, Estonia); refund requests go to <SupportLink />.</p>

      <h2>1. Prepaid credit</h2>
      <p>The Service operates on prepaid wallet credit. You load credit to your account and consume it per gigabyte (GB) as you use our proxy services. Prepaid credit does not expire.</p>

      <h2>2. Refund of unused credit</h2>
      <p>You may request a refund of the <strong>unused</strong> portion of your wallet balance within <strong>fourteen (14) days</strong> of the top-up that generated it, provided that balance remains unconsumed. Approved refunds are returned to the original payment method. We reserve the right to deduct any non-recoverable payment-processing fees incurred.</p>

      <h2>3. Consumed bandwidth</h2>
      <p>Bandwidth that has already been consumed is <strong>non-refundable</strong>, as it represents a service already rendered. Consumption is metered and displayed in your account dashboard.</p>

      <h2>4. Service faults</h2>
      <p>Where a technical fault attributable to us prevented you from using a service for which you paid, you should contact support within fourteen (14) days. We will investigate in good faith and, where the fault is confirmed, credit or refund the affected amount as appropriate.</p>

      <h2>5. Fraud and abuse</h2>
      <p>We may withhold or decline refunds where we detect fraud, chargeback abuse, or a breach of our
        <NuxtLink to="/acceptable-use-policy" class="text-brand underline">Acceptable Use Policy</NuxtLink>.</p>

      <h2>6. How to request a refund</h2>
      <p>To request a refund, contact our support (<SupportLink />) from the account concerned, quoting the relevant order details. We aim to respond within three (3) business days.</p>

      <p class="text-muted">Nothing in this policy limits or excludes any non-waivable statutory rights you may have as a consumer under applicable law.</p>
    </div>
  </div>
</template>
