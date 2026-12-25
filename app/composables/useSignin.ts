interface SigninIds { googleClientId: string; turnstileSiteKey: string }

/**
 * Google sign-in and bot-check ids for the sign-in forms (server/api/signin).
 * Only the browser asks, so the ids stand in no page. The Google button and the
 * bot check read the same answer without asking again.
 */
export function useSignin() {
  return useFetch<SigninIds>('/api/signin', {
    key: 'signin-ids',
    server: false,
    default: () => ({ googleClientId: '', turnstileSiteKey: '' }),
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key],
  })
}
