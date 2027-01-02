<script setup lang="ts">
/**
 * The call to action of the public site: a slip of paper that takes an email
 * and starts sign-up. It is a real form; /register finds the email in the state
 * 'start-email' and fills it in. It never goes into the address: Analytics and
 * the server's logs would read it there. For the same reason the field has no name:
 * pressed before the script has loaded, the form only opens /register. `big` is the
 * wider version at the end of a page. `label` and `cta` carry the native words on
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
  <form :action="localePath('/register')" class="w-full" :class="props.big ? 'max-w-[44rem]' : 'max-w-[35rem]'" @submit.prevent="go">
    <label :for="props.id" class="native-plain mb-2 block text-base font-medium text-soft">{{ props.label }}</label>
    <div class="slip">
      <input :id="props.id" v-model="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com">
      <button type="submit" class="btn-term">{{ props.cta }}</button>
    </div>
  </form>
</template>

<style scoped>
.slip { display: flex; flex-wrap: wrap; gap: 6px; padding: 6px; border-radius: 16px; background: #F1EFEB; transition: box-shadow 0.3s ease; }
.slip:focus-within { box-shadow: 0 0 0 3px #FFB01F, 0 -6px 50px -4px rgb(255 110 20 / 0.6); }
.slip input { flex: 1 1 12rem; min-width: 0; min-height: 50px; padding-inline: 14px; border: 0; border-radius: 11px; background: none; outline: none; font: 500 17px var(--f-mono); color: #17120F; }
.slip input::placeholder { color: #635850; opacity: 1; }
.slip button { flex: 1 1 auto; min-height: 50px; padding-inline: 26px; font-size: 17px; }
@media (min-width: 480px) { .slip button { flex-grow: 0; } }
</style>
