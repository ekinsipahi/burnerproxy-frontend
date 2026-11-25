import * as Sentry from '@sentry/nuxt'

// Runs in the browser. The DSN is a public identifier (safe to ship in the
// client bundle) — it only lets the SDK send events to this project.
Sentry.init({
  dsn: 'https://b99ce065582a5e81dd8d6f96ac3eaf54@o4511746639200256.ingest.us.sentry.io/4511778206580736',
  environment: import.meta.dev ? 'development' : 'production',
  // Capture 100% of transactions for tracing (tune down later if noisy).
  tracesSampleRate: 1.0,
  // Session Replay: record a sample of sessions, and every session with an error.
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  integrations: [Sentry.replayIntegration()],
})
