/**
 * An address from the host's settings, without what a settings form may add to it.
 * A list that is pasted there can come out with a backslash before every colon
 * ("https\://…"). That one sign broke the sitemap, the canonical addresses and
 * every call of the sign-in forms, so nothing reads such a value without this.
 */
export const cleanAddress = (value?: unknown) => String(value || '').replace(/[\\\s"']/g, '').replace(/\/+$/, '')
