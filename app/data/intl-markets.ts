/**
 * The languages of the native pages and the few interface words a native page
 * needs around its copy. Kept apart from the pages themselves (intl.ts and
 * intl-pages/): the footer and the page view import this file, so a visitor's
 * browser never downloads the text of every page in every language.
 * Chinese is not aimed at mainland China (Google is not used there): the
 * simplified pages are for readers in Singapore, Malaysia and Hong Kong, the
 * traditional pages for Taiwan and Hong Kong, hence the script hreflangs.
 * Imports are relative so server routes can read this file.
 */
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

export const INTL_MARKETS: IntlMarket[] = [
  {
    code: 'vi', home: 'mua-proxy', name: 'Vietnamese', nativeName: 'Tiếng Việt', dir: 'ltr', hreflang: 'vi', systemType: true,
    ui: {
      start: 'Bắt đầu ngay',
      cta: 'Nhận proxy',
      email: 'Bắt đầu bằng email của bạn',
      note: 'Chỉ cần email, nạp từ {crypto} bằng tiền mã hóa',
      faqTitle: 'Câu hỏi thường gặp',
      priceFrom: 'Từ {price} mỗi GB',
      more: 'Các trang khác bằng tiếng Việt',
      ipTitle: 'Địa chỉ IP hiện tại của bạn',
      ipCountry: 'Quốc gia',
      ipNote: 'Đây là địa chỉ mà trang web đang nhìn thấy. Mở trang này qua proxy thì IP hiển thị ở đây là IP đầu ra của proxy.',
      ipWait: 'Đang kiểm tra…',
      ipFail: 'Chưa đọc được địa chỉ IP. Hãy tải lại trang.',
    },
  },
  {
    code: 'ja', home: 'purokishi-kounyuu', name: 'Japanese', nativeName: '日本語', dir: 'ltr', hreflang: 'ja', systemType: true,
    ui: {
      start: '今すぐ始める',
      cta: 'プロキシを使う',
      email: 'メールアドレスを入力して開始',
      note: 'メールアドレスだけで登録、暗号資産なら {crypto} から',
      faqTitle: 'よくある質問',
      priceFrom: '1GB あたり {price} から',
      more: '日本語のほかのページ',
      ipTitle: '現在の IP アドレス',
      ipCountry: '国・地域',
      ipNote: 'これがウェブサイトから見えているアドレスです。プロキシ経由でこのページを開くと、プロキシの出口 IP が表示されます。',
      ipWait: '確認中…',
      ipFail: 'IP アドレスを取得できませんでした。ページを再読み込みしてください。',
    },
  },
  {
    code: 'id', home: 'beli-proxy', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr', hreflang: 'id', systemType: false,
    ui: {
      start: 'Mulai sekarang',
      cta: 'Dapatkan proxy',
      email: 'Mulai dengan email Anda',
      note: 'Cukup email, isi saldo kripto mulai {crypto}',
      faqTitle: 'Pertanyaan umum',
      priceFrom: 'Mulai {price} per GB',
      more: 'Halaman lain dalam bahasa Indonesia',
      ipTitle: 'Alamat IP Anda saat ini',
      ipCountry: 'Negara',
      ipNote: 'Inilah alamat yang dilihat situs web sekarang. Buka halaman ini lewat proxy, maka IP yang tampil adalah IP keluar proxy tersebut.',
      ipWait: 'Memeriksa…',
      ipFail: 'Alamat IP belum terbaca. Muat ulang halaman ini.',
    },
  },
  {
    code: 'ko', home: 'peurokshi-gumae', name: 'Korean', nativeName: '한국어', dir: 'ltr', hreflang: 'ko', systemType: true,
    ui: {
      start: '지금 시작하기',
      cta: '프록시 받기',
      email: '이메일로 시작하기',
      note: '이메일만 있으면 가입, 암호화폐는 {crypto}부터',
      faqTitle: '자주 묻는 질문',
      priceFrom: 'GB당 {price}부터',
      more: '다른 한국어 페이지',
      ipTitle: '현재 내 IP 주소',
      ipCountry: '국가',
      ipNote: '웹사이트가 지금 보고 있는 주소입니다. 프록시를 설정한 뒤 이 페이지를 열면 프록시의 출구 IP가 표시됩니다.',
      ipWait: '확인 중…',
      ipFail: 'IP 주소를 불러오지 못했습니다. 페이지를 새로 고쳐 주세요.',
    },
  },
  {
    code: 'zh', home: 'daili-ip-goumai', name: 'Chinese (Simplified)', nativeName: '简体中文', dir: 'ltr', hreflang: 'zh-Hans', systemType: true,
    ui: {
      start: '开始使用',
      cta: '获取代理',
      email: '输入邮箱即可开始',
      note: '只需一个邮箱，加密货币充值 {crypto} 起',
      faqTitle: '常见问题',
      priceFrom: '每 GB {price} 起',
      more: '更多中文页面',
      ipTitle: '你当前的 IP 地址',
      ipCountry: '所在国家或地区',
      ipNote: '这是网站现在看到的地址。通过代理打开本页，这里显示的就是代理的出口 IP。',
      ipWait: '正在检测…',
      ipFail: '暂时无法读取 IP 地址，请刷新页面重试。',
    },
  },
  {
    code: 'zh-TW', home: 'daili-ip-goumai', name: 'Chinese (Traditional)', nativeName: '繁體中文', dir: 'ltr', hreflang: 'zh-Hant', systemType: true,
    ui: {
      start: '立即開始',
      cta: '取得代理',
      email: '輸入電子郵件即可開始',
      note: '只需要一個電子郵件，加密貨幣儲值 {crypto} 起',
      faqTitle: '常見問題',
      priceFrom: '每 GB {price} 起',
      more: '更多中文頁面',
      ipTitle: '你目前的 IP 位址',
      ipCountry: '所在國家或地區',
      ipNote: '這是網站現在看到的位址。透過代理開啟本頁，這裡顯示的就是代理的出口 IP。',
      ipWait: '偵測中…',
      ipFail: '暫時無法讀取 IP 位址，請重新整理頁面再試一次。',
    },
  },
  {
    code: 'th', home: 'buy-proxy', name: 'Thai', nativeName: 'ไทย', dir: 'ltr', hreflang: 'th', systemType: true,
    ui: {
      start: 'เริ่มต้นใช้งาน',
      cta: 'รับพร็อกซี่',
      email: 'เริ่มต้นด้วยอีเมลของคุณ',
      note: 'ใช้แค่อีเมล เติมเงินด้วยคริปโตเริ่มต้น {crypto}',
      faqTitle: 'คำถามที่พบบ่อย',
      priceFrom: 'เริ่มต้น {price} ต่อ GB',
      more: 'หน้าอื่น ๆ ภาษาไทย',
      ipTitle: 'IP ของคุณตอนนี้',
      ipCountry: 'ประเทศ',
      ipNote: 'นี่คือที่อยู่ที่เว็บไซต์มองเห็นอยู่ตอนนี้ หากเปิดหน้านี้ผ่านพร็อกซี่ IP ที่แสดงจะเป็น IP ขาออกของพร็อกซี่',
      ipWait: 'กำลังตรวจสอบ…',
      ipFail: 'ยังอ่าน IP ไม่ได้ ลองโหลดหน้านี้ใหม่อีกครั้ง',
    },
  },
  {
    code: 'ms', home: 'beli-proxy', name: 'Malay', nativeName: 'Bahasa Melayu', dir: 'ltr', hreflang: 'ms', systemType: false,
    ui: {
      start: 'Mula sekarang',
      cta: 'Dapatkan proxy',
      email: 'Mulakan dengan e-mel anda',
      note: 'Hanya e-mel, tambah nilai kripto dari {crypto}',
      faqTitle: 'Soalan lazim',
      priceFrom: 'Dari {price} setiap GB',
      more: 'Halaman lain dalam bahasa Melayu',
      ipTitle: 'Alamat IP anda sekarang',
      ipCountry: 'Negara',
      ipNote: 'Inilah alamat yang dilihat oleh laman web sekarang. Buka halaman ini melalui proxy dan IP yang dipaparkan ialah IP keluar proxy itu.',
      ipWait: 'Sedang menyemak…',
      ipFail: 'Alamat IP belum dapat dibaca. Muat semula halaman ini.',
    },
  },
  {
    code: 'hi', home: 'proxy-server', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', hreflang: 'hi', systemType: true,
    ui: {
      start: 'अभी शुरू करें',
      cta: 'प्रॉक्सी लें',
      email: 'अपने ईमेल से शुरू करें',
      note: 'बस एक ईमेल, क्रिप्टो से {crypto} से शुरुआत',
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
      priceFrom: '{price} प्रति GB से',
      more: 'हिन्दी के अन्य पेज',
      ipTitle: 'आपका मौजूदा IP पता',
      ipCountry: 'देश',
      ipNote: 'वेबसाइटें अभी यही पता देख रही हैं। इस पेज को प्रॉक्सी के ज़रिए खोलें तो यहाँ प्रॉक्सी का निकास IP दिखेगा।',
      ipWait: 'जाँच हो रही है…',
      ipFail: 'IP पता नहीं पढ़ा जा सका। पेज दोबारा लोड करें।',
    },
  },
]

/** English page each group maps to (x-default); a group without one has no English twin. */
export const GROUP_EN: Record<string, string> = {
  home: '/',
  residential: '/residential-proxies',
  mobile: '/mobile-proxies',
  datacenter: '/datacenter-proxies',
}

export function findMarket(code: string): IntlMarket | undefined {
  return INTL_MARKETS.find(m => m.code === code)
}
