<script setup lang="ts">
/** Between two pages, when the next one takes a moment: a card that turns over a fire. */
const { isLoading } = useLoadingIndicator()
</script>

<template>
  <Transition name="pl-fade">
    <div v-if="isLoading" class="pl" aria-hidden="true">
      <div class="pl-card"><span><LogoMark :size="46" /></span><span class="pl-back" /></div>
    </div>
  </Transition>
</template>

<style scoped>
.pl { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; perspective: 700px; pointer-events: none; background: radial-gradient(160px 130px at 50% 56%, rgb(255 100 18 / 0.5), transparent), rgb(var(--c-bg) / 0.6); }
.pl-card { position: relative; width: 78px; height: 109px; transform-style: preserve-3d; animation: pl-turn 1.1s cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite; }
.pl-card > span { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 11px; background: #F1EFEB; backface-visibility: hidden; box-shadow: 0 10px 26px -6px #000; }
.pl-card > .pl-back { border: 6px solid #F1EFEB; background: repeating-linear-gradient(45deg, #E8420B 0 3px, #2B1710 3px 9px); transform: rotateY(180deg); }
@keyframes pl-turn { to { transform: rotateY(360deg); } }
.pl-fade-enter-active, .pl-fade-leave-active { transition: opacity 0.2s ease; }
.pl-fade-enter-from, .pl-fade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .pl-card { animation: none; } }
</style>
