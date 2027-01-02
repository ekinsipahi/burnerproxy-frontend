<script setup lang="ts">
import { API, API_BASE } from '~/config/api'

// Sign-in and sign-up are two faces of one card: between them the page turns, everywhere else it fades as usual.
definePageMeta({
  middleware: (to, from) => {
    const face = (path: string) => /^\/(login|register)\/?$/.test(path)
    const way = { name: face(to.path) && face(from.path) && to.path !== from.path ? 'turn' : 'page', mode: 'out-in' as const }
    to.meta.pageTransition = way
    from.meta.pageTransition = way
  },
})

const { t, locale } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const router = useRouter()
const { track } = useGtag()
const authLoading = useAuthLoading()
const route = useRoute()

// A ?next=/path returns the user where they came from (e.g. the reseller
// landing CTA → /reseller/apply). Only internal absolute paths are honoured.
function safeNext(): string | null {
  const raw = route.query.next
  const s = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  return s && /^\/(?![/\\])/.test(s) ? s : null
}

// Typed into a start prompt before (components/EmailStart.vue).
const email = ref(useState('start-email', () => '').value.slice(0, 254))
const password = ref('')
const displayName = ref('')
const error = ref('')
const loading = ref(false)
const turnstileToken = ref('')
const captcha = ref<{ reset: () => void } | null>(null)
const { data: signin, status: idsAsked } = await useSignin()
const needCaptcha = computed(() => !!signin.value?.turnstileSiteKey)
/** The button stands from the start, and goes when the server says there is no Google id for it. */
const googleOn = computed(() => idsAsked.value !== 'success' || !!signin.value?.googleClientId)
// Arrived through an offer landing page (/welcome/*): the sign-up carries the
// offer, and the form says so. Client-only (it lives in this browser's storage).
const offers = useOffer()
const offerCode = ref('')
const offerCap = ref('')

// A form with no content of its own: kept out of the index (links still followed).
useSeoMeta({ title: () => `${t('auth.registerTitle')} | ${t('brand')}`, robots: 'noindex, follow' })

onMounted(async () => {
  if (auth.isAuthenticated) { router.replace(safeNext() || localePath('/dashboard')); return }
  // Say "offer attached" only when the API confirms it is still open: the note
  // is a promise, and the sign-up carries the code either way.
  const held = offers.current(route.query.offer)
  if (!held) return
  try {
    const o = await $fetch<{ code: string; open: boolean; cap_usd?: string }>(
      API.billing.offer(held), { baseURL: API_BASE, timeout: 6000 })
    const cap = Number(o?.cap_usd)
    if (o?.open && cap > 0) {
      offerCap.value = '$' + cap.toLocaleString('en-US', { maximumFractionDigits: 0 })
      offerCode.value = o.code
    }
  } catch { /* API unreachable: no note, the sign-up still sends the code */ }
})

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const data = await auth.register({
      email: email.value,
      password: password.value,
      display_name: displayName.value,
      locale: locale.value,
      ref: String(route.query.ref || ''),
      turnstile_token: turnstileToken.value,
      ...offers.payload(route.query.offer),
    } as any)
    track('sign_up', { method: 'email', referred: !!route.query.ref, offer: data?.offer || undefined })
    offers.clear()
    authLoading.start(t('auth.creatingAccount'))
    await router.push(safeNext() || localePath('/dashboard'))
  } catch (e: any) {
    const data = e?.data
    error.value = data?.turnstile || data?.email?.[0] || data?.password?.[0] || data?.detail || 'Could not create account.'
    captcha.value?.reset()
    turnstileToken.value = ''
    authLoading.stop()
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthCard :title="t('auth.registerTitle')" line="An email and a password. No ID and no phone number, at any amount.">
    <p v-if="offerCode" class="mt-5 flex items-start gap-2.5 rounded-lg border-2 border-brand px-3.5 py-3 text-[15px] text-fg">
      <AppIcon name="gift" class="mt-0.5 h-5 w-5 shrink-0 text-brand" />
      <span>{{ t('offer.signupNote', { cap: offerCap }) }}</span>
    </p>
    <template v-if="googleOn">
      <div class="mt-6"><GoogleButton /></div>
      <div class="my-5 flex items-center gap-3 text-sm text-muted">
        <span class="h-px flex-1 bg-line" /> {{ t('auth.or') }} <span class="h-px flex-1 bg-line" />
      </div>
    </template>
    <form class="grid gap-4" :class="{ 'mt-6': !googleOn }" @submit.prevent="submit">
      <AuthField id="signup-email" v-model="email" :label="t('auth.email')" type="email" inputmode="email" autocomplete="email" required />
      <AuthField id="signup-name" v-model="displayName" :label="t('auth.displayName')" type="text" autocomplete="nickname" maxlength="80" />
      <AuthField id="signup-password" v-model="password" :label="t('auth.password')" type="password" autocomplete="new-password" required minlength="8" />
      <TurnstileWidget ref="captcha" v-model="turnstileToken" />
      <p v-if="error" role="alert" class="text-[15px] font-medium text-no">{{ error }}</p>
      <button type="submit" :disabled="loading || (needCaptcha && !turnstileToken)" class="btn-term min-h-[50px] w-full disabled:opacity-60">
        {{ loading ? '…' : t('auth.registerCta') }}
      </button>
      <p lang="en" dir="ltr" class="text-sm leading-relaxed text-muted">
        An account means you accept the
        <NuxtLink :to="localePath('/terms-of-service')" class="text-brand underline underline-offset-2">terms</NuxtLink>, the
        <NuxtLink :to="localePath('/privacy-policy')" class="text-brand underline underline-offset-2">privacy policy</NuxtLink>, the
        <NuxtLink :to="localePath('/refund-policy')" class="text-brand underline underline-offset-2">refund policy</NuxtLink> and the rules of
        <NuxtLink :to="localePath('/acceptable-use-policy')" class="text-brand underline underline-offset-2">acceptable use</NuxtLink>.
      </p>
    </form>
    <p class="mt-6 text-[15px] text-soft">
      {{ t('auth.haveAccount') }}
      <NuxtLink :to="localePath('/login')" class="font-semibold text-brand underline underline-offset-2">{{ t('auth.signIn') }}</NuxtLink>
    </p>
  </AuthCard>
</template>
