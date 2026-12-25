<script setup lang="ts">
/**
 * The first screen's burner phone. The yellow key opens a new connection and
 * burns the exit IP of the last one; the other key holds the IP. It plays a few
 * connections by itself until somebody presses a key. Sample addresses.
 */
import { sampleExit } from '~/data/exits'

const count = ref(5)            // connections made so far
const current = ref(4)          // which sample address is on the screen
const burned = ref([3, 2, 1, 0])
const held = ref(false)
const blink = ref(false)
const touched = ref(false)

const exit = computed(() => sampleExit(current.value))
const used = computed(() => burned.value.slice(0, 4).map(i => ({ i, ...sampleExit(i) })))

let calm = true
let demo: ReturnType<typeof setInterval> | undefined
let blinkTimer: ReturnType<typeof setTimeout> | undefined
function connect() {
  if (!held.value) {
    burned.value.unshift(current.value)
    current.value = count.value
  }
  count.value += 1
  if (calm) return
  blink.value = true
  blinkTimer = setTimeout(() => { blink.value = false }, 90)
}
function takeOver() {
  touched.value = true
  clearInterval(demo)
}
function pressConnect() { takeOver(); connect() }
function pressHold() { takeOver(); held.value = !held.value }

onMounted(() => {
  calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (calm) return
  let runs = 0
  demo = setInterval(() => {
    connect()
    if (++runs === 4) clearInterval(demo)
  }, 1900)
})
onBeforeUnmount(() => { clearInterval(demo); clearTimeout(blinkTimer) })
</script>

<template>
  <div class="phone" role="group" aria-label="A burner phone that shows the exit IP of each connection. Sample output.">
    <div class="ear" aria-hidden="true"><i /><i /><i /></div>
    <div class="glass">
      <div class="lcd" :class="{ off: blink }" :aria-live="touched ? 'polite' : 'off'">
        <div class="bar">
          <span class="signal" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>connection {{ count }}</span>
        </div>
        <p class="ip">{{ exit.ip }}</p>
        <p class="place">{{ exit.city }}, {{ exit.country }}{{ held ? ', on hold' : '' }}</p>
        <ol aria-label="Burned">
          <li v-for="u in used" :key="u.i"><span>{{ u.ip }}</span><span>{{ u.country }}</span></li>
        </ol>
      </div>
    </div>
    <div class="keys">
      <button type="button" @click="pressConnect">New connection</button>
      <button type="button" :aria-pressed="held" @click="pressHold">Hold this IP</button>
      <span v-for="n in 6" :key="n" aria-hidden="true">{{ n }}</span>
    </div>
  </div>
</template>

<style scoped>
/* A thing, not a panel: its colours are the same in both themes. */
.phone {
  position: relative; justify-self: center; width: min(376px, 100%); height: 600px; margin: 78px auto -34px; padding: 30px 26px 0;
  border-radius: 58px 58px 0 0; font-family: "Martian Mono", ui-monospace, monospace; color: #EFE8D8;
  background: linear-gradient(96deg, #4A3F2E 0, #2B251B 26%, #1D1912 70%, #15110C);
  box-shadow: inset 3px 3px 0 #75664A, inset -3px 0 0 #0A0806;
}
.phone::before {
  content: ''; position: absolute; right: 52px; top: -52px; width: 30px; height: 56px; border-radius: 13px 13px 0 0;
  background: linear-gradient(90deg, #5A4D38, #241F16 60%, #15110C);
}
.ear { display: flex; justify-content: center; gap: 8px; }
.ear i { width: 36px; height: 6px; border-radius: 3px; background: #0A0806; box-shadow: 0 1px 0 #5A4D38; }
.glass { margin-top: 20px; padding: 13px; border-radius: 26px; background: #080604; box-shadow: 0 1px 0 #5A4D38; }
.lcd {
  display: grid; align-content: start; gap: 3px; height: 268px; padding: 14px 16px; border-radius: 14px; overflow: hidden;
  background: linear-gradient(168deg, #FFD061, #FFB000 42%, #EE9F00); color: #1B1300;
}
.bar { display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 600; letter-spacing: -0.04em; }
.signal { display: flex; align-items: flex-end; gap: 3px; height: 14px; }
.signal i { width: 5px; background: #1B1300; }
.signal i:nth-child(1) { height: 4px; } .signal i:nth-child(2) { height: 7px; } .signal i:nth-child(3) { height: 10px; } .signal i:nth-child(4) { height: 14px; }
.ip { margin-top: 13px; font-size: clamp(22px, 6.9vw, 31px); font-weight: 800; line-height: 1.15; letter-spacing: -0.09em; white-space: nowrap; }
.place { font-size: 14px; font-weight: 600; letter-spacing: -0.04em; }
.lcd ol { display: grid; gap: 5px; margin-top: 12px; padding-top: 10px; border-top: 2px dashed #1B1300; font-size: 13.5px; letter-spacing: -0.05em; }
.lcd li { display: flex; justify-content: space-between; gap: 8px; text-decoration: line-through; text-decoration-thickness: 2px; }
.lcd li:nth-child(2) { opacity: 0.86; } .lcd li:nth-child(3) { opacity: 0.75; } .lcd li:nth-child(4) { opacity: 0.65; }
.off .ip, .off .place { opacity: 0.15; }
.keys { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; margin-top: 20px; }
.keys button, .keys span {
  border-radius: 17px; text-align: center;
  background: linear-gradient(#4B412F, #2D271C); box-shadow: 0 4px 0 #0A0806, inset 0 1px 0 #8A7856;
}
.keys button { grid-column: span 3; min-height: 52px; padding: 4px 6px; font-size: 13.5px; font-weight: 700; letter-spacing: -0.06em; }
.keys button:first-child { background: linear-gradient(#FFC23A, #EFA000); color: #0E0C09; box-shadow: 0 4px 0 #6B4700, inset 0 1px 0 #FFE29A; }
.keys button:active { transform: translateY(3px); box-shadow: 0 1px 0 #0A0806; }
.keys button[aria-pressed='true'] { outline: 3px solid #FFB000; outline-offset: -3px; color: #FFB000; }
.keys button:focus-visible { outline: 3px solid #FFF3D6; outline-offset: 3px; }
.keys span { grid-column: span 2; padding: 9px 0 10px; font-size: 19px; font-weight: 700; line-height: 1.1; }
</style>
