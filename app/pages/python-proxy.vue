<script setup lang="ts">
/** Guide: a proxy in Python. The code lives in data/samples.ts; each piece was run as printed. */
import {
  CHECKED, PY_AIOHTTP, PY_ENV, PY_FIRST, PY_HTTPX, PY_PLAYWRIGHT_CONTEXTS, PY_PLAYWRIGHT_LIGHT, PY_QUOTE, PY_RETRY, PY_SELENIUM, PY_SESSION, PY_SOCKS, PY_THREADS,
} from '~/data/samples'
import { FACTS } from '~/data/site'

const localePath = useLocalePath()
const description = 'Python proxy code that runs as printed: requests, httpx, aiohttp, Playwright and Selenium, where each one wants the login, and what it says when it fails.'
useSeoMeta({
  title: 'Python proxy: requests, Playwright, Selenium | BurnerProxy',
  description,
  ogTitle: 'Python proxy: every library wants the login somewhere else',
  ogDescription: 'requests, httpx, aiohttp, Playwright and Selenium through a proxy, with code that runs as printed.',
  ogType: 'article',
})

const contents = [
  { id: 'requests', label: 'requests in five lines' },
  { id: 'login', label: 'The login, and what goes wrong' },
  { id: 'rotation', label: 'New IP or the same one' },
  { id: 'retries', label: 'Retries and threads' },
  { id: 'httpx', label: 'httpx and aiohttp' },
  { id: 'socks5', label: 'SOCKS5' },
  { id: 'environment', label: 'One setting for the whole program' },
  { id: 'playwright', label: 'Playwright' },
  { id: 'selenium', label: 'Selenium' },
]
</script>

<template>
  <div>
    <GuideShell
      to="/python-proxy" headline="Python proxy: every library wants the login somewhere else" :description="description" :contents="contents"
      lead="requests takes it inside the address, Playwright in two fields of its own, and Chrome under Selenium not at all until you catch its question. The code below runs as printed once your line stands in place of USER, PASS, HOST and PORT."
      :checked="`run on ${CHECKED.day} with Python ${CHECKED.python}, requests ${CHECKED.requests}, httpx ${CHECKED.httpx}, aiohttp ${CHECKED.aiohttp}, Playwright ${CHECKED.playwright}, Selenium ${CHECKED.selenium} and Chrome ${CHECKED.chrome}`"
    >
      <template #title>Python proxy: every library wants the login <span class="text-brand">somewhere else</span></template>

      <section id="requests">
        <h2>Python requests proxy, in five lines</h2>
        <CodeBlock :code="PY_FIRST" title="exit_ip.py" />
        <p>
          The page answers with the IP it was asked from, so the last line prints the exit IP. Both keys matter:
          <code class="code-chip">proxies</code> goes by the scheme of the page. If the <code class="code-chip">https</code> key is
          missing, https pages are fetched directly, from your own IP, and nothing tells you.
        </p>
        <p>
          The value starts with <code class="code-chip">http://</code> under both keys. It says how to talk to the proxy, not to the
          page. Without it requests stops with <code class="code-chip">InvalidProxyURL</code>; with
          <code class="code-chip">https://</code> it waits for a handshake that never comes. Set a
          <code class="code-chip">timeout</code> every time, because requests has none of its own.
        </p>
      </section>

      <section id="login">
        <h2>Python requests proxy authentication</h2>
        <p>There is no separate argument for the proxy login. It travels inside the address, so a password with <code class="code-chip">@</code>, <code class="code-chip">:</code> or <code class="code-chip">/</code> in it has to be encoded first:</p>
        <CodeBlock :code="PY_QUOTE" title="exit_ip.py" />
        <p>
          <code class="code-chip">HTTPProxyAuth</code> looks like the proper way and is a trap. It works for http pages only. On an
          https page the login never reaches the proxy, and you get the same error as with no login at all:
        </p>
        <CodeBlock code="ProxyError: … Tunnel connection failed: 407 Proxy Authentication Required" lang="output" />
        <p>
          On an http page there is no exception. The request comes back with <code class="code-chip">r.status_code == 407</code>, and a
          script that only looks at the text saves the error page as if it were data.
          <NuxtLink :to="localePath('/407-proxy-authentication-required')">Every cause of a 407</NuxtLink>
        </p>
      </section>

      <section id="rotation">
        <h2>Python proxy rotation is a question of connections</h2>
        <p>
          A Python proxy example that stops after one request hides the interesting part. On a rotating line the exit IP changes with
          the connection. <code class="code-chip">requests.get</code> opens one and closes it again, so three calls leave from three
          IPs. A <code class="code-chip">Session</code> keeps its connection open, so three calls leave from one:
        </p>
        <CodeBlock :code="PY_SESSION" title="exit_ip.py, continued" />
        <p>
          <code class="code-chip">trust_env = False</code> is there for a reason: a proxy in the environment of the computer wins over
          <code class="code-chip">session.proxies</code>, quietly. The switch also stops requests from reading
          <code class="code-chip">.netrc</code> and <code class="code-chip">REQUESTS_CA_BUNDLE</code>.
        </p>
        <p>
          If the IP has to stay the same for minutes instead of for one session, take a sticky entry. A residential one holds its exit
          for {{ FACTS.stickyMinMinutes }} to {{ FACTS.stickyMaxMinutes }} minutes, however many connections you open, as long as that
          home stays online.
        </p>
      </section>

      <section id="retries">
        <h2>Retries and threads</h2>
        <CodeBlock :code="PY_RETRY" title="fetch.py" />
        <p>
          The <code class="code-chip">Retry</code> class of urllib3 does this too, with one difference: it sends the request again
          through the tunnel that is already open. Four tries, one exit IP. The loop above opens a new connection each time. A 429 is the
          site asking you to slow down, so the pause comes first.
        </p>
        <CodeBlock :code="PY_THREADS" title="threads.py" />
        <p>Eight workers that call <code class="code-chip">requests.get</code> use up to eight exits at a time. Share one session between them and they share its exits as well.</p>
      </section>

      <section id="httpx">
        <h2>httpx and aiohttp</h2>
        <CodeBlock :code="PY_HTTPX" title="with_httpx.py" />
        <p>The argument is <code class="code-chip">proxy</code>, in the singular. Older samples say <code class="code-chip">proxies</code>, and current versions answer that with a <code class="code-chip">TypeError</code>.</p>
        <CodeBlock :code="PY_AIOHTTP" title="with_aiohttp.py" />
        <p>
          aiohttp takes the proxy per request, and it has no SOCKS5 of its own. Both libraries keep the tunnel open between two calls,
          but not for long: httpx lets go of it after 5 idle seconds, aiohttp after 15. The call after a longer pause leaves from a new
          exit.
        </p>
      </section>

      <section id="socks5">
        <h2>SOCKS5 in Python</h2>
        <CodeBlock :code="PY_SOCKS" title="exit_ip.py" />
        <p>Without the h your computer looks the site’s name up and only the IP goes to the proxy. For httpx the package is <code class="code-chip">httpx[socks]</code>.</p>
      </section>

      <section id="environment">
        <h2>Set proxy in Python for a whole program</h2>
        <CodeBlock :code="PY_ENV" lang="shell" title="terminal" />
        <p>requests, httpx and urllib read both variables by themselves, so the script stays as it is. aiohttp reads them only with <code class="code-chip">trust_env=True</code> on the session.</p>
      </section>

      <section id="playwright">
        <h2>Playwright proxy, Python version</h2>
        <CodeBlock :code="PY_PLAYWRIGHT_CONTEXTS" title="contexts.py" />
        <p>
          The Playwright proxy goes into <code class="code-chip">launch</code> for the whole browser, or into
          <code class="code-chip">new_context</code> for one set of cookies. Every context opens connections of its own, so on a rotating
          line it also gets an exit of its own. The login has two fields. Written into <code class="code-chip">server</code> it is not
          used, and the page runs into its timeout.
        </p>
        <p>
          A wrong login looks the same: the https page just times out. Open an http page once and you see the 407 straight away. SOCKS5
          with a login does not work in a browser. Playwright says so itself:
          <code class="code-chip code-chip-long">Browser does not support socks5 proxy authentication</code>. Use the HTTP port.
        </p>
        <h3>Spend fewer gigabytes</h3>
        <p>A browser loads everything a page asks for, and you pay by the gigabyte. If your script does not look at pictures, do not fetch them. This goes before <code class="code-chip">page.goto</code>:</p>
        <CodeBlock :code="PY_PLAYWRIGHT_LIGHT" title="contexts.py" />
      </section>

      <section id="selenium">
        <h2>Selenium proxy: Python code without a helper</h2>
        <p>
          Selenium proxy authentication is the part most samples get wrong. Chrome takes the Selenium proxy server setting,
          <code class="code-chip">--proxy-server</code>, without a login. Write one into it and every page ends in
          <code class="code-chip">ERR_NO_SUPPORTED_PROXIES</code>. Leave it out, and Chrome asks for it in a window that a headless
          browser does not have. So let Selenium answer the question:
        </p>
        <CodeBlock :code="PY_SELENIUM" title="chrome.py" />
        <ul>
          <li><code class="code-chip">enable_bidi</code> opens the channel through which Chrome asks, and the handler answers there.</li>
          <li>Open the first page with <code class="code-chip">navigate</code>. In our test a first <code class="code-chip">driver.get</code> hung until its timeout; every later one was fine.</li>
          <li>Take the handler away again. It answers every login window, and in our test it also gave the proxy login to a website that asked for a password.</li>
          <li>With a wrong login the first page ends in <code class="code-chip">ERR_TOO_MANY_RETRIES</code>.</li>
          <li><code class="code-chip">--disable-component-update</code> is about your bill: without it Chrome fetches parts of itself through the proxy. Playwright sets the same switch for you.</li>
        </ul>
        <p>
          If your Selenium is older, or another program has the same problem, a small forwarder on your own computer does it from the
          outside. <NuxtLink :to="localePath('/407-proxy-authentication-required#forwarder')">The forwarder, in under 40 lines</NuxtLink>
        </p>
      </section>
    </GuideShell>

    <ClosingPrompt id="start-python" :note="`crypto from $${FACTS.minCrypto}, an email, no ID`">
      Four words to replace, and <em>the script runs</em>
    </ClosingPrompt>
  </div>
</template>
