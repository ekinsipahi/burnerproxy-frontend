<script setup lang="ts">
/** Guide: error 407. What it means, how to tell a missing login from a wrong one, and the fix per tool. */
import type { Fix } from '~/components/FixList.vue'
import { CHECKED, CURL_VERBOSE, EXCHANGE, FORWARDER } from '~/data/samples'
import { FACTS } from '~/data/site'

const localePath = useLocalePath()
const description = '407 Proxy Authentication Required: the proxy got no login, or one it does not know. The error and the fix in curl, git, npm, pip, Python, Node and Chrome.'
useSeoMeta({
  title: '407 Proxy Authentication Required, fixed per tool | BurnerProxy',
  description,
  ogTitle: '407 Proxy Authentication Required: the proxy did not get your login',
  ogDescription: 'Was the login missing or wrong? One command tells you. Then the fix for curl, git, npm, pip, Python, Node and Chrome.',
  ogType: 'article',
})

const contents = [
  { id: 'meaning', label: 'What the error means' },
  { id: 'missing-or-wrong', label: 'Missing login or wrong login' },
  { id: 'causes', label: 'Why a login is refused' },
  { id: 'tools', label: 'The fix, tool by tool' },
  { id: 'forwarder', label: 'A program with no field for it' },
  { id: 'socks5', label: 'SOCKS5' },
  { id: 'no-proxy', label: 'You never set a proxy' },
  { id: 'exchange', label: 'The exchange, line by line' },
]

const numbers = [
  { code: '401', who: 'The website wants a login.', what: 'Its answer carries a WWW-Authenticate line.' },
  { code: '403', who: 'The website understood you and says no.', what: 'A login will not change that.' },
  { code: '407', who: 'The proxy wants a login.', what: 'Its answer carries a Proxy-Authenticate line. The website never saw the request.' },
]

const tools: Fix[] = [
  { tool: 'curl', says: 'curl: (56) CONNECT tunnel failed, response 407', means: 'Give the login its own flag. Then no sign in the password can break the address.', cmd: 'curl -x http://HOST:PORT -U \'USER:PASS\' https://example.com/', link: { to: '/curl-proxy', label: 'All curl flags and error codes' } },
  { tool: 'git', says: 'fatal: unable to access \'https://…\': CONNECT tunnel failed, response 407', means: 'git has a setting of its own. `--unset http.proxy` takes it away again.', cmd: 'git config --global http.proxy http://USER:PASS@HOST:PORT' },
  { tool: 'npm', says: 'npm error code E407', means: 'Two settings, one for each kind of address. npm writes them into the `.npmrc` in your home folder.', cmd: 'npm config set proxy http://USER:PASS@HOST:PORT\nnpm config set https-proxy http://USER:PASS@HOST:PORT' },
  { tool: 'pip', says: 'ERROR: Could not find a version that satisfies the requirement …', means: 'pip blames the package. The real reason is in the warnings above it: `Tunnel connection failed: 407`.', cmd: 'pip install --proxy http://USER:PASS@HOST:PORT PACKAGE\npip config set global.proxy http://USER:PASS@HOST:PORT' },
  { tool: 'wget', says: 'Proxy tunneling failed: Proxy Authentication Required', means: 'The two `-e` settings can also stand in `~/.wgetrc`.', cmd: 'wget -e use_proxy=yes -e https_proxy=http://USER:PASS@HOST:PORT https://example.com/' },
  { tool: 'apt', says: '407  Proxy Authentication Required', means: 'One line in a file of its own, for example `/etc/apt/apt.conf.d/80proxy`. The semicolon belongs to it.', cmd: 'Acquire::http::Proxy "http://USER:PASS@HOST:PORT";' },
  { tool: 'Python requests', says: 'ProxyError: … Tunnel connection failed: 407 Proxy Authentication Required', means: 'The login goes into the proxy address, under both keys. `HTTPProxyAuth` does not work for https pages.', cmd: 'url = "http://USER:PASS@HOST:PORT"\nproxies = {"http": url, "https": url}', link: { to: '/python-proxy', label: 'requests, httpx, Playwright, Selenium' } },
  { tool: 'Node', says: 'TypeError: fetch failed', means: 'With undici the 407 is well hidden. For an https page the cause only says “Request was cancelled”; try an http page and it says “Proxy Authentication Required (407)”.', cmd: 'new ProxyAgent("http://USER:PASS@HOST:PORT")' },
  { tool: 'Playwright', says: 'Timeout 30000ms exceeded', means: 'An https page simply never loads. Put the login into `username` and `password`, not into `server`.', cmd: 'proxy={"server": "http://HOST:PORT", "username": "USER", "password": "PASS"}' },
  { tool: 'Selenium', says: 'ERR_NO_SUPPORTED_PROXIES, or an empty page', means: 'Chrome takes no login in `--proxy-server`, and a headless Chrome cannot ask for one.', link: { to: '/python-proxy#selenium', label: 'The lines that answer for you' } },
  { tool: 'Chrome, by hand', says: 'a sign-in window that keeps coming back', means: 'It is the proxy asking, not the page behind it. If the window returns after you typed the login, the login is wrong.' },
]
</script>

<template>
  <div>
    <GuideShell
      to="/407-proxy-authentication-required" headline="407 Proxy Authentication Required: the proxy did not get your login" :description="description" :contents="contents"
      lead="This error comes from the proxy, not from the website, which never saw your request. Either no login was sent, or one that the proxy does not know. The two look alike and have different fixes, so find out first which one it is."
      :checked="`messages and fixes tried on ${CHECKED.day}`"
    >
      <template #title>407 Proxy Authentication Required: <span class="text-brand">the proxy did not get your login</span></template>

      <section id="meaning">
        <h2>What does “proxy authentication required” mean?</h2>
        <p>
          <strong>Proxy authentication required: meaning and cause.</strong> The proxy is up and it answered you. Before it passes
          anything on, it wants a username and a password, and it did not get a pair it knows. So the address of the proxy is right,
          your network is fine, and the website has nothing to do with it.
        </p>
        <dl class="grid gap-3 sm:grid-cols-3">
          <div v-for="n in numbers" :key="n.code" class="rounded-xl border-2 p-4" :class="n.code === '407' ? 'border-brand' : 'border-line'">
            <dt class="font-term text-3xl font-extrabold tracking-[-0.08em]" :class="n.code === '407' ? 'text-brand' : 'text-fg'">{{ n.code }}</dt>
            <dd class="mt-2 text-base leading-relaxed"><strong>{{ n.who }}</strong> {{ n.what }}</dd>
          </div>
        </dl>
      </section>

      <section id="missing-or-wrong">
        <h2>Was the login missing or wrong? Ask curl</h2>
        <CodeBlock :code="CURL_VERBOSE" lang="shell" title="terminal" />
        <ul>
          <li>If you see a line that starts with <code class="code-chip">&gt; Proxy-Authorization: Basic</code>, a login was sent. When a 407 follows, it was the wrong one.</li>
          <li>If that line is not there, no login was sent. Your tool has a different place for it, see the list below.</li>
          <li>If curl gets through and your program does not, the login is right and the program loses it on the way.</li>
        </ul>
        <p>
          The letters after <code class="code-chip">Basic</code> are the login in Base64, which anybody can read back.
          <code class="code-chip">echo VVNFUjpQQVNT | base64 -d</code> prints USER:PASS. Do that with your own line and you see at once
          whether half of the password got lost. Do not post it anywhere.
        </p>
      </section>

      <section id="causes">
        <h2>The proxy credentials are there. Why does it refuse them?</h2>
        <h3>A sign broke the address</h3>
        <p>In <code class="code-chip">http://USER:PASS@HOST:PORT</code> the signs @, : and / separate the parts. If the password contains one, write %40, %3A or %2F for it.</p>
        <h3>Somebody edited the username</h3>
        <p>A proxy username can carry settings, such as the country or the session. One part the gateway does not know makes the whole login invalid. Change settings where the line is built and copy the finished entry.</p>
        <h3>The entry belongs to something else</h3>
        <p>An old line, another provider, a colleague’s account. Your proxy username and password belong together with one host and one port, so copy all four at once. With us, look at the wallet too: a line without credit is switched off.</p>
        <h3>The proxy goes by your address</h3>
        <p>Some providers let you in by IP instead of by login, as an IP whitelist proxy. If your own address has changed since, you are out, although nothing else did. We keep no such list. The username and password work from anywhere.</p>
        <h3>The proxy speaks another language</h3>
        <p>
          Look at the <code class="code-chip">Proxy-Authenticate</code> line. <code class="code-chip">Basic</code> wants a username and a
          password. <code class="code-chip">NTLM</code> or <code class="code-chip">Negotiate</code> is a company proxy that wants your
          Windows sign-in. curl can do both, with <code class="code-chip">--proxy-ntlm</code> and
          <code class="code-chip">--proxy-negotiate</code>. Many other programs cannot.
        </p>
      </section>

      <section id="tools">
        <h2>What it looks like, and the fix, tool by tool</h2>
        <p>Take the signs in the password seriously here too: wherever the login stands inside an address, @ is %40 and : is %3A.</p>
        <FixList :rows="tools" />
      </section>

      <section id="forwarder">
        <h2>When a program has no field for the login</h2>
        <p>
          Some programs take a host and a port and nothing else. Then let something small stand in between: it listens on your own
          computer, takes the requests without a login and passes them on with one. Python alone is enough for that:
        </p>
        <CodeBlock :code="FORWARDER" title="forward.py" />
        <p>
          We ran it with Chrome {{ CHECKED.chrome }}, http and https pages. It listens on 127.0.0.1 only, so other computers in your network
          cannot use your line through it. Stop it when you are done.
        </p>
      </section>

      <section id="socks5">
        <h2>SOCKS5 proxy authentication has no 407</h2>
        <p>
          The number belongs to HTTP. A SOCKS5 proxy says no in its own way. curl prints
          <code class="code-chip code-chip-long">User was rejected by the SOCKS5 server</code>, requests prints
          <code class="code-chip">SOCKS5 authentication failed</code>. The causes are the ones above, plus one: Chrome and the browsers
          built on it cannot send a login to a SOCKS5 proxy at all. Give them the HTTP port.
        </p>
      </section>

      <section id="no-proxy">
        <h2>You never set a proxy and still get a 407</h2>
        <p>Then somebody else did: an office, a school, or a program that wrote itself into the settings. Places to look:</p>
        <ul>
          <li>Terminal: <code class="code-chip">env | grep -i proxy</code></li>
          <li>Windows: Settings, Network and internet, Proxy</li>
          <li>macOS: System Settings, Network, your connection, Details, Proxies</li>
        </ul>
        <p>On an office network ask the people who run it for the login. On your own computer, switch the entry off if you do not know what put it there.</p>
      </section>

      <section id="exchange">
        <h2>Proxy authentication, line by line</h2>
        <CodeBlock :code="EXCHANGE" lang="output" title="what goes over the wire for an https page" />
        <p>
          The first try carries no login. The proxy answers 407 and names what it accepts. The second try carries the login, the proxy
          says 200, and from here on it only passes encrypted bytes along. curl sends the login with the first try. Browsers wait to be
          asked, which is why a browser without somebody to ask gets stuck.
        </p>
        <p>The login stands in the request to the proxy only. For an https page, the website does not get to see it.</p>
      </section>
    </GuideShell>

    <ClosingPrompt id="start-407" :note="`crypto from $${FACTS.minCrypto}, an email, no ID`">
      One host, one port, <em>one login that works</em>
    </ClosingPrompt>
  </div>
</template>
