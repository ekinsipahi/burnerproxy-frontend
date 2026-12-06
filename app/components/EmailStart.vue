<script setup lang="ts">
/**
 * The call to action of the public site: a shell prompt that takes an email
 * and starts sign-up. It is a real form; the address is carried to /register,
 * which fills it in. `big` is the closing version, with the full prompt.
 * `label` and `cta` carry the native words on a native-language page.
 */
const props = withDefaults(defineProps<{ id: string; big?: boolean; label?: string; cta?: string }>(), { big: false, label: 'Start with your email', cta: 'Get proxies' })
const localePath = useLocalePath()
const email = ref('')

async function go() {
  const value = email.value.trim()
  await navigateTo({ path: localePath('/register'), query: value ? { email: value } : {} })
}
</script>

<template>
  <form class="flex w-full flex-col gap-2" @submit.prevent="go">
    <label :for="props.id" class="native-plain font-term text-xs text-muted">{{ props.label }}</label>
    <div
      class="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border-2 bg-term-panel py-2 pl-4 pr-2 font-term text-term-fg"
      :class="props.big ? 'border-term-amber text-base shadow-glow' : 'border-[#5C4E33] text-sm'"
    >
      <span v-if="props.big" class="hidden text-term-muted sm:inline" aria-hidden="true">guest@burnerproxy:~</span>
      <span class="text-term-amber" aria-hidden="true">$</span>
      <span class="text-term-soft" aria-hidden="true">{{ props.big ? 'signup --email' : 'signup' }}</span>
      <input
        :id="props.id" v-model="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"
        class="min-h-[44px] min-w-0 flex-1 basis-32 border-0 border-b-2 border-dashed border-[#5C4E33] bg-transparent px-1 py-2 text-term-fg outline-none placeholder:text-term-muted focus:border-term-amber"
      >
      <button type="submit" class="btn-term" :class="props.big ? '!px-6 !py-3 !text-[15px]' : '!px-5 !py-2.5 !text-sm'">{{ props.cta }}</button>
    </div>
  </form>
</template>
