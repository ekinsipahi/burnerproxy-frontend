<script setup lang="ts">
/**
 * The first screen of the home page: what it is on the left (default slot), a hand
 * of cards on the right. Each new connection runs along the fuse through the card in
 * front, the site writes that card down, then the card burns. Below lie the burnt ones.
 * Sample addresses (data/exits.ts). The words are in the page without any script; the
 * cards start in the browser, and a browser that cannot draw fire gets a still hand.
 */
import { exitsOf, sampleExit } from '~/data/exits'
import type { Table } from '~/fire/table'

const cards = useTemplateRef<HTMLCanvasElement>('cards')
const fuse = useTemplateRef<HTMLCanvasElement>('fuse')
const glow = useTemplateRef<HTMLElement>('glow')
const state = ref<'wait' | 'run' | 'still'>('wait')
const wrote = ref('logs the card')
const lit = ref(false)
const held = ref(false)
const burnt = ref<Array<{ n: number; text: string }>>([])
let table: Table | null = null, gone = false, n = 0, front = ''

onMounted(async () => {
  const { startTable } = await import('~/fire/table')
  if (gone || !cards.value) return
  table = startTable({
    cards: cards.value, fuse: fuse.value, glow: glow.value, auto: 3,
    exits: exitsOf(['home', 'cell', 'rack']).map(sampleExit),
    dealt: (e) => { front = `200 · ${e.net}.•• ${e.country}` },
    answered: (yes) => { lit.value = yes; if (yes) wrote.value = front },
    burnt: (e) => { burnt.value = [{ n: n++, text: `${e.net}.•• ${e.city} ${e.country}` }, ...burnt.value].slice(0, 9) },
  })
  state.value = table ? 'run' : 'still'
})
onBeforeUnmount(() => { gone = true; table?.stop() })
function hold() { held.value = !held.value; table?.hold(held.value) }
</script>

<template>
  <section class="table firelight">
    <div ref="glow" class="glow" aria-hidden="true" />
    <div class="container-x">
      <div class="say"><slot /></div>
    </div>
    <div class="stage">
      <canvas ref="fuse" aria-hidden="true" />
      <canvas ref="cards" class="cards" aria-hidden="true" @click="table?.burn()" />
      <CardFan v-if="state === 'still'" :width="280" />
      <p class="end you" aria-hidden="true"><b>your script</b><i>one login</i></p>
      <p class="end site" :class="{ lit }" aria-hidden="true"><b>the site</b><i>{{ wrote }}</i></p>
      <div v-show="state === 'run'" class="play">
        <button type="button" class="btn-term" @click="table?.burn()">New connection</button>
        <button type="button" class="btn-ghost" :aria-pressed="held" @click="hold">Hold this IP</button>
      </div>
    </div>
    <div class="ashes" aria-hidden="true">
      <b>burned</b><span v-for="b in burnt" :key="b.n">{{ b.text }}</span>
    </div>
  </section>
</template>

<style scoped>
.table { position: relative; isolation: isolate; overflow: hidden; }
.glow { position: absolute; inset: 0; z-index: -2; opacity: 0; background: radial-gradient(min(46%, 42rem) 62% at var(--hand, 73%) 56%, rgb(255 110 20 / 0.5), transparent 70%); }
.say { position: relative; z-index: 1; display: grid; gap: 1.5rem; padding-block: 1.25rem 2.5rem; }
.stage { position: relative; height: 400px; }
.stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.stage canvas:first-child { z-index: -1; }
.cards { cursor: pointer; }
.end { position: absolute; display: none; white-space: nowrap; font: 600 1rem/1.3 var(--f-mono); }
.end b { display: block; color: #F1EFEB; }
.end i { font-style: normal; font-weight: 500; color: #A79F97; transition: color 0.3s ease; }
.site.lit i { color: #FFB01F; }
.play { position: absolute; left: 50%; bottom: 0; display: flex; gap: 0.75rem; transform: translateX(-50%); white-space: nowrap; }
.play .btn-ghost { background: rgb(20 16 13 / 0.8); }
.ashes {
  display: flex; align-items: center; gap: 1.9rem; height: 58px; margin-top: 1.5rem; padding-inline: max(1.25rem, calc((100vw - 78rem) / 2 + 2rem)); overflow: hidden; white-space: nowrap;
  border-top: 1px solid rgb(var(--c-line)); background: rgb(13 10 8 / 0.6); font: 500 1rem/1 var(--f-mono); color: #A79F97;
}
.ashes b { color: #FF7A28; }
.ashes span { text-decoration: line-through; text-decoration-color: #8A4522; animation: cool 6s both; }
@keyframes cool { 0% { color: #FFC34A; text-shadow: 0 0 16px #FF6412; } 25% { color: #FF6A2A; text-shadow: 0 0 8px #FF4A08; } 100% { color: #A79F97; text-shadow: none; } }
/* a small screen has the cards first, then the words */
@media (max-width: 999px) {
  .table { display: flex; flex-direction: column; }
  .stage { order: -1; height: min(92vw, 430px); }
  .ashes { margin-top: 0; }
}
/* a phone on its side is too low for both: the words come first */
@media (max-width: 999px) and (max-height: 500px) { .stage { order: 0; } }
@media (max-width: 359px) { .play { gap: 0.5rem; } .play button { padding-inline: 0.85rem; } }
@media (min-width: 1000px) {
  .table { min-height: clamp(660px, calc(100vh - 20px), 880px); display: grid; align-items: center; }
  .say { width: 47%; padding-block: 3.5rem 7.5rem; }
  /* begins where the words end, however wide the window is */
  .stage { position: absolute; top: 0; right: max(0px, calc((100vw - 92rem) / 2)); bottom: 58px; left: max(46%, calc(50% - 3.7rem)); height: auto; }
  .play { bottom: 6%; }
  .ashes { position: absolute; inset: auto 0 0; }
  .end { display: block; }
  .you { left: 3%; top: 84%; }
  .site { right: 4%; top: 13%; transform: translateY(-130%); text-align: right; }
}
@media (min-width: 1600px) { .table { --hand: 68%; } }
@media (prefers-reduced-motion: reduce) { .ashes span { animation: none; } }
</style>
