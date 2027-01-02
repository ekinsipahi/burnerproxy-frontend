<script setup lang="ts">
// Sign-in and sign-up are two faces of one card: between them the page turns, everywhere else it fades as usual.
definePageMeta({
  middleware: (to, from) => {
    const face = (path: string) => /^\/(login|register)\/?$/.test(path)
    const way = { name: face(to.path) && face(from.path) && to.path !== from.path ? 'turn' : 'page', mode: 'out-in' as const }
    to.meta.pageTransition = way
    from.meta.pageTransition = way
  },
})

const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const router = useRouter()
const authLoading = useAuthLoading()
const { track } = useGtag()
const { load: loadReseller } = useResellerStatus()
const route = useRoute()

// A ?next=/path sends the user back where they came from (e.g. the reseller
// landing CTA → /reseller/apply). Only internal absolute paths are honoured.
function safeNext(): string | null {
  const raw = route.query.next
  const s = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  return s && /^\/(?![/\\])/.test(s) ? s : null
}

// A valid ?next wins; otherwise approved resellers land on the reseller panel
// and everyone else on the dashboard.
async function postAuthDest() {
  const next = safeNext()
  if (next) return next
  try {
    const s = await loadReseller(true)
    return localePath(s?.approved ? '/reseller' : '/dashboard')
  } catch {
    return localePath('/dashboard')
  }
}

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const turnstileToken = ref('')
const captcha = ref<{ reset: () => void } | null>(null)
const { data: signin, status: idsAsked } = await useSignin()
const needCaptcha = computed(() => !!signin.value?.turnstileSiteKey)
/** The button stands from the start, and goes when the server says there is no Google id for it. */
const googleOn = computed(() => idsAsked.value !== 'success' || !!signin.value?.googleClientId)

// A form with no content of its own: kept out of the index (links still followed).
useSeoMeta({ title: () => `${t('auth.loginCta')} | ${t('brand')}`, robots: 'noindex, follow' })

// Already signed in? Skip the form.
onMounted(() => { if (auth.isAuthenticated) postAuthDest().then(d => router.replace(d)) })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(email.value, password.value, turnstileToken.value)
    track('login', { method: 'email' })
    authLoading.start(t('auth.loadingDashboard'))
    await router.push(await postAuthDest())
  } catch (e: any) {
    error.value = e?.data?.turnstile || e?.data?.detail || 'Invalid credentials.'
    captcha.value?.reset()
    turnstileToken.value = ''
    authLoading.stop()
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthCard :title="t('auth.loginTitle')" line="Your lines are where you left them.">
    <template v-if="googleOn">
      <div class="mt-6"><GoogleButton /></div>
      <div class="my-5 flex items-center gap-3 text-sm text-muted">
        <span class="h-px flex-1 bg-line" /> {{ t('auth.or') }} <span class="h-px flex-1 bg-line" />
      </div>
    </template>
    <form class="grid gap-4" :class="{ 'mt-6': !googleOn }" @submit.prevent="submit">
      <AuthField id="login-email" v-model="email" :label="t('auth.email')" type="email" inputmode="email" autocomplete="email" required />
      <AuthField id="login-password" v-model="password" :label="t('auth.password')" type="password" autocomplete="current-password" required>
        <template #aside><NuxtLink :to="localePath('/forgot-password')" class="text-sm text-brand underline underline-offset-2">{{ t('auth.forgot') }}</NuxtLink></template>
      </AuthField>
      <TurnstileWidget ref="captcha" v-model="turnstileToken" />
      <p v-if="error" role="alert" class="text-[15px] font-medium text-no">{{ error }}</p>
      <button type="submit" :disabled="loading || (needCaptcha && !turnstileToken)" class="btn-term min-h-[50px] w-full disabled:opacity-60">
        {{ loading ? '…' : t('auth.loginCta') }}
      </button>
    </form>
    <p class="mt-6 text-[15px] text-soft">
      {{ t('auth.noAccount') }}
      <NuxtLink :to="localePath('/register')" class="font-semibold text-brand underline underline-offset-2">{{ t('auth.signUp') }}</NuxtLink>
    </p>
  </AuthCard>
</template>
