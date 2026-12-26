/**
 * The languages of the native pages and the few interface words a native page
 * needs around its copy. Kept apart from the pages themselves (intl.ts and
 * intl-pages/): the footer and the page view import this file, so a visitor's
 * browser never downloads the text of every page in every language.
 * Finnish, Norwegian Bokmål, Danish, Lithuanian, Latvian, Slovak, Croatian,
 * Slovenian and Albanian are written; data/launched.ts says which of them are
 * served. All are Latin script: the site's own faces carry them (latin-ext).
 * Imports are relative so server routes can read this file.
 */
import { LAUNCHED_MARKETS } from './launched'
import type { PoolSlug } from './site'

export interface IntlUi {
  /** the closing headline over the sign-up prompt */
  start: string
  /** the sign-up button */
  cta: string
  /** label of the email field */
  email: string
  /** one line under the prompt; {crypto} becomes the smallest crypto top-up */
  note: string
  /** heading over the questions */
  faqTitle: string
  /** "from {price} per GB"; {price} becomes e.g. $0.99 */
  priceFrom: string
  /** heading of the block that links the market's other pages */
  more: string
  /** the "your IP right now" box */
  ipTitle: string
  ipCountry: string
  ipNote: string
  ipWait: string
  ipFail: string
}
export interface IntlMarket {
  code: string          // URL segment, e.g. 'vi'
  /** slug of the page this language starts from (its buying page): the footer's language list links it */
  home: string
  name: string          // English name
  nativeName: string    // the language's own name for itself
  dir: 'ltr' | 'rtl'
  hreflang: string
  /** the site's Latin display face has no glyphs for this language: headings use the text face or the system font */
  systemType: boolean
  ui: IntlUi
}
export interface IntlSection { h2: string; html: string }
export interface IntlFaq { q: string; a: string }
export interface IntlPage {
  market: string
  slug: string
  /** pages of the same group in other markets are its language alternates; unique within a market */
  group: string
  /** short link text in the block of related pages (the h1 when absent) */
  nav?: string
  /** whose "from" price the page shows: the group when it is a pool, else datacenter (the lowest) */
  pool?: PoolSlug
  /** the searches this page is written for, main keyword first. Not rendered: the checkers read it */
  keywords?: string[]
  /** a live box under the lead */
  tool?: 'my-ip'
  title: string
  description: string
  h1: string
  lead: string
  sections: IntlSection[]
  faqs: IntlFaq[]
}

const WRITTEN_MARKETS: IntlMarket[] = [
  {
    code: 'fi', home: 'osta-proxy', name: 'Finnish', nativeName: 'Suomi', dir: 'ltr', hreflang: 'fi', systemType: false,
    ui: {
      start: 'Aloita nyt',
      cta: 'Hanki proxy',
      email: 'Aloita sähköpostiosoitteellasi',
      note: 'Pelkkä sähköposti riittää, kryptotalletus alkaen {crypto}',
      faqTitle: 'Usein kysytyt kysymykset',
      priceFrom: 'Alkaen {price} / GB',
      more: 'Muut suomenkieliset sivut',
      ipTitle: 'Nykyinen IP-osoitteesi',
      ipCountry: 'Maa',
      ipNote: 'Tämän osoitteen verkkosivustot näkevät juuri nyt. Avaa tämä sivu proxyn kautta, niin tässä näkyy proxyn lähtevä IP-osoite.',
      ipWait: 'Tarkistetaan…',
      ipFail: 'IP-osoitetta ei voitu lukea. Lataa sivu uudelleen.',
    },
  },
  {
    code: 'no', home: 'kjope-proxy', name: 'Norwegian (Bokmål)', nativeName: 'Norsk', dir: 'ltr', hreflang: 'no', systemType: false,
    ui: {
      start: 'Kom i gang nå',
      cta: 'Få proxy',
      email: 'Start med e-postadressen din',
      note: 'Bare e-post, innskudd med kryptovaluta fra {crypto}',
      faqTitle: 'Vanlige spørsmål',
      priceFrom: 'Fra {price} per GB',
      more: 'Andre sider på norsk',
      ipTitle: 'Din nåværende IP-adresse',
      ipCountry: 'Land',
      ipNote: 'Dette er adressen nettsteder ser akkurat nå. Åpner du denne siden gjennom proxyen, vises proxyens utgående IP-adresse her.',
      ipWait: 'Sjekker…',
      ipFail: 'Kunne ikke lese IP-adressen. Last inn siden på nytt.',
    },
  },
  {
    code: 'da', home: 'koeb-proxy', name: 'Danish', nativeName: 'Dansk', dir: 'ltr', hreflang: 'da', systemType: false,
    ui: {
      start: 'Kom i gang nu',
      cta: 'Få proxy',
      email: 'Start med din e-mail',
      note: 'Kun e-mail, indbetaling med krypto fra {crypto}',
      faqTitle: 'Ofte stillede spørgsmål',
      priceFrom: 'Fra {price} pr. GB',
      more: 'Andre sider på dansk',
      ipTitle: 'Din nuværende IP-adresse',
      ipCountry: 'Land',
      ipNote: 'Det er den adresse, websites ser lige nu. Åbner du siden gennem din proxy, vises proxyens udgående IP-adresse her.',
      ipWait: 'Tjekker…',
      ipFail: 'IP-adressen kunne ikke læses. Genindlæs siden.',
    },
  },
  {
    code: 'lt', home: 'pirkti-proxy', name: 'Lithuanian', nativeName: 'Lietuvių', dir: 'ltr', hreflang: 'lt', systemType: false,
    ui: {
      start: 'Pradėkite dabar',
      cta: 'Gauti proxy',
      email: 'Pradėkite su savo el. paštu',
      note: 'Tik el. paštas, papildymas kriptovaliuta nuo {crypto}',
      faqTitle: 'Dažniausi klausimai',
      priceFrom: 'Nuo {price} už GB',
      more: 'Kiti puslapiai lietuvių kalba',
      ipTitle: 'Jūsų dabartinis IP adresas',
      ipCountry: 'Šalis',
      ipNote: 'Šį adresą dabar mato svetainės. Atidarykite šį puslapį per proxy, ir čia matysite proxy išeinantį IP adresą.',
      ipWait: 'Tikrinama…',
      ipFail: 'Nepavyko nuskaityti IP adreso. Įkelkite puslapį iš naujo.',
    },
  },
  {
    code: 'lv', home: 'proxy-pirkt', name: 'Latvian', nativeName: 'Latviešu', dir: 'ltr', hreflang: 'lv', systemType: false,
    ui: {
      start: 'Sāciet tagad',
      cta: 'Iegūt proxy',
      email: 'Sāciet ar savu e-pastu',
      note: 'Tikai e-pasts, papildināšana ar kriptovalūtu no {crypto}',
      faqTitle: 'Biežāk uzdotie jautājumi',
      priceFrom: 'No {price} par GB',
      more: 'Citas lapas latviešu valodā',
      ipTitle: 'Jūsu pašreizējā IP adrese',
      ipCountry: 'Valsts',
      ipNote: 'Šo adresi tīmekļa vietnes redz tieši tagad. Atveriet šo lapu caur proxy, un šeit redzēsiet proxy izejošo IP adresi.',
      ipWait: 'Pārbauda…',
      ipFail: 'Neizdevās nolasīt IP adresi. Pārlādējiet lapu.',
    },
  },
  {
    code: 'sk', home: 'kupit-proxy', name: 'Slovak', nativeName: 'Slovenčina', dir: 'ltr', hreflang: 'sk', systemType: false,
    ui: {
      start: 'Začnite hneď',
      cta: 'Získať proxy',
      email: 'Začnite so svojím e-mailom',
      note: 'Stačí e-mail, vklad v kryptomene od {crypto}',
      faqTitle: 'Časté otázky',
      priceFrom: 'Od {price} za GB',
      more: 'Ďalšie stránky v slovenčine',
      ipTitle: 'Vaša aktuálna IP adresa',
      ipCountry: 'Krajina',
      ipNote: 'Túto adresu práve vidia webové stránky. Otvorte túto stránku cez proxy a uvidíte tu výstupnú IP adresu proxy.',
      ipWait: 'Overujeme…',
      ipFail: 'IP adresu sa nepodarilo načítať. Obnovte stránku.',
    },
  },
  {
    code: 'hr', home: 'kupiti-proxy', name: 'Croatian', nativeName: 'Hrvatski', dir: 'ltr', hreflang: 'hr', systemType: false,
    ui: {
      start: 'Započnite odmah',
      cta: 'Nabavite proxy',
      email: 'Započnite svojom e-mail adresom',
      note: 'Samo e-mail, uplata kriptovalutom od {crypto}',
      faqTitle: 'Česta pitanja',
      priceFrom: 'Od {price} po GB',
      more: 'Ostale stranice na hrvatskom',
      ipTitle: 'Vaša trenutačna IP adresa',
      ipCountry: 'Država',
      ipNote: 'Ovo je adresa koju web-stranice sada vide. Otvorite ovu stranicu preko proxyja i ovdje ćete vidjeti izlaznu IP adresu proxyja.',
      ipWait: 'Provjeravamo…',
      ipFail: 'IP adresu nije moguće očitati. Ponovno učitajte stranicu.',
    },
  },
  {
    code: 'sl', home: 'kupi-proxy', name: 'Slovenian', nativeName: 'Slovenščina', dir: 'ltr', hreflang: 'sl', systemType: false,
    ui: {
      start: 'Začnite zdaj',
      cta: 'Pridobite proxy',
      email: 'Začnite s svojim e-poštnim naslovom',
      note: 'Samo e-pošta, polog s kriptovaluto od {crypto}',
      faqTitle: 'Pogosta vprašanja',
      priceFrom: 'Od {price} na GB',
      more: 'Druge strani v slovenščini',
      ipTitle: 'Vaš trenutni IP-naslov',
      ipCountry: 'Država',
      ipNote: 'Ta naslov zdaj vidijo spletna mesta. Odprite to stran prek proxyja in tukaj boste videli izhodni IP-naslov proxyja.',
      ipWait: 'Preverjamo…',
      ipFail: 'IP-naslova ni bilo mogoče prebrati. Znova naložite stran.',
    },
  },
  {
    code: 'sq', home: 'blej-proxy', name: 'Albanian', nativeName: 'Shqip', dir: 'ltr', hreflang: 'sq', systemType: false,
    ui: {
      start: 'Filloni tani',
      cta: 'Merrni proxy',
      email: 'Filloni me email-in tuaj',
      note: 'Vetëm email, rimbushje me kripto nga {crypto}',
      faqTitle: 'Pyetje të shpeshta',
      priceFrom: 'Nga {price} për GB',
      more: 'Faqe të tjera në shqip',
      ipTitle: 'Adresa juaj IP aktuale',
      ipCountry: 'Shteti',
      ipNote: 'Kjo është adresa që faqet e internetit shohin tani. Hapeni këtë faqe përmes proxy-t dhe këtu do të shfaqet IP-ja dalëse e proxy-t.',
      ipWait: 'Po kontrollohet…',
      ipFail: 'Adresa IP nuk u lexua. Ringarkoni faqen.',
    },
  },
]

/** The languages that are served. */
export const INTL_MARKETS: IntlMarket[] = WRITTEN_MARKETS.filter(m => LAUNCHED_MARKETS.includes(m.code))

/** English page each group maps to (x-default); a group without one has no English twin. */
export const GROUP_EN: Record<string, string> = {
  home: '/',
  residential: '/rotating-residential-proxies',
  mobile: '/4g-mobile-proxies',
  datacenter: '/rotating-datacenter-proxies',
}

export function findMarket(code: string): IntlMarket | undefined {
  return INTL_MARKETS.find(m => m.code === code)
}
