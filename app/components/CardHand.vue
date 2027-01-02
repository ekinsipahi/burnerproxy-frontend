<script setup lang="ts">
/**
 * A hand of cards for the head of a page. With something in the default slot it
 * stands behind that window and its flames come up over the edge; alone it lies
 * free. A few cards burn when the page opens, then it is quiet until somebody
 * presses. Decoration: everything a page says stands beside it.
 */
import { exitsOf, sampleExit, type Suit } from '~/data/exits'
import type { Table } from '~/fire/table'

const props = withDefaults(defineProps<{ suits?: Suit[]; auto?: number }>(), { suits: () => ['home', 'cell', 'rack'], auto: 2 })
const slots = useSlots()
const cards = useTemplateRef<HTMLCanvasElement>('cards')
const glow = useTemplateRef<HTMLElement>('glow')
const state = ref<'wait' | 'run' | 'still'>('wait')
let table: Table | null = null, gone = false

onMounted(async () => {
  const { startTable } = await import('~/fire/table')
  if (gone || !cards.value) return
  const numbers = exitsOf(props.suits)
  table = startTable({ cards: cards.value, glow: glow.value, low: !!slots.default, auto: props.auto, exits: numbers.map(sampleExit) })
  state.value = table ? 'run' : 'still'
})
onBeforeUnmount(() => { gone = true; table?.stop() })
</script>

<template>
  <div class="hand" :class="$slots.default ? 'behind' : 'free'">
    <div class="room">
      <div ref="glow" class="glow" aria-hidden="true" />
      <canvas ref="cards" aria-hidden="true" @click="table?.burn()" />
      <CardFan v-if="state === 'still'" :suits="suits" :width="230" :top="!!$slots.default" />
      <button v-show="state === 'run'" type="button" class="again" @click="table?.burn()">New connection</button>
    </div>
    <div v-if="$slots.default" class="front"><slot /></div>
  </div>
</template>

<style scoped>
.hand { position: relative; min-width: 0; }
/* the room of the cards is wider than the column, and starts above it, so that no flame is cut off */
.room { position: relative; height: clamp(190px, 46vw, 232px); }
.room canvas { position: absolute; left: -17.5%; top: -84px; width: 135%; height: clamp(400px, 100vw, 540px); cursor: pointer; -webkit-mask-image: linear-gradient(#000 76%, transparent 94%); mask-image: linear-gradient(#000 76%, transparent 94%); }
.glow { position: absolute; left: -20%; right: -20%; top: -40%; height: 200%; opacity: 0; background: radial-gradient(50% 50% at 50% 50%, rgb(255 110 20 / 0.42), transparent 70%); }
.front { position: relative; z-index: 1; }
.again {
  position: absolute; right: 0; bottom: 14px; min-height: 44px; padding: 0 16px; border: 2px solid #5F5045; border-radius: 12px; background: rgb(20 16 13 / 0.86);
  font-weight: 700; white-space: nowrap; color: #F1EFEB; transition: border-color 0.15s ease, color 0.15s ease;
}
.again:hover { border-color: #FFB01F; color: #FFB01F; }
/* the still hand needs the same room around it as the burning one */
.behind .room :deep(.fan-of-cards) { inset: -90px -14% -70px; }
.free .room :deep(.fan-of-cards) { inset: 0 -14%; }
.free .room { height: clamp(340px, 92vw, 480px); }
.free .room canvas { left: -9%; top: 0; width: 118%; height: 100%; -webkit-mask-image: linear-gradient(#000 84%, transparent 98%); mask-image: linear-gradient(#000 84%, transparent 98%); }
.free .again { left: 50%; right: auto; bottom: 0; transform: translateX(-50%); }
@media (min-width: 1024px) {
  .room { height: 268px; }
  .room canvas { top: -110px; height: 590px; }
}
</style>
