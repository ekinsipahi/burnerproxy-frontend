<script setup lang="ts">
/**
 * The long version of /what-we-keep. Every item here was looked up in the code
 * of the site and of the API. If either starts to store or pass on something
 * new, it belongs here, on /what-we-keep and in KEPT (data/site.ts) that day.
 */
const localePath = useLocalePath()
const { installed: analytics, recall } = useVisitMeter()

useSeoMeta({
  title: 'Privacy policy: every record, and why it exists | BurnerProxy',
  description: 'What an account at BurnerProxy leaves with us, what it does not, who else gets to see it, how long it stays, and how to get a copy or have it erased.',
  ogTitle: 'BurnerProxy privacy policy',
  ogDescription: 'What is stored, why, who else sees it, how long it stays, and what you can ask for.',
  ogType: 'article',
})
</script>

<template>
  <LegalShell
    to="/privacy-policy" headline="Privacy policy"
    lead="The short version is the page “What we keep”. This is the long one: every record, the reason for it, who else gets to see it, how long it stays, and what you can ask us to do with it."
  >
    <section>
      <h2>Who is responsible</h2>
      <p>
        The company that operates BurnerProxy. Its name, its registration and its address go to anyone who asks for them: <SupportLink />.
        In the language of data protection law it is the controller. On this page it is “we”.
      </p>
    </section>

    <section>
      <h2>What is stored</h2>
      <ul>
        <li>
          <strong>The account.</strong> Your email address, your password as a hash, a display name if you set one, the language you use.
          The Google button adds three things that come from Google: your name, the ID it has for you and the address of your profile
          picture. They stay with the account. If another customer sent you, we note who it was.
        </li>
        <li>
          <strong>Payments.</strong> The balance and every movement on it. For each top-up the amount, the coin or the card, the date,
          the status and what the payment company reported about it. A card top-up also keeps the IP it was started from. If a card is
          refused, we keep a code that stands for that card, the IP and the email, against people who try out stolen cards. The card
          number itself never reaches us.
        </li>
        <li>
          <strong>Lines.</strong> Their names, logins and settings, the lists you saved, and a total of gigabytes per line and day. An
          API key is stored as a hash, with the time it was last used. If you resell, the names and lines of your own customers as you
          entered them.
        </li>
        <li>
          <strong>Three IP addresses, each with its time.</strong> The one you signed up from, the one you last signed in from, and the
          one that last used the dashboard.
        </li>
        <li><strong>What you write to us.</strong> Tickets, and the chat in the dashboard.</li>
        <li>
          <strong>How you found us,</strong> if it was an advert or a tagged link: the tags, the page you landed on and the site before
          it, once, when you sign up. The advert’s click number is added only where we may count visits without asking, and only if you
          did not say no.
        </li>
      </ul>
    </section>

    <section>
      <h2>What is not stored</h2>
      <p>
        The sites you open through a line, what you send there, and what comes back. We do not look into that traffic and we keep no
        list of where it went. Nobody can buy or rent your data from us either.
      </p>
    </section>

    <section>
      <h2>Why we need it, and what the law calls that</h2>
      <ul>
        <li><strong>To run your account,</strong> count gigabytes, take payments and answer you: the contract with you.</li>
        <li><strong>To notice stolen accounts, stolen cards and abuse,</strong> and to keep the service up: our legitimate interest in that.</li>
        <li><strong>To keep books and to answer authorities:</strong> the law, which orders us to.</li>
        <li><strong>To count visits where we have to ask first:</strong> your consent. You can take it back at any time.</li>
        <li>
          <strong>To send you an offer by email now and then:</strong> our legitimate interest in selling what we make. Every one of them
          has a link that ends them. Mail about the account itself, such as a new password, still comes.
        </li>
      </ul>
    </section>

    <section>
      <h2>Who else gets to see it</h2>
      <ul>
        <li>
          <strong>The payment companies.</strong> Stripe for cards, NOWPayments for crypto. You pay on their pages, they get what the
          payment needs, and for their part their own privacy policies count.
        </li>
        <li>
          <strong>The networks that carry the lines.</strong> They see the IP you connect from and the address each connection goes to.
          A line can be filed there under your email address or a name made from it.
        </li>
        <li>
          <strong>Companies that do a job for us,</strong> under a contract, with what that job needs: hosting, which sees the IP of every
          visit as any web server does, email delivery, the check that a person fills in the form, the counting of visits, and the
          assistant that answers the chat first, which is an AI. It gets what you write, together with a summary: balance, top-ups,
          lines and how to address you. That is your name, or else whatever stands before the @ in your email.
        </li>
        <li>
          <strong>An ad platform, if its advert brought you.</strong> It can be told that this click led to a sign-up or a top-up, and of
          what amount.
        </li>
        <li><strong>Authorities,</strong> when the law makes us.</li>
      </ul>
      <p>Some of these companies work from other countries than yours, the United States among them.</p>
    </section>

    <section>
      <h2>What stays in your browser</h2>
      <ul>
        <li>Two cookies for being signed in. They last up to 30 days.</li>
        <li>A cookie with your language, for a year.</li>
        <li>Your answer about being counted, for six months.</li>
        <li>Where you came from, if it was an advert or a tagged link. It goes after 30 days, or earlier, when you sign up.</li>
        <li>How you left your dashboard: colours, the settings of a line.</li>
      </ul>
    </section>

    <section>
      <h2>Counting visits</h2>
      <template v-if="analytics">
        <p>
          Google Analytics does the counting. It puts a random number into a cookie, and Google sees your IP, the pages you open and a few
          events: a sign-up, a sign-in, a new line, a payment that starts and one that goes through, these two with the amount. If your
          browser’s clock is set to Europe, or tells us nothing, none of this runs before you say yes. Everywhere else it runs from the
          first page until you say no.
        </p>
        <p><button type="button" class="font-semibold text-brand underline underline-offset-2" @click="recall">Change your answer</button></p>
      </template>
      <p v-else>Right now no visit counter runs on this site. When one does, this is the place that explains it, and Europe is asked first.</p>
    </section>

    <section>
      <h2>How long it stays</h2>
      <p>
        As long as the account exists. After that, payment records stay for as long as tax and accounting law wants them, and what we need
        against fraud for as long as we need it. Then they are deleted, or changed so that they no longer point to anybody. Tickets go
        together with the account. Chat messages do not: a copy stays in an archive. If you want that copy erased as well, write to us.
      </p>
    </section>

    <section>
      <h2>What you can ask for</h2>
      <p>
        A copy of your data, a correction, a move to another service, or its deletion. You can object to a use, or have it limited. Which
        of these you are entitled to depends on the law where you live. Ask from the account itself, so that we know it is you. If our
        answer does not satisfy you, the data protection authority of your country takes complaints.
      </p>
      <p>This is where to write: <SupportLink />. The short version of this page is <NuxtLink :to="localePath('/what-we-keep')">What we keep</NuxtLink>.</p>
    </section>
  </LegalShell>
</template>
