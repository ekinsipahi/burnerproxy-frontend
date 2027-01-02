<script setup lang="ts">
/**
 * A hand of cards that does not burn: behind the sign-in card, and wherever a
 * browser cannot draw the fire. Decoration, drawn in the browser only.
 */
import { exitsOf, sampleExit, type Suit } from '~/data/exits'

const props = withDefaults(defineProps<{ suits?: Suit[]; count?: number; width?: number; step?: number; tilt?: number; top?: boolean }>(), {
  suits: () => ['home', 'rack', 'cell'], count: 5, width: 260, step: 0.34, tilt: 9,
})
const fan = useTemplateRef<HTMLElement>('fan')
let gone = false

onMounted(async () => {
  const { cardFont, drawFace, loadEarth } = await import('~/fire/face')
  const [land] = await Promise.all([loadEarth(), cardFont()])
  const numbers = exitsOf(props.suits), mid = (props.count - 1) / 2
  for (let i = 0; i < props.count; i++) {
    await new Promise(r => setTimeout(r, 30))
    if (gone || !fan.value) return
    const c = drawFace(sampleExit(numbers[i % numbers.length]!), land, Math.round(props.width * Math.min(1.5, devicePixelRatio || 1)), props.top)
    c.style.cssText = `width:${props.width}px;transform:translate(-50%,-50%) translate(${(i - mid) * props.width * props.step}px,${Math.abs(i - mid) ** 1.6 * props.width * 0.035}px) rotate(${(i - mid) * props.tilt}deg);transition-delay:${i * 70}ms`
    fan.value.append(c)
    requestAnimationFrame(() => c.classList.add('up'))
  }
})
onBeforeUnmount(() => { gone = true })
</script>

<template><div ref="fan" class="fan-of-cards" aria-hidden="true" /></template>

<style scoped>
.fan-of-cards { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.fan-of-cards :deep(canvas) {
  position: absolute; left: 50%; top: 50%; height: auto; border-radius: 20px; box-shadow: -10px 14px 40px -8px #000;
  opacity: 0; transition: opacity 0.5s ease;
}
.fan-of-cards :deep(canvas.up) { opacity: 1; }
</style>
