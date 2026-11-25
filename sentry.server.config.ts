import * as Sentry from '@sentry/nuxt'

// Runs in the Nitro server (the Netlify Function that renders SSR).
Sentry.init({
  dsn: 'https://b99ce065582a5e81dd8d6f96ac3eaf54@o4511746639200256.ingest.us.sentry.io/4511778206580736',
  environment: import.meta.dev ? 'development' : 'production',
  tracesSampleRate: 1.0,
  // Forward server logs to Sentry.
  enableLogs: true,
})
