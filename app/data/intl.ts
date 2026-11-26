/**
 * Native-language pages (pSEO schema), rendered at /<market>/<slug> by
 * app/pages/[market]/[slug].vue. The owner split the language families across
 * his three new sites on 2026-11-26: BurnerProxy carries Chinese (simplified
 * and traditional), Japanese, Korean, Vietnamese, Thai, Indonesian, Malay and
 * Hindi. The markets are set; INTL_PAGES stays empty until his keyword
 * research per language arrives. Copy is written natively for this site;
 * never machine-copied from another of his sites (the same text on several
 * domains reads as duplicate content). CJK, Thai and Devanagari text falls
 * back to the visitor's system fonts (the site's own faces are Latin).
 */
export interface IntlMarket {
  code: string          // URL segment, e.g. 'ru'
  name: string          // English name, e.g. 'Russian'
  nativeName: string    // e.g. 'Русский'
  dir: 'ltr' | 'rtl'
  hreflang: string      // e.g. 'ru'
  ui: { start: string; note: string; faqTitle: string }  // the few interface words on a native page
}
export interface IntlPage {
  market: string
  slug: string
  group: string         // pages that are translations of each other share a group
  title: string
  description: string
  h1: string
  lead: string
  sections: Array<{ h2: string; html: string }>
  faqs: Array<{ q: string; a: string }>
}

export const INTL_MARKETS: IntlMarket[] = [
  { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文', dir: 'ltr', hreflang: 'zh-CN', ui: { start: '开始使用', note: '只需一个邮箱和 5 美元加密货币', faqTitle: '常见问题' } },
  { code: 'zh-TW', name: 'Chinese (Traditional)', nativeName: '繁體中文', dir: 'ltr', hreflang: 'zh-TW', ui: { start: '立即開始', note: '只需一個電子郵件和 5 美元加密貨幣', faqTitle: '常見問題' } },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr', hreflang: 'ja', ui: { start: '今すぐ始める', note: 'メールアドレスと 5 ドル分の暗号資産だけで始められます', faqTitle: 'よくある質問' } },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr', hreflang: 'ko', ui: { start: '지금 시작하기', note: '이메일과 암호화폐 5달러면 충분합니다', faqTitle: '자주 묻는 질문' } },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', dir: 'ltr', hreflang: 'vi', ui: { start: 'Bắt đầu ngay', note: 'Chỉ cần email và 5 USD bằng tiền mã hóa', faqTitle: 'Câu hỏi thường gặp' } },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', dir: 'ltr', hreflang: 'th', ui: { start: 'เริ่มต้นใช้งาน', note: 'แค่อีเมลและคริปโต 5 ดอลลาร์', faqTitle: 'คำถามที่พบบ่อย' } },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr', hreflang: 'id', ui: { start: 'Mulai sekarang', note: 'Cukup email dan kripto senilai $5', faqTitle: 'Pertanyaan umum' } },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', dir: 'ltr', hreflang: 'ms', ui: { start: 'Mula sekarang', note: 'Hanya e-mel dan kripto bernilai $5', faqTitle: 'Soalan lazim' } },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', hreflang: 'hi', ui: { start: 'अभी शुरू करें', note: 'बस एक ईमेल और $5 की क्रिप्टो', faqTitle: 'अक्सर पूछे जाने वाले प्रश्न' } },
]
export const INTL_PAGES: IntlPage[] = []

/** English page each group maps to (x-default); a group without one has no English twin. */
export const GROUP_EN: Record<string, string> = {
  residential: '/residential-proxies',
  mobile: '/mobile-proxies',
  datacenter: '/datacenter-proxies',
}

export function findMarket(code: string): IntlMarket | undefined {
  return INTL_MARKETS.find(m => m.code === code)
}
export function findIntlPage(market: string, slug: string): IntlPage | undefined {
  return INTL_PAGES.find(p => p.market === market && p.slug === slug)
}
export function alternatesOf(group: string): IntlPage[] {
  return INTL_PAGES.filter(p => p.group === group)
}
