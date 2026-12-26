<script setup lang="ts">
const localePath = useLocalePath()

useSeoMeta({
  title: 'Refunds: getting money back out of the wallet | BurnerProxy',
  description: 'You can ask for unused credit back up to 14 days after a top-up. Used gigabytes stay used. What counts, what is taken off, and how to ask.',
  ogTitle: 'BurnerProxy refund policy',
  ogDescription: 'You can ask for unused credit back up to 14 days after a top-up. Used gigabytes stay used.',
  ogType: 'article',
})
</script>

<template>
  <LegalShell
    to="/refund-policy" headline="Refund policy"
    lead="Credit you have not used can go back to you for 14 days after the top-up. Gigabytes that went through a line cannot."
  >
    <section>
      <h2>What can go back</h2>
      <p>
        Credit that is still in your wallet, if you ask <strong>within 14 days</strong> of the top-up it came from. The money returns by
        the method you paid with. What the payment company keeps of the payment and does not give back to us may be taken off.
      </p>
      <p>
        The extra credit of a first top-up belongs to that payment and leaves with it. If the whole payment goes back, a lower rate
        that came with it ends too.
      </p>
      <p>Credit does not expire, so nothing forces you to decide early. After the 14 days it stays in the wallet for you to use.</p>
    </section>

    <section>
      <h2>What cannot</h2>
      <p>
        Gigabytes you have used: that traffic has been carried. The dashboard shows how much it was, per line and day.
      </p>
    </section>

    <section>
      <h2>When the fault was ours</h2>
      <p>
        If something broke on our side and kept you from using what you paid for, tell us before 14 days have passed. We check it in
        good faith, and if the fault was ours, you get the amount back as credit or as a refund.
      </p>
    </section>

    <section>
      <h2>When we say no</h2>
      <p>
        We can hold back or refuse a refund in a case of fraud or chargeback abuse, or when the account broke the
        <NuxtLink :to="localePath('/acceptable-use-policy')">acceptable use policy</NuxtLink>.
      </p>
    </section>

    <section>
      <h2>How to ask</h2>
      <p>
        Write from the account that holds the credit, and name the top-up: its date, the amount, coins or card. This is where to
        write: <SupportLink />. We aim to answer within three business days.
      </p>
    </section>

    <section>
      <h2>The law where you live</h2>
      <p>
        If it gives you more as a consumer than this page does, and does not allow a contract to change that, it counts and this page
        does not. This policy belongs to the <NuxtLink :to="localePath('/terms-of-service')">terms of service</NuxtLink>, and the company
        behind both is named at the bottom of your dashboard.
      </p>
    </section>
  </LegalShell>
</template>
