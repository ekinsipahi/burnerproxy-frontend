<script setup lang="ts">
/** A script that walks through a proxy list, and the same script with one address, as a diff (data/samples.ts). */
import { ROTATOR } from '~/data/samples'

const count = (mark: string) => ROTATOR.filter(line => line[0] === mark).length
const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const say = (n: number) => words[n] ?? String(n)
</script>

<template>
  <div class="term">
    <div class="term-bar"><span class="term-dots" aria-hidden="true"><span /><span /><span /></span><span>fetch.py · before and after</span></div>
    <pre class="diff" tabindex="0"><code><span v-for="([mark, line], i) in ROTATOR" :key="i" class="row" :class="{ out: mark === '-', in: mark === '+' }"><span class="mark">{{ mark }}</span><span>{{ line }}</span>
</span></code></pre>
    <div class="border-t border-term-line px-5 py-3.5 text-[13px] text-term-soft">{{ say(count('-')) }} lines out, {{ say(count('+')) }} in, and no list to buy next week</div>
  </div>
</template>

<style scoped>
/* The longest line has to fit on a phone: less indentation there, and letters that shrink with the screen */
.diff { margin: 0; padding: 12px 0; overflow-x: auto; tab-size: 2; font: 500 clamp(10.5px, 3.05vw, 12.5px)/1.85 "Martian Mono", ui-monospace, monospace; letter-spacing: -0.05em; }
@media (min-width: 480px) { .diff { tab-size: 4; } }
.diff code { display: grid; min-width: max-content; font: inherit; }
.row { display: flex; padding-inline: 9px; color: #D2C9B6; white-space: pre; }
.mark { flex: 0 0 2ch; }
@media (min-width: 480px) { .row { padding-inline: 16px; } }
.out { background: rgb(233 149 127 / 0.1); color: #E9957F; }
.in { background: rgb(255 176 0 / 0.12); color: #FFB000; font-weight: 700; }
.diff:focus-visible { outline: 2px solid #FFB000; outline-offset: -2px; }
</style>
