<script setup lang="ts">
/**
 * The question before Google Analytics starts, as a prompt at the foot of the
 * window. A terminal in both themes. No answer is a no, and the page behind it
 * can be used all the while.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { runs, recalled, reply } = useVisitMeter()

const inPanel = computed(() => /^\/(dashboard|reseller)(\/|$)/.test(route.path))
/** Asked for again (footer, privacy policy): mark what applies now and take the focus. */
const again = recalled.value > 0
const box = useTemplateRef<HTMLElement>('box')
let opener: Element | null = null
function focusBox() {
  opener = document.activeElement
  box.value?.focus()
}
onMounted(() => { if (again) focusBox() })
watch(recalled, focusBox)
function answer(run: boolean) {
  reply(run)
  if (opener instanceof HTMLElement) opener.focus()
}
</script>

<template>
  <aside ref="box" class="vm" :class="{ 'vm-panel': inPanel }" tabindex="-1" aria-labelledby="vm-title">
    <p id="vm-title" class="vm-title">{{ t('meter.title') }}</p>
    <p class="vm-text">
      {{ t('meter.text') }}
      <NuxtLink :to="localePath('/privacy-policy')">{{ t('footer.privacy') }}</NuxtLink>
    </p>
    <div class="vm-keys">
      <button type="button" :aria-pressed="again ? runs : undefined" @click="answer(true)">{{ t('meter.yes') }}</button>
      <button type="button" :aria-pressed="again ? !runs : undefined" @click="answer(false)">{{ t('meter.no') }}</button>
    </div>
  </aside>
</template>

<style scoped>
.vm {
  position: fixed; z-index: 35; inset-inline-end: 16px; bottom: max(16px, env(safe-area-inset-bottom, 0px));
  width: min(27rem, calc(100vw - 32px)); max-height: 70vh; overflow-y: auto; padding: 18px 22px 22px;
  border-radius: 20px; background: #F1EFEB; color: #17120F; outline: none;
  box-shadow: 0 24px 60px rgb(0 0 0 / 0.6), 0 -4px 40px -8px rgb(255 110 20 / 0.55);
}
.vm-title { font-size: 18px; font-weight: 700; line-height: 1.3; }
.vm-text { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #3F352E; }
.vm-text a { color: #A63300; text-decoration: underline; text-underline-offset: 3px; white-space: nowrap; }
.vm-keys { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
.vm-keys button {
  min-height: 46px; padding: 8px 12px; border: 2px solid #17120F; border-radius: 12px;
  font-size: 16px; font-weight: 700; line-height: 1.25; transition: border-color 0.15s ease, background-color 0.15s ease;
}
.vm-keys button:hover { border-color: #F04C05; background: #FFE2C4; }
.vm-keys button[aria-pressed='true'] { border-color: #F04C05; }
.vm-keys button[aria-pressed='true']::before { content: '✓\00a0'; color: #A63300; }
.vm a:focus-visible, .vm button:focus-visible { outline: 3px solid #F04C05; outline-offset: 2px; }
/* In the panels the chat button sits in this corner. */
.vm-panel { bottom: 92px; }
@media print { .vm { display: none; } }
</style>
