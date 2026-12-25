<script setup lang="ts">
/**
 * Error messages and what to do about them, one row each: what the tool says
 * on the left, what it means and the fix on the right. `tool` names the tool
 * when the list goes through several of them; `cmd` is a command to copy.
 */
export interface Fix { says: string; means: string; cmd?: string; tool?: string; link?: { to: string; label: string } }
defineProps<{ rows: Fix[] }>()
const localePath = useLocalePath()
</script>

<template>
  <dl class="fixes">
    <div v-for="r in rows" :key="(r.tool || '') + r.says" class="fix">
      <dt>
        <span v-if="r.tool" class="tool">{{ r.tool }}</span>
        <code class="says">{{ r.says }}</code>
      </dt>
      <dd>
        <p><InlineCode :text="r.means" /> <NuxtLink v-if="r.link" :to="localePath(r.link.to)">{{ r.link.label }}</NuxtLink></p>
        <pre v-if="r.cmd" class="cmd"><code><template v-for="(w, i) in r.cmd.split(/(\s+)/)" :key="i"><span v-if="i % 2 === 0" class="word">{{ w }}</span><template v-else>{{ w }}</template></template></code></pre>
      </dd>
    </div>
  </dl>
</template>

<style scoped>
.fixes { margin: 1.5rem 0; border-top: 2px solid rgb(var(--c-line)); }
.fix { display: grid; gap: 0.6rem 2rem; padding: 1.15rem 0; border-bottom: 2px solid rgb(var(--c-line)); }
.fix > * { min-width: 0; margin: 0; }
.tool { display: block; margin-bottom: 0.35rem; font: 700 16px/1.4 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.045em; color: rgb(var(--c-fg)); }
.says { display: block; font: 500 13.5px/1.6 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.04em; color: rgb(var(--c-brand)); overflow-wrap: anywhere; }
.fix p { margin: 0; }
/* A long command wraps between its words, never inside an option or an address. */
.cmd {
  margin: 0.7rem 0 0; padding: 0.75rem 0.9rem; white-space: pre-wrap; border-radius: 8px; background: #171410; color: #EFE8D8;
  font: 500 13px/1.7 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.04em;
}
.cmd code { font: inherit; }
.word { display: inline-block; max-width: 100%; white-space: pre-wrap; overflow-wrap: anywhere; }
/* On a phone the longest words, an option with its address, still fit one line. */
@media (max-width: 479px) { .cmd { font-size: 12px; letter-spacing: -0.05em; } }
@media (min-width: 768px) { .fix { grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); } }
</style>
