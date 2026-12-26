<script setup lang="ts">
import { FACTS } from '~/data/site'

const localePath = useLocalePath()

useSeoMeta({
  title: 'Terms of service: the contract in plain words | BurnerProxy',
  description: 'The contract behind a BurnerProxy account: who it is with, what you pay for, what you may not do, how far our liability goes, and how either side ends it.',
  ogTitle: 'BurnerProxy terms of service',
  ogDescription: 'The contract between you and BurnerProxy, in plain words.',
  ogType: 'article',
})
</script>

<template>
  <LegalShell
    to="/terms-of-service" headline="Terms of service"
    lead="You load a wallet, we carry your traffic, and you answer for what you do with it. The rest of this page is the same thing with the details a contract needs."
  >
    <section>
      <h2>1. Who the contract is between</h2>
      <p>
        These terms are a contract between you and the company that operates BurnerProxy. Whoever wants its name, its registration and
        its address before signing up, or after, gets them on request: <SupportLink />. “We” is that company, “you” is whoever opens the
        account.
      </p>
      <p>
        Three more pages belong to the contract: the <NuxtLink :to="localePath('/privacy-policy')">privacy policy</NuxtLink>, the
        <NuxtLink :to="localePath('/refund-policy')">refund policy</NuxtLink> and the
        <NuxtLink :to="localePath('/acceptable-use-policy')">acceptable use policy</NuxtLink>. By opening an account or using a line
        you accept all four. If you do not want to, do not use the service.
      </p>
    </section>

    <section>
      <h2>2. What you get</h2>
      <p>
        Residential, mobile and datacenter proxy lines, paid in advance, counted by the gigabyte, for lawful work. The login of a line
        is yours. The exit IPs behind it are shared with other customers.
      </p>
    </section>

    <section>
      <h2>3. Your account</h2>
      <p>
        You are at least 18 and allowed to sign a contract, and your use of the service breaks no law and no sanctions rule that
        applies to you or to us.
      </p>
      <p>
        Your password, the logins of your lines and your API keys are yours to guard. Whatever happens through the account counts as
        done by you, and that includes the things somebody else does with a login that got out. If one did, change it and tell us.
      </p>
    </section>

    <section>
      <h2>4. Credit and prices</h2>
      <p>
        You load credit into a wallet, and every gigabyte takes its price out of it, at the rate your dashboard shows at that moment.
        The smallest top-up is ${{ FACTS.minCrypto }} in crypto and ${{ FACTS.minCard }} by card. Credit does not expire.
      </p>
      <p>
        Prices are in US dollars and do not contain taxes or duties. If your country adds any, they are yours to pay. Stripe handles
        cards and NOWPayments handles crypto, and the terms of the one you use apply to the payment as well.
      </p>
    </section>

    <section>
      <h2>5. What an account may not do</h2>
      <p>
        That list is the <NuxtLink :to="localePath('/acceptable-use-policy')">acceptable use policy</NuxtLink>. When there are good
        grounds to think that it was broken, or that the law was, we may suspend or close the account, also without a warning first.
        Gigabytes it has already used are not paid back.
      </p>
    </section>

    <section>
      <h2>6. Money back</h2>
      <p>
        Used gigabytes are not refunded. Unused credit can be, on the conditions of the
        <NuxtLink :to="localePath('/refund-policy')">refund policy</NuxtLink>, and no other page or message changes them.
      </p>
    </section>

    <section>
      <h2>7. What we do not promise</h2>
      <p>
        We work to keep the lines up. We do not promise that they are never interrupted, never slow, free of errors or safe against
        everything. The service comes “as is” and “as available”, and as far as the law allows we give no warranty of any other kind,
        written or implied.
      </p>
      <p>The lines also cross networks that belong to others. We are not liable when one of those fails or slows down.</p>
    </section>

    <section>
      <h2>8. How far our liability goes</h2>
      <p>
        As far as the law allows, there is a ceiling on everything we can owe you because of the service, on any legal ground and for
        negligence too: what you paid us during the three months before the claim arose. No claim covers indirect, special, incidental,
        punitive or consequential damages, and none covers lost profit, income, data or goodwill.
      </p>
      <p>Rights that the law gives a consumer and that no contract can take away are not touched by this.</p>
    </section>

    <section>
      <h2>9. Ending it</h2>
      <p>
        You can stop whenever you like. We can limit or end your access for three reasons: the terms or the acceptable use policy were
        broken, the service needs protection, or the law requires it, be it through an authority.
      </p>
    </section>

    <section>
      <h2>10. When these terms change</h2>
      <p>
        The new version appears here with a new date at the top. If the change is a big one, we may also write to you. Whoever uses the
        service after that date has accepted the new version.
      </p>
    </section>

    <section>
      <h2>11. The last points</h2>
      <p>
        These terms and the three policies are the whole agreement about the service. Anything said or written before them no longer
        counts. Questions about them go to our support: <SupportLink />.
      </p>
    </section>
  </LegalShell>
</template>
