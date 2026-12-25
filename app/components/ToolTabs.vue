<script setup lang="ts">
/**
 * The same small job in five tools: ask a page for the exit IP. One tab each,
 * with the one thing worth knowing and the way to the guide that has the rest.
 * Every panel is in the page's HTML; the tabs only decide which one is seen.
 */
import { CURL_HOME, NODE_UNDICI, PY_HOME, PY_PLAYWRIGHT, PY_SELENIUM_HOME } from '~/data/samples'

const localePath = useLocalePath()
const TOOLS = [
  { key: 'requests', tab: 'Python requests', file: 'three_exits.py', lang: 'python', code: PY_HOME },
  { key: 'curl', tab: 'curl', file: 'terminal', lang: 'shell', code: CURL_HOME },
  { key: 'playwright', tab: 'Playwright', file: 'page.py', lang: 'python', code: PY_PLAYWRIGHT },
  { key: 'selenium', tab: 'Selenium', file: 'chrome.py', lang: 'python', code: PY_SELENIUM_HOME },
  { key: 'node', tab: 'Node fetch', file: 'fetch.mjs', lang: 'js', code: NODE_UNDICI },
] as const
const picked = ref(0)
const tabs = useTemplateRef<HTMLButtonElement[]>('tabs')

/** Left and right walk through the tabs, as the keyboard does in any tab list. */
function onKey(e: KeyboardEvent) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
  if (!step) return
  e.preventDefault()
  picked.value = (picked.value + step + TOOLS.length) % TOOLS.length
  tabs.value?.[picked.value]?.focus()
}
</script>

<template>
  <div class="grid gap-4">
    <div class="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Code samples" @keydown="onKey">
      <button
        v-for="(t, i) in TOOLS" :id="`tool-${t.key}`" :key="t.key" ref="tabs" type="button" role="tab"
        :aria-selected="picked === i" :aria-controls="`panel-${t.key}`" :tabindex="picked === i ? 0 : -1"
        class="min-h-[46px] shrink-0 whitespace-nowrap rounded-lg border-2 px-4 font-term text-sm font-semibold tracking-[-0.04em] transition"
        :class="picked === i ? 'border-term-amber bg-term-amber text-term-bg' : 'border-line bg-bg text-soft hover:border-brand hover:text-fg'"
        @click="picked = i"
      >{{ t.tab }}</button>
    </div>
    <div
      v-for="(t, i) in TOOLS" v-show="picked === i" :id="`panel-${t.key}`" :key="t.key" role="tabpanel" :aria-labelledby="`tool-${t.key}`"
      class="grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10"
    >
      <CodeBlock :code="t.code" :lang="t.lang" :title="t.file" />
      <div class="prose-site text-[17px] lg:pt-3">
        <template v-if="t.key === 'requests'">
          <p>Use <code class="code-chip">requests.get</code>, not a <code class="code-chip">Session</code>, when you want a new IP each time. A session keeps its HTTPS tunnel open, and an open tunnel keeps its exit.</p>
          <p><NuxtLink :to="localePath('/python-proxy')">Python through a proxy: logins, retries, threads</NuxtLink></p>
        </template>
        <template v-else-if="t.key === 'curl'">
          <p>Every command is a connection of its own. Two pages of the same site in one command share a tunnel, so they share an exit IP too.</p>
          <p><NuxtLink :to="localePath('/curl-proxy')">curl through a proxy: flags, SOCKS5, error codes</NuxtLink></p>
        </template>
        <template v-else-if="t.key === 'playwright'">
          <p>A browser opens a tunnel for every site it talks to, sometimes several for one. On a rotating line each of them is another IP. For anything with a login, take an entry with a hold time. Then every tunnel leaves from the same place.</p>
          <p><NuxtLink :to="localePath('/python-proxy#playwright')">One exit IP per browser context</NuxtLink></p>
        </template>
        <template v-else-if="t.key === 'selenium'">
          <p>Chrome takes no login in its proxy setting. Selenium hands it over when the proxy asks, and the first page has to be opened with <code class="code-chip">navigate</code>. After that, <code class="code-chip">driver.get</code> works as always.</p>
          <p><NuxtLink :to="localePath('/python-proxy#selenium')">Why Chrome needs the extra lines</NuxtLink></p>
        </template>
        <template v-else>
          <p>For a Node fetch proxy, import <code class="code-chip">fetch</code> from undici together with the agent. The one built into Node 22 does not accept the package’s agent and answers “fetch failed”.</p>
          <p>One agent keeps its connections open. Make a new one when you want a new exit.</p>
        </template>
      </div>
    </div>
  </div>
</template>
