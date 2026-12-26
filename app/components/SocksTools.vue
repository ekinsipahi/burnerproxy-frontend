<script setup lang="ts">
/**
 * Which tools take a SOCKS5 address with a username and a password in it. Each row was
 * tried on the day in CHECKED_POOLS against a test proxy that asks for a login; the
 * quoted lines are what the tool printed.
 */
const ENTRY = 'socks5h://USER:PASS@HOST:PORT'
const TOOLS: Array<{ tool: string; version: string; takes: 'yes' | 'package' | 'no'; how: string }> = [
  { tool: 'curl', version: '8.5', takes: 'yes', how: `\`curl -x ${ENTRY} https://ifconfig.me/ip\`` },
  { tool: 'git', version: '2.43', takes: 'yes', how: `\`git -c http.proxy=${ENTRY} clone\`, for repositories with an https address.` },
  { tool: 'npm', version: '10.9', takes: 'yes', how: `\`npm install --https-proxy=${ENTRY}\`` },
  { tool: 'Go, net/http', version: '1.23', takes: 'yes', how: 'Hand `http.ProxyURL` an address that starts with `socks5://`.' },
  { tool: 'Node, undici', version: '8.14', takes: 'yes', how: 'Still experimental, and Node says so in a warning: `new ProxyAgent("socks5://USER:PASS@HOST:PORT")`' },
  { tool: 'Python requests', version: '2.34', takes: 'package', how: '`pip install "requests[socks]"`, then the address goes into `proxies` as usual.' },
  { tool: 'httpx', version: '0.29', takes: 'package', how: '`pip install "httpx[socks]"`, then `proxy=` takes it.' },
  { tool: 'aiohttp', version: '3.14', takes: 'package', how: '`pip install aiohttp-socks` and its `ProxyConnector`. Alone, aiohttp speaks HTTP to the port and loses the connection.' },
  { tool: 'Chromium, Playwright', version: '1.62', takes: 'no', how: 'It says "Browser does not support socks5 proxy authentication". Give it the HTTP entry.' },
  { tool: 'wget', version: '1.21', takes: 'no', how: 'It says "Unsupported scheme". Give it the HTTP entry.' },
]
const SAID = { yes: 'as it is', package: 'one package', no: 'no' }
</script>

<template>
  <dl class="tools">
    <div v-for="t in TOOLS" :key="t.tool" class="tool">
      <dt><b>{{ t.tool }}</b> <small>{{ t.version }}</small></dt>
      <dd class="takes" :class="t.takes">{{ SAID[t.takes] }}</dd>
      <dd class="how"><MoneyText :text="t.how" /></dd>
    </div>
  </dl>
</template>

<style scoped>
.tools { border-top: 2px solid rgb(var(--c-line)); }
.tool { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0.4rem 1.25rem; align-items: baseline; padding: 1rem 0; border-bottom: 2px solid rgb(var(--c-line)); }
.tool dt { font: 700 16px/1.4 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.05em; }
.tool small { font: 500 14px/1.4 Geist, sans-serif; letter-spacing: 0; color: rgb(var(--c-muted)); }
.takes { padding: 2px 9px 3px; border: 2px solid currentColor; border-radius: 7px; font: 700 13px/1.4 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.04em; white-space: nowrap; }
.yes { border-color: #FFB000; background: #FFB000; color: #0E0C09; }
.package { color: rgb(var(--c-brand)); }
.no { color: rgb(var(--c-muted)); }
.how { grid-column: 1 / -1; min-width: 0; font-size: 16.5px; color: rgb(var(--c-soft)); }
/* so that an entry fits on one line of a phone */
@media (max-width: 479px) { .how :deep(.code-chip) { font-size: 12px; } }
@media (min-width: 900px) {
  .tool { grid-template-columns: 15.5rem 8.5rem minmax(0, 1fr); }
  .takes { justify-self: start; }
  .how { grid-column: auto; }
}
</style>
