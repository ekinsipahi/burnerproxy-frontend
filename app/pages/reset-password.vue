<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const auth = useAuthStore()

const uid = computed(() => String(route.query.uid || ''))
const token = computed(() => String(route.query.token || ''))
const validLink = computed(() => !!uid.value && !!token.value)

const password = ref('')
const loading = ref(false)
const done = ref(false)
const error = ref('')

useSeoMeta({ title: () => `${t('auth.resetTitle')} | ${t('brand')}`, robots: 'noindex, follow' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.confirmPasswordReset(uid.value, token.value, password.value)
    done.value = true
  } catch (e: any) {
    error.value = e?.data?.detail || t('auth.resetInvalid')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthCard command="passwd" :title="t('auth.resetTitle')">
    <p v-if="!validLink" role="alert" class="mt-6 text-red-600 dark:text-red-400">{{ t('auth.resetInvalid') }}</p>
    <p v-else-if="done" role="status" class="mt-6 rounded-lg border-2 border-brand px-4 py-3.5 text-fg">{{ t('auth.resetDone') }}</p>
    <form v-else class="mt-6 grid gap-4" @submit.prevent="submit">
      <AuthField id="reset-password" v-model="password" :label="t('auth.newPassword')" type="password" autocomplete="new-password" required minlength="8" />
      <p v-if="error" role="alert" class="text-[15px] text-red-600 dark:text-red-400">{{ error }}</p>
      <button type="submit" :disabled="loading" class="btn-term min-h-[50px] w-full disabled:opacity-60">
        {{ loading ? '…' : t('auth.resetCta') }}
      </button>
    </form>
    <p class="mt-6 text-[15px]">
      <NuxtLink :to="localePath('/login')" class="font-semibold text-brand underline underline-offset-2">{{ t('auth.backToLogin') }}</NuxtLink>
    </p>
  </AuthCard>
</template>
