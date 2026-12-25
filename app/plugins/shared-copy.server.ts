/**
 * A public page is rendered once and handed to everybody. Nuxt writes the
 * address it was rendered for into the page, query included, and a browser
 * that finds another address there than its own goes to that one. One
 * visitor's ?utm_source=… must not travel to the next, so the note is dropped.
 */
export default defineNuxtPlugin((nuxtApp) => {
  delete nuxtApp.payload.path
})
