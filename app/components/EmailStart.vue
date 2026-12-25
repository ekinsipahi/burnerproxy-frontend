<script setup lang="ts">
/**
 * The call to action of the public site: a shell prompt that takes an email
 * and starts sign-up. It is a real form; /register finds the email in the state
 * 'start-email' and fills it in. It never goes into the address: Analytics and
 * the server's logs would read it there. For the same reason the field has no name:
 * pressed before the script has loaded, the form only opens /register. `big` is the
 * closing version, with the full prompt. `label` and `cta` carry the native words on
 * a native-language page.
 */
const props = withDefaults(defineProps<{ id: string; big?: boolean; label?: string; cta?: string }>(), { big: false, label: 'Your email opens the account', cta: 'Get a proxy' })
const localePath = useLocalePath()
const carried = useState('start-email', () => '')
const email = ref('')

async function go() {
  carried.value = email.value.trim()
  await navigateTo(localePath('/register'))
}
</script>

<template>
  <form :action="localePath('/register')" class="flex w-full flex-col gap-2" @submit.prevent="go">
    <label :for="props.id" class="native-plain text-[15px] text-soft">{{ props.label }}</label>
    <div
      class="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border-2 bg-term-panel p-2 font-term text-term-fg transition focus-within:border-term-amber sm:pl-4"
      :class="props.big ? 'border-term-amber shadow-glow' : 'border-[#6A5A3B]'"
    >
      <span v-if="props.big" class="hidden text-sm text-term-muted lg:inline" aria-hidden="true">guest@burnerproxy:~</span>
      <span class="hidden text-sm text-term-amber sm:inline" aria-hidden="true">$ <span class="text-term-soft">{{ props.big ? 'signup --email' : 'signup' }}</span></span>
      <input
        :id="props.id" v-model="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"
        class="min-h-[46px] min-w-0 flex-1 basis-full rounded-none border-0 border-b-2 border-dashed border-[#6A5A3B] bg-transparent px-2 text-base text-term-fg outline-none placeholder:text-term-muted sm:basis-40 sm:px-1"
      >
      <button type="submit" class="btn-term min-h-[46px] w-full !px-5 !text-[14.5px] !font-bold sm:w-auto">{{ props.cta }}</button>
    </div>
  </form>
</template>
