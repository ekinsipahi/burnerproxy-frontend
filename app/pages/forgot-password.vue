<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()

const email = ref('')
const loading = ref(false)
const sent = ref(false)
const error = ref('')
const turnstileToken = ref('')
const captcha = ref<any>(null)
const { data: signin } = await useSignin()
const needCaptcha = computed(() => !!signin.value?.turnstileSiteKey)

useSeoMeta({ title: () => `${t('auth.resetTitle')} | ${t('brand')}`, robots: 'noindex, follow' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.requestPasswordReset(email.value, turnstileToken.value)
    sent.value = true
  } catch (e: any) {
    error.value = e?.data?.turnstile || e?.data?.detail || 'Something went wrong.'
    captcha.value?.reset?.()
    turnstileToken.value = ''
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthCard command="passwd --reset" :title="t('auth.resetTitle')" :line="sent ? '' : t('auth.resetSubtitle')">
    <p v-if="sent" role="status" class="mt-6 rounded-lg border-2 border-brand px-4 py-3.5 text-fg">{{ t('auth.resetSent') }}</p>
    <form v-else class="mt-6 grid gap-4" @submit.prevent="submit">
      <AuthField id="forgot-email" v-model="email" :label="t('auth.email')" type="email" inputmode="email" autocomplete="email" required />
      <TurnstileWidget ref="captcha" v-model="turnstileToken" />
      <p v-if="error" role="alert" class="text-[15px] text-red-600 dark:text-red-400">{{ error }}</p>
      <button type="submit" :disabled="loading || (needCaptcha && !turnstileToken)" class="btn-term min-h-[50px] w-full disabled:opacity-60">
        {{ loading ? '…' : t('auth.sendReset') }}
      </button>
    </form>
    <p class="mt-6 text-[15px]">
      <NuxtLink :to="localePath('/login')" class="font-semibold text-brand underline underline-offset-2">{{ t('auth.backToLogin') }}</NuxtLink>
    </p>
  </AuthCard>
</template>
