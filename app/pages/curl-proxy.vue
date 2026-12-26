<script setup lang="ts">
/** Guide: curl through a proxy. The commands live in data/samples.ts; each one was run as printed. */
import type { Fix } from '~/components/FixList.vue'
import { CHECKED, CURL_CHECK, CURL_ENV, CURL_EXITS, CURL_FILE, CURL_FILE_USE, CURL_FIRST, CURL_LOGIN, CURL_LOOP, CURL_SOCKS } from '~/data/samples'
import { FACTS } from '~/data/site'

const localePath = useLocalePath()
const description = 'How to send curl through a proxy: the -x flag, a login with odd signs, SOCKS5 and who looks the name up, settings from a file, and what each error code means.'
useSeoMeta({
  title: 'curl proxy: the flags that matter and what breaks | BurnerProxy',
  description,
  ogTitle: 'curl proxy: one flag, one login, and what breaks',
  ogDescription: 'The -x flag, logins, SOCKS5, settings from a file and what each error means, with commands that run as printed.',
  ogType: 'article',
})

const contents = [
  { id: 'short', label: 'The one-line version' },
  { id: 'login', label: 'Logins and odd signs' },
  { id: 'socks5', label: 'SOCKS5' },
  { id: 'settings', label: 'From a file or the environment' },
  { id: 'exits', label: 'New IP or the same one' },
  { id: 'errors', label: 'What curl prints when it fails' },
  { id: 'windows', label: 'On Windows' },
]

const errors: Fix[] = [
  { says: 'curl: (56) CONNECT tunnel failed, response 407', means: 'The proxy got no login, or one it does not know.', link: { to: '/407-proxy-authentication-required', label: 'How to tell which of the two' } },
  { says: 'curl: (5) Unsupported proxy syntax', means: 'A sign in the password cut the address in two. Encode it, or move the login to `-U`.' },
  { says: 'curl: (5) Could not resolve proxy', means: 'The host name of the proxy is misspelled, or your DNS does not know it.' },
  { says: 'curl: (7) Failed to connect to …', means: 'The name is right and nothing answers on that port. Check the port first, then the firewall on your side.' },
  { says: 'curl: (28) … timed out', means: 'Often the wrong word in front of the address: `https://` or `socks5://` on a port that speaks HTTP. curl then waits for an answer that never comes.' },
  { says: 'curl: (56) Proxy CONNECT aborted', means: 'The other way round: `http://` on a SOCKS5 port.' },
  { says: 'curl: (97) User was rejected by the SOCKS5 server', means: 'The SOCKS5 login is wrong. “No authentication method was acceptable” means that none was sent.' },
  { says: 'curl: (97) Could not resolve host', means: 'With `socks5://` your own computer looks the name up, and it could not. Write `socks5h://`.' },
  { says: '(nothing at all)', means: '`-s` hides the errors together with the progress bar. Write `-sS` in scripts.' },
  { says: 'A page that says 407, and exit code 0', means: 'For a plain http address the proxy’s refusal arrives as if it were the page. `-f` turns it into exit code 22.' },
]
</script>

<template>
  <div>
    <GuideShell
      to="/curl-proxy" headline="curl proxy: one flag, one login, and what breaks" :description="description" :contents="contents"
      lead="Everything it takes to send curl through a proxy, in the order you will need it. Put your own line in place of USER, PASS, HOST and PORT, and the commands work as they stand."
      :checked="`every command run on ${CHECKED.day} with curl ${CHECKED.curl}`"
    >
      <template #title>curl proxy: one flag, one login, <span class="text-brand">and what breaks</span></template>
      <template #aside><ExitDemo /></template>

      <section id="short">
        <h2>The one-line version</h2>
        <CodeBlock :code="CURL_FIRST" lang="shell" title="terminal" />
        <p>
          <code class="code-chip">-x</code> names the proxy, the address after it is the page you want. This page answers with the
          IP it was asked from, so what you see is the exit IP and not yours. Four things make up a curl proxy: username, password,
          host and port. The long name of the flag is <code class="code-chip">--proxy</code>.
        </p>
        <p>
          The proxy address starts with <code class="code-chip">http://</code> even when the page is https. That word says how curl
          talks to the proxy, not to the site. For an https page curl asks the proxy for a tunnel and the encryption runs through it,
          end to end. Leave the word out and curl assumes <code class="code-chip">http://</code> by itself.
        </p>
      </section>

      <section id="login">
        <h2>curl proxy authentication, and passwords with odd signs</h2>
        <CodeBlock :code="CURL_LOGIN" lang="shell" title="terminal" />
        <p>
          Inside the address, <code class="code-chip">@</code>, <code class="code-chip">:</code> and <code class="code-chip">/</code>
          already have a job, so a password that contains one has to be encoded: @ becomes %40, : becomes %3A, / becomes %2F. Forget
          it for @ or /, and curl takes a piece of the password for the host or the port.
        </p>
        <p>
          <code class="code-chip">-U</code> takes every sign as it is. The single quotes keep the shell away from
          <code class="code-chip">$</code>. Mind the size of the letter: <code class="code-chip">-u</code> is the login for the
          website, <code class="code-chip">-U</code> the one for the proxy.
        </p>
      </section>

      <section id="socks5">
        <h2>curl SOCKS5 proxy: who looks the name up</h2>
        <CodeBlock :code="CURL_SOCKS" lang="shell" title="terminal" />
        <p>
          One letter decides. With <code class="code-chip">socks5h://</code> the proxy turns the site’s name into an address, so your
          own DNS never hears about it. With <code class="code-chip">socks5://</code> your computer does that first and hands the
          proxy a bare IP.
        </p>
        <p>
          HTTP and SOCKS5 are two different conversations. Use an entry that was built for SOCKS5. On residential and mobile lines it
          has a port of its own, and the HTTP port does not answer to SOCKS5. On a datacenter line one port takes both.
        </p>
      </section>

      <section id="settings">
        <h2>Make curl use proxy settings from a file or the environment</h2>
        <h3>From a file</h3>
        <p>On a computer you share, a login on the command line can end up in the shell history and in the list of running programs. A file that only you can read does not.</p>
        <CodeBlock :code="CURL_FILE" lang="shell" title="proxy.curlrc" />
        <CodeBlock :code="CURL_FILE_USE" lang="shell" title="terminal" />
        <h3>From the environment</h3>
        <CodeBlock :code="CURL_ENV" lang="shell" title="terminal" />
        <p>
          Write <code class="code-chip">http_proxy</code> in small letters. curl ignores <code class="code-chip">HTTP_PROXY</code> in
          capitals, while the other names work either way. What stands in <code class="code-chip">no_proxy</code> goes out directly.
          For one command without the proxy, add <code class="code-chip">--noproxy '*'</code>.
        </p>
      </section>

      <section id="exits">
        <h2>New IP or the same one: count the connections</h2>
        <p>On a rotating line the exit IP belongs to the connection, not to the request. curl opens one connection per command and site, so this is what decides:</p>
        <CodeBlock :code="CURL_EXITS" lang="shell" title="terminal" />
        <p>
          The second one needs <code class="code-chip">--http1.1</code>. Most sites speak HTTP/2 today, where curl ignores the wish to
          close and stays in its tunnel. The plain way to get a new exit each time is a new command each time:
        </p>
        <CodeBlock :code="CURL_LOOP" lang="shell" title="five_exits.sh" />
        <p>
          <code class="code-chip">--retry</code> stays inside the same command. As long as the tunnel stands, every retry goes through
          it and comes from the same IP. If the next try should leave from somewhere else, put the loop around curl. To hold one IP over
          several commands, take a sticky entry: on a residential line it keeps its exit for {{ FACTS.stickyMinMinutes }} to {{ FACTS.stickyMaxMinutes }} minutes.
          <NuxtLink :to="localePath('/how-it-works')">Rotating and sticky, side by side</NuxtLink>
        </p>
      </section>

      <section id="errors">
        <h2>What curl prints when it goes wrong</h2>
        <FixList :rows="errors" />
        <h3>One line for a monitoring script</h3>
        <CodeBlock :code="CURL_CHECK" lang="shell" title="terminal" />
        <p>
          It prints something like <code class="code-chip">site 200, proxy 200, 0.8s</code>. With a wrong login the same line reads
          <code class="code-chip">site 000, proxy 407</code>, which tells you at a glance which of the two said no.
        </p>
      </section>

      <section id="windows">
        <h2>On Windows</h2>
        <p>
          In Windows PowerShell 5 the word <code class="code-chip">curl</code> is another name for
          <code class="code-chip">Invoke-WebRequest</code>, which knows none of these flags. Type
          <code class="code-chip">curl.exe</code> to get the real one. In the old command prompt, use double quotes where this page has
          single ones.
        </p>
      </section>
    </GuideShell>

    <ClosingPrompt id="start-curl" :note="`crypto from $${FACTS.minCrypto}, an email, no ID`">
      Swap USER and PASS for <em>your own line</em>
    </ClosingPrompt>
  </div>
</template>
