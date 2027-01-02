<script setup lang="ts">
/**
 * A block of code with a copy button. Strings and comments are coloured,
 * nothing else is. The code is plain text in the page, so it can be read,
 * found and selected without any script. A terminal in both themes.
 */
type Lang = 'python' | 'js' | 'shell' | 'json' | 'output'
/** `wrap`: on a phone a long line breaks instead of running out of the box. For text to read, not for code to copy. */
const props = withDefaults(defineProps<{ code: string; lang?: Lang; title?: string; wrap?: boolean }>(), { lang: 'python', title: '', wrap: false })

const QUOTED = String.raw`"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'`
const COLOURED: Record<Lang, RegExp | null> = {
  python: new RegExp(`(${QUOTED})|(#.*)`, 'g'),
  js: new RegExp(`(${QUOTED})|(//.*)`, 'g'),
  shell: new RegExp(`('[^']*'|"[^"\\n]*")|((?:^|[ \\t])#.*)`, 'gm'),
  json: new RegExp(`(${QUOTED})`, 'g'),
  output: null,
}
const parts = computed(() => {
  const pattern = COLOURED[props.lang]
  if (!pattern) return [{ text: props.code, kind: '' }]
  const out: Array<{ text: string; kind: string }> = []
  let from = 0
  for (const m of props.code.matchAll(pattern)) {
    if (m.index > from) out.push({ text: props.code.slice(from, m.index), kind: '' })
    out.push({ text: m[0], kind: m[1] ? 'cb-string' : 'cb-comment' })
    from = m.index + m[0].length
  }
  if (from < props.code.length) out.push({ text: props.code.slice(from), kind: '' })
  return out
})

const label = ref('Copy')
let timer: ReturnType<typeof setTimeout> | undefined
async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    label.value = 'Copied'
  } catch {
    label.value = 'Select and copy'
  }
  clearTimeout(timer)
  timer = setTimeout(() => { label.value = 'Copy' }, 1600)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <figure class="cb">
    <figcaption v-if="props.title || props.lang !== 'output'" class="cb-top">
      <span>{{ props.title }}</span>
      <button v-if="props.lang !== 'output'" type="button" class="cb-copy" :aria-label="props.title ? `Copy: ${props.title}` : 'Copy the code'" @click="copy">
        <span aria-live="polite">{{ label }}</span>
      </button>
    </figcaption>
    <pre class="cb-code" :class="{ 'cb-output': props.lang === 'output', 'cb-wrap': props.wrap }" tabindex="0"><code><template v-for="(p, i) in parts" :key="i"><span v-if="p.kind" :class="p.kind">{{ p.text }}</span><template v-else>{{ p.text }}</template></template></code></pre>
  </figure>
</template>

<style scoped>
.cb { min-width: 0; border: 1px solid #3A312A; border-radius: 16px; background: #0D0A08; color: #F1EFEB; overflow: hidden; }
.cb-top {
  display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; padding: 6px 8px 6px 18px;
  border-bottom: 1px solid #3A312A; font-family: var(--f-mono); font-size: 15px; line-height: 1.4; color: #A79F97;
}
.cb-copy {
  flex-shrink: 0; min-height: 36px; padding: 4px 12px; border: 2px solid #5F5045; border-radius: 10px;
  font-size: 15px; font-weight: 600; color: #F1EFEB; transition: border-color 0.15s ease, color 0.15s ease;
}
.cb-copy:hover { border-color: #FFB01F; color: #FFB01F; }
/* The glow at the right edge says that a line goes on. The first gradient is
   the colour of the box, sits at the end of the longest line and covers it. */
.cb-code {
  margin: 0; padding: 16px 18px 18px; overflow-x: auto; tab-size: 4;
  background:
    linear-gradient(to left, #0D0A08 45%, rgb(13 10 8 / 0)) right / 44px 100% no-repeat local,
    linear-gradient(to left, rgb(255 100 18 / 0.2), rgb(255 100 18 / 0)) right / 20px 100% no-repeat scroll;
  font-family: var(--f-mono); font-size: 16px; font-weight: 500; line-height: 1.6;
}
.cb-code code { font: inherit; }
.cb-output { color: #DCD5CC; }
@media (max-width: 639px) { .cb-wrap { white-space: pre-wrap; overflow-wrap: anywhere; } }
.cb-string { color: #FFB01F; }
.cb-comment { color: #A79F97; }
.cb-code:focus-visible { outline: 2px solid #FFB01F; outline-offset: -2px; }
</style>
