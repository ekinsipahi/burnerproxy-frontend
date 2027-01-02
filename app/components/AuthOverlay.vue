<script setup lang="ts">
/** Covers the window while a sign-in is under way and the dashboard loads: five cards catch fire one after the other. */
const { state } = useAuthLoading()
</script>

<template>
  <Transition name="authfade">
    <div v-if="state.active" class="auth-overlay">
      <LogoMark :size="62" alt="BurnerProxy" />
      <div class="auth-cards" aria-hidden="true"><span v-for="i in 5" :key="i" :style="{ animationDelay: `${i * 0.14}s`, '--r': `${(i - 3) * 9}deg` }" /></div>
      <p>{{ state.text || 'Loading…' }}</p>
    </div>
  </Transition>
</template>

<style scoped>
.auth-overlay {
  position: fixed; inset: 0; z-index: 10000; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 30px;
  background: radial-gradient(60% 50% at 50% 62%, #4A1E0A, #14100D 75%); color: #F1EFEB; font-size: 17px; font-weight: 600;
}
.auth-cards { display: flex; }
.auth-cards span { width: 38px; height: 53px; margin-inline: -5px; border-radius: 6px; background: #F1EFEB; box-shadow: -3px 4px 10px rgb(0 0 0 / 0.5); transform: rotate(var(--r)); animation: catch 1.25s ease-in-out infinite; }
@keyframes catch {
  0%, 100% { background: #F1EFEB; transform: rotate(var(--r)); }
  45% { background: #FF6412; transform: rotate(var(--r)) translateY(-12px); box-shadow: 0 -6px 26px 4px rgb(255 120 20 / 0.75); }
  70% { background: #3A2A22; transform: rotate(var(--r)) translateY(-4px); }
}
.authfade-enter-active, .authfade-leave-active { transition: opacity 0.35s ease; }
.authfade-enter-from, .authfade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .auth-cards span { animation: none; } }
</style>
