/**
 * The languages the public site is open in, besides English. None at launch.
 *
 * The texts of nine wait in data/intl-pages/: fi, no, da, lt, lv, sk, hr, sl, sq.
 * To open one, add its code here, for example ['fi']. Its pages then answer,
 * are cached at the edge, stand in the sitemap, name each other as hreflang and
 * appear in the footer; nothing else has to be changed. Until then an address
 * like /fi/osta-proxy is a 404.
 *
 * Read the texts against data/site.ts before opening a language: they are from
 * 6 December 2026, older than the corrections made to the English pages on the 25th.
 */
export const LAUNCHED_MARKETS: string[] = []
