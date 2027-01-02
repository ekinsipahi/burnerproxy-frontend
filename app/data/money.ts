/**
 * What the five product pages say, rendered by app/pages/[slug].vue. Each page
 * is written for one buyer: the home IP, one address for a whole pool, the
 * carrier IP, the server IP, the SOCKS5 login. Name, directory and pools of a
 * page stand in products.ts, its date in pages.ts.
 * Words between backticks are set as code, [words](/address) is a link.
 * Prices: "from" only; the rates by top-up size are in the dashboard.
 */
import { ANDROID, API_OPEN, CHECKED_POOLS, EXITS, SOCKS_CHECK, SSH_SOCKS, TALLY, TWO_PASS } from './samples'
import { FACTS, LADDERS, usd, type PoolSlug } from './site'

export interface MoneySection {
  h2: string
  /** For a link straight to this section. */
  id?: string
  /** Two columns by default. `wide`: heading above, the rest below it. `raised`: the same on a lighter ground. `amber`: the loud band. */
  look?: 'wide' | 'raised' | 'amber'
  text?: string[]
  chips?: string[]
  steps?: string[]
  rows?: Array<[string, string]>
  cards?: Array<{ t: string; d: string; price?: PoolSlug; to?: string; label?: string }>
  code?: { file: string; body: string; lang?: 'shell' | 'python' | 'output' }
  /** A drawing or table with a component of its own. */
  part?: 'fan' | 'countries' | 'bill' | 'tools' | 'coins'
  after?: string[]
  /** The line in a few rows, in a terminal window next to the steps. */
  spec?: Array<[string, string]>
}
export interface MoneyFaq { q: string; a: string; link?: { to: string; label: string } }
export interface MoneyPage {
  slug: string
  /** Empty on the pages that stand for all three pools. */
  pool?: PoolSlug
  title: string
  description: string
  h1: string
  lead: string
  /** What stands beside the first heading. */
  aside: 'log' | 'diff' | 'minutes' | 'tally' | 'handshake'
  sections: MoneySection[]
  faqTitle: string
  faqs: MoneyFaq[]
  next: Array<{ to: string; t: string; d: string }>
  /** The last heading: plain words, then the lit ones. */
  closing: [string, string]
}

const from = (pool: PoolSlug) => `${usd(Math.min(...LADDERS[pool].map(step => step[1])))}/GB`
const rate = (pool: PoolSlug) => Math.min(...LADDERS[pool].map(step => step[1]))
/** The rate of the smallest top-up. It is not printed, only what a small amount comes to. */
const entry = (pool: PoolSlug) => LADDERS[pool][0]![1]
/** Whole gigabytes a small top-up buys at that rate. */
const least = (pool: PoolSlug, amount: number) => Math.floor(amount / entry(pool))
const { minCrypto, minCard, stickyMinMinutes: min, stickyMaxMinutes: max } = FACTS
const bonus = `${FACTS.firstTopUpBonusPct}%`
const smallest: [string, string] = ['smallest', `$${minCrypto} crypto, $${minCard} card`]
const login: [string, string] = ['login', 'username and password']

export const MONEY_PAGES: MoneyPage[] = [
  {
    slug: 'rotating-residential-proxies',
    pool: 'residential',
    title: 'Buy rotating residential proxies per GB, not per IP | BurnerProxy',
    description: `Home IPs by the gigabyte: ${FACTS.pool} in ${FACTS.countries} countries behind one login, new with each connection or held for up to ${max} minutes. From $${minCrypto} in crypto, ${from('residential')} and up.`,
    h1: `Buy rotating residential proxies: ${FACTS.pool} home lines, one login for all of them`,
    lead: 'Each new connection goes out over somebody’s home internet line, and the site writes down a household in the country you picked. You keep one username, one password, and your own IP to yourself.',
    aside: 'log',
    sections: [
      {
        look: 'amber',
        h2: 'Good for',
        chips: ['Pages that look different abroad', 'Logins and carts on a held IP', 'Stock and prices in another city', 'Sites that turn servers away'],
      },
      {
        h2: 'Which proxy? Residential, if the site looks twice',
        text: [
          'An internet provider gives an address to a household, and that is a residential IP. Many sites look up who owns an address before they answer, and some treat a hosting company differently from a home.',
          'Only the address changes. The site sees a home IP. Residential proxy users still bring their own cookies, their own headers and their own rhythm of clicks, and a site reads those too.',
          'For Google result pages take [mobile, on a held IP](/4g-mobile-proxies). For big files from a site that lets servers in, [datacenter proxies](/rotating-datacenter-proxies) do the same work for less.',
        ],
      },
      {
        h2: 'Residential IPs: rotating proxies by default, held ones on request',
        text: [
          'Proxy, rotating, residential: three words, one setting. Leave the hold time empty and every connection starts from another home. With residential proxies rotating behind [one backconnect address](/backconnect-proxies), your script keeps no list and weeds out no dead entries. Say it in the other order, proxy, residential, rotating, and it is still that one setting.',
          'A residential rotating proxy depends on people, and people unplug things. When somebody turns off a router, that exit is gone in the middle of a page. Give each request a timeout and [a retry that leaves from another IP](/python-proxy#retries), and it stops mattering.',
          'Some shops say rotational residential proxies. Same thing, two letters more.',
        ],
      },
      {
        h2: `Sticky residential proxies: ${min} to ${max} minutes on one home`,
        text: ['Use residential proxies with sticky sessions wherever a site expects the second click from the address of the first: an account, a cart, a form on three pages. You set the minutes, and each connection with that entry leaves from the same home.'],
        rows: [
          ['no hold', 'Price lists, catalogue pages, stock checks. No page knows about the last one.'],
          ['10 min', 'A cart, a quote, a form with an upload.'],
          ['30 min', 'A login with some work behind it.'],
          [`${max} min`, 'The longest there is. Then the line moves to another home in the same country.'],
        ],
        after: ['A residential sticky proxy is no product of its own, only an entry with a number of minutes in it. And a sticky residential proxy is as reliable as the household behind it. If that home goes offline early, the line moves on early. One entry holds one home, so ten visitors at the same time need ten entries. The list builder writes up to 3,000.'],
      },
      {
        h2: 'Residential proxy: buy traffic, not addresses',
        text: [
          'What a residential IP proxy service rents out is the way through a home line, counted in gigabytes. If you buy residential IP proxy traffic, the homes behind it come and go, and none of them holds still for a price tag. That is why most shops sell residential proxies per GB.',
          'So "residential proxies for sale" is an odd sign for a shop like this one. When you buy residential rotating proxies there is nothing to carry home, and no list to download. People who buy residential proxy servers by the dozen want a dozen exits. One line has more.',
          'When a program asks for a residential proxy server, give it the HOST:PORT from your dashboard. It is the only server in the picture. Behind it stand routers in hallways.',
        ],
      },
      {
        h2: 'Residential proxies: buy them in five lines',
        look: 'raised',
        steps: [
          'Your email, and a password you make up. No ID check, no phone.',
          `Put $${minCrypto} in the wallet with crypto, or $${minCard} with a card. We add ${bonus} to the first top-up.`,
          `Open a residential line. It wants to see about 1 GB of credit, and $${minCrypto} passes.`,
          'Set the country, maybe a city, and rotate or hold. Out comes HOST:PORT with a login.',
          'Paste it into your tool. The bytes that go through come off the wallet, and the rest of the money stays in it.',
        ],
        code: {
          file: 'if the dashboard were a shell',
          lang: 'output',
          body: `$ buy proxy --residential --country us --hold 30
HOST:PORT:USER:PASS
# one home in the US, for 30 minutes

$ buy proxies --residential --count 10 --hold 10
HOST:PORT:USER-1:PASS
HOST:PORT:USER-2:PASS
...
# ten homes at the same time, each for ten minutes`,
        },
        spec: [
          ['ips', 'home internet lines, IPv4'],
          ['where', `${FACTS.countries} countries, often by city`],
          ['one IP', `new per connection, or held ${min} to ${max} min`],
          ['speaks', 'HTTP, HTTPS, SOCKS5'],
          login,
          ['billing', `per GB, from ${from('residential')}`],
          smallest,
          ['not here', 'one home reserved for you'],
        ],
      },
      {
        h2: 'Rotating residential proxy price: what four jobs come to',
        text: ['Your rate, times what goes through the line. There is no more to the sum than that. At the lowest rate:'],
        rows: [
          ['0.5 GB', `5,000 catalogue pages of 100 KB, without the pictures: from ${usd(rate('residential') * 0.5)}.`],
          ['4 GB', `200 logins in a browser, ten pages each, 2 MB a page: from ${usd(rate('residential') * 4)}.`],
          ['30 GB', `1,000 products in ten cities, 100 KB each, every day of a month: from ${usd(rate('residential') * 30)}.`],
          ['100 GB', `50,000 pages in a browser that loads every picture, 2 MB each: from ${usd(rate('residential') * 100)}.`],
        ],
        after: ['That is the low end. With only a small top-up behind you a gigabyte costs more, and you see how much before you pay. Rotating residential proxy pricing has no extras here: country, city, hold time and SOCKS5 are in the rate. [5, 10, 50 and 100 GB, pool by pool](/pricing#amounts)'],
      },
      {
        h2: 'Cheap residential proxies: what moves the price per gigabyte',
        text: [
          'With rotating residential proxies, price and pace are two different things. One home for an hour or a new one every second: the meter counts bytes.',
          `The residential proxy price is one number per gigabyte. One big top-up lowers it for good, and small ones after that do not raise it. ${usd(rate('residential'))} is the lowest step. The whole table is in your dashboard.`,
          'So this is how to get rotating residential proxies cheap: one larger top-up instead of five small ones. Credit has no date on it, so the larger one loses you nothing.',
          'The other way to buy cheap residential proxy traffic is to need less of it. Even the cheapest residential proxy cannot beat a request you never sent. Skip images and video, keep what you already loaded, and the same gigabyte goes further. [What a gigabyte is in pages](/pricing#sum)',
          'If you buy cheap residential proxies and every third page comes back as an error, you pay for three and get two. And on a site that would have answered a server, the best cheap residential proxies still cost too much.',
        ],
      },
      {
        h2: 'A residential proxy network is as big as your country in it',
        text: [`Residential proxy networks like to print one large number. Here it is ${FACTS.pool} IPs in ${FACTS.countries} countries. The number you need is smaller: how many of them are where you want to be. You set the country for each entry, and a city where the pool has enough homes in it. [The pool, country by country](/locations)`],
        part: 'countries',
      },
      {
        h2: 'The best residential proxy providers can answer five questions',
        text: ['Titles like "Best residential proxy providers 2027" and "Top residential proxy providers 2027" promise what no list can know: whether your site answers. The best residential proxies for one site may get a captcha from the next. So put these to the best residential proxy service on the list, and to anybody else who sells you residential proxies, provider or reseller:'],
        steps: [
          'Can I start with a few dollars, or only with a plan?',
          'What happens to the traffic I do not use?',
          'How long can I hold one home, and who ends it?',
          'Are the exits shared? If the answer is no, ask how that works with millions of homes.',
          'What do you store about me, and about the pages I open?',
        ],
        after: [
          'Residential proxy services that want a call before they name a price have answered the first one. Our answers are on this page, and the last one has [a page of its own](/what-we-keep).',
          'Then stop reading about residential proxies, buy the smallest amount and test. Two hundred requests to your own site separate the best rotating residential proxies from the well reviewed ones. The best residential proxy provider has no problem with selling you just those two hundred.',
          'The word premium in "premium residential proxies" is not a measurement. A premium residential proxy has to do something the plain one does not. Ask what, and ask for a number.',
        ],
      },
      {
        h2: 'What this residential proxy service does not sell',
        rows: [
          ['Unlimited residential proxies', 'An offer of "rotating residential proxy, unlimited bandwidth" at one flat price keeps its limit somewhere else: in the threads, in the speed, or in the words fair use. An unlimited residential proxy is not sold here. The meter counts bytes and ignores rotations.'],
          ['Monthly residential proxies', 'A subscription forgets at the end of the month what you did not use. A wallet does not. Nothing here renews and nothing expires.'],
        ],
      },
      {
        h2: 'Buy residential proxies with Litecoin, six other coins or a card',
        text: [
          `You pay into the wallet, not for a single residential proxy. Litecoin, Monero, Bitcoin, USDT, Ethereum, USDC and Solana are in the crypto checkout, from $${minCrypto}. [How the crypto part works](/crypto)`,
          'Buy residential proxies with LTC if the network fee matters to you, with XMR if the trail does. If you pay for a residential proxy, Monero is the coin whose public chain shows neither sender nor sum.',
          `A card starts at $${minCard}, on a page run by Stripe. If Stripe offers PayPal in your country, its button is on that page, and you can buy residential proxies with PayPal as well.`,
        ],
        part: 'coins',
      },
    ],
    faqTitle: 'Residential proxies: known questions',
    faqs: [
      { q: 'Is it silly to buy 1 residential proxy?', a: `No, one line is the normal order. $${minCrypto} opens it, and it reaches every country in the pool. There is no such thing here as a single residential proxy for sale, one home IP that stays yours for good.` },
      { q: 'Are these private residential proxies?', a: 'The login, the line and its gigabytes are private. The homes are shared with other customers. Taken literally, a private residential proxy would be a home that serves only you, and we have none of those.', link: { to: '/#private', label: 'What private means here' } },
      { q: 'Can I buy rotating residential proxy traffic once and stop?', a: 'Yes. Nothing renews, so there is nothing to cancel. What is left in the wallet waits there until you come back.' },
      { q: 'What is a 4G residential proxy?', a: 'A mobile residential proxy is two products in one name. Residential IPs come from home lines, 4G IPs from phone carriers. A "rotating residential mobile proxy" is the same mix with one more word. A shop that offers 4G residential proxies nearly always means the second, and so does one with mobile residential proxies. Here each kind has its own pool and its own price.', link: { to: '/4g-mobile-proxies', label: '4G and 5G mobile proxies' } },
      { q: 'Does a residential proxy work in Chrome?', a: 'Yes, through the HTTP entry. Chrome has no way to hand over a SOCKS5 password, so keep SOCKS5 for programs that have one.' },
      { q: 'Residential proxy, 1GB: how far does it go?', a: `About 10,000 pages of 100 KB, which is a script that skips the pictures. A browser that loads 2 MB for every page gets through 500. The smallest top-up, $${minCrypto}, is at least ${Math.floor(minCrypto / entry('residential'))} GB.` },
      { q: 'Where are the fast residential proxies?', a: 'In households with a good upload, because a page has to leave that home before it reaches you. That is quick enough for web pages and slow for films. For large files take a server IP.' },
      { q: 'Who has the cheapest residential proxies?', a: `To compare cheap rotating residential proxies, read the residential proxy pricing of each shop for three things: the rate per gigabyte, the smallest payment, and the day unused traffic expires. Here that is from ${usd(rate('residential'))}, $${minCrypto}, and never. A cheap residential proxy with a monthly minimum is dear for a small job. To buy residential proxies cheap, add up what the first month costs you, not the first gigabyte.` },
      { q: 'Is the cheapest residential proxy per GB also the cheapest per page?', a: 'Only if as many pages come back. Count a failed page like a full one and divide the rate by the share that arrives. With 95 pages in 100 you pay about 5% more than the tag says, with 60 in 100 two thirds more. That is how a cheap residential proxy per GB ends up dearer than the one next to it.' },
      { q: 'Rotating residential proxies, unlimited bandwidth, one flat price: real?', a: 'The price is real, and so is a limit you have not been told about. Ask the seller of residential rotating proxies, unlimited bandwidth on the label, what the line does after 100 GB in one day. The same question works on any list of the best residential proxies. Unlimited bandwidth is a headline until somebody answers it.' },
      { q: 'When I buy residential proxy server access, where does that server stand?', a: 'The one you type in is our gateway, and it is the same for everybody. The home behind it is not a server at all. It is a router, and somebody else watches films over it.' },
      { q: 'Do you have residential SOCKS5 proxies?', a: 'Every line is one. In a tool with a type menu choose SOCKS 5. Residential proxy lines answer there and on HTTP, with the same login.', link: { to: '/buy-socks5-proxies', label: 'What SOCKS5 carries and what it refuses' } },
    ],
    next: [
      { to: '/backconnect-proxies', t: 'Backconnect proxy service', d: 'How one address hands out all those homes.' },
      { to: '/4g-mobile-proxies', t: 'Buy 4G mobile proxies', d: `When the site is an app, from ${from('mobile')}.` },
      { to: '/rotating-datacenter-proxies', t: 'Rotating datacenter proxies', d: `When the site does not look at all, from ${from('datacenter')}.` },
    ],
    closing: ['Five dollars, one login,', 'and a different front door every time'],
  },
  {
    slug: 'backconnect-proxies',
    title: 'Backconnect proxy: buy rotating proxies, not lists | BurnerProxy',
    description: `Buy rotating proxies behind one backconnect address: home IPs in ${FACTS.countries} countries, mobile or server IPs, a new exit with each connection. From ${from('datacenter')}.`,
    h1: 'Backconnect rotating proxy: your script stops carrying a list',
    lead: 'A backconnect proxy is an address that never changes, in front of a pool that always does. Your script keeps a single HOST:PORT. Behind it every connection gets its own way out: a home, a phone network or a server.',
    aside: 'diff',
    sections: [
      {
        look: 'raised',
        h2: 'A backconnect proxy service is a list that somebody else looks after',
        text: ['With backconnect rotating proxies all you keep is the address. The gateway on the other side knows which exits are awake and hands your connection to one of them. With the proxies rotating over there, nothing on your computer has to be refreshed, tested or thrown away.'],
        part: 'fan',
      },
      {
        h2: 'How does a proxy rotate? By connection, not by request',
        text: ['The gateway picks an exit when a connection opens and keeps it until the connection closes. So it comes down to when your tool opens a new one:'],
        rows: [
          ['curl', 'With each command. Two pages of the same site in one command share a connection, and an IP.'],
          ['requests.get()', 'With each call.'],
          ['requests.Session()', 'Once per site. The connection stays open, so the IP stays too.'],
          ['a browser', 'Once or a few times per site, and it keeps them open while you read.'],
        ],
        after: ['For a proxy rotating every request, close the connection each time: send `Connection: close` over HTTP/1.1. When a rotating IP proxy service writes "per request", this is the small print. [Both cases in curl](/curl-proxy#exits)'],
      },
      {
        look: 'wide',
        h2: 'Rotating, sticky or non-rotating proxies: what a job wants',
        cards: [
          { t: 'Rotating proxy', d: 'Prices, listings, checks from many places: work that needs no memory. Leave the hold time empty.' },
          { t: 'Sticky proxy', d: `Logins and carts. A sticky session proxy stays with one exit: ${max} minutes at most on a home line, about 10 on a server, about one on a phone network. All sticky proxies end, and a home can go offline before its time.` },
          { t: 'Non-rotating proxy', d: 'One IP for months, for a partner whose firewall knows you by your address. That is a static proxy, rented by the piece. It is not sold here, in any pool.' },
        ],
      },
      {
        look: 'amber',
        h2: 'Best rotating proxy service? Count the exits yourself',
        text: ['Ask ten lists for the best rotating proxies and you get ten names. Send a rotating proxy provider thirty requests and you get a number.'],
        code: { file: 'exits.sh', body: EXITS },
        after: ['So the best proxy rotation service for your job is the one whose count comes out right, in the country you need. Thirty lines with a 1 in front are thirty exits. One line with a 30 in front is a proxy that does not rotate. The letters in "HQ rotating proxies" were typed by the seller. This count was not.'],
      },
      {
        look: 'wide',
        h2: 'Cheap rotating proxies: choose the pool, not the discount',
        text: ['Rotating proxies: buy at the lowest rate first, and move up when the site sends you away. The pools differ by more than any coupon would, and that is the whole trick to getting rotating proxies cheap.'],
        cards: [
          { t: 'The site sees a server', price: 'datacenter', d: 'Downloads, open data, test runs. The country can be set, the city cannot.', to: '/rotating-datacenter-proxies', label: 'Datacenter pool' },
          { t: 'The site sees a household', price: 'residential', d: 'Shops, local prices, logins on a held IP. Often down to the city.', to: '/rotating-residential-proxies', label: 'Residential pool' },
          { t: 'The site sees a phone network', price: 'mobile', d: 'Apps, social platforms, Google result pages on a held IP.', to: '/4g-mobile-proxies', label: '4G and 5G pool' },
        ],
        after: ['A cheap rotating proxy that gets turned away is the dear one. The error page goes through the line too, and you pay for it. In round numbers: [the rotating proxy price for 5, 10, 50 and 100 GB](/pricing#amounts)'],
      },
      {
        look: 'raised',
        h2: `How to buy rotating proxy traffic for $${minCrypto}`,
        steps: [
          'Give an email address and make up a password.',
          `Fill the wallet, with $${minCrypto} or more in crypto or $${minCard} or more by card. The first time you get ${bonus} extra.`,
          `Pick a pool and open a line. It takes about 1 GB of credit, and $${minCrypto} is enough in all three. An open line keeps that gigabyte of credit set aside. If you change your mind tomorrow and the rest is too little for the next pool, delete the first line, and what it has not used is free again.`,
          'Copy the address. It is the only rotating proxy server you will have to type in, and it does not change when the exits do.',
        ],
        after: ['For a rotating proxy, buy traffic and not ports. Shops that let you buy rotating proxy servers in packs of ten count slots. This one counts bytes.'],
        spec: [
          ['behind it', 'homes, phones or servers, IPv4'],
          ['where', `${FACTS.countries} countries on home lines, fewer on mobile`],
          ['one IP', 'until the connection closes, or on hold'],
          ['speaks', 'HTTP, HTTPS, SOCKS5'],
          login,
          ['billing', `per GB, from ${from('datacenter')}`],
          smallest,
          ['not here', 'an IP that never changes'],
        ],
      },
      {
        h2: 'Rotating proxies, unlimited bandwidth: find the second number',
        text: [
          'Unlimited rotating proxies are never unlimited in everything, because traffic costs the seller money. If you are about to buy "rotating proxy, unlimited bandwidth", do not pay before you know the other number: a count of threads, a speed, or an amount after which the line slows down. Some shops turn the words round, "unlimited bandwidth rotating proxies". The question stays the same.',
          'You will not find an unlimited rotating proxy here. The gigabyte is the number, and it stands next to the price. How often you rotate is your business.',
          'Our second number belongs to the datacenter pool: one of those lines takes only so many connections at the same time. [Where that ceiling is](/rotating-datacenter-proxies#connections)',
        ],
      },
    ],
    faqTitle: 'Backconnect proxies: known questions',
    faqs: [
      { q: 'What should I know before I buy backconnect proxy access?', a: 'Three numbers: how many pages, how heavy one is, and how many connections you keep open at once. The first two make the gigabytes. The third matters on datacenter lines, where each line has a ceiling.', link: { to: '/pricing#sum', label: 'Pages into gigabytes' } },
      { q: 'Should I buy backconnect proxies or a fixed list?', a: 'A list, if somebody has to know your IPs in advance. For everything else one address is less work: nothing to load, nothing to test, and nothing to buy again when half of it has died.' },
      { q: 'Backconnect proxy, backconnect rotating proxy: two products or one?', a: 'One, and rotating gateway is its third name. What makes the difference is the pool behind the address: homes, phones or servers.' },
      { q: 'Which are the cheapest rotating proxies here?', a: `The datacenter ones, from ${from('datacenter')}. They are the right ones as long as the site does not mind a server.` },
      { q: 'Do I get an IPv4 rotating proxy or an IPv6 one?', a: 'IPv4, in all three pools. IPv6 exits are not sold.' },
      { q: 'I typed "buy proxy, rotating" and landed here. Is this it?', a: 'Yes. Behind this one address sits a proxy rotating IP by IP, a new one with each connection. You set nothing for that. You set something only when you want an IP to stay.' },
      { q: 'Does a rotating IP proxy let me pick the next IP?', a: 'No. You pick the pool, the country and often the city. The gateway picks the exit.' },
      { q: 'If I buy rotating proxy server access, is the server mine?', a: 'No. The gateway and the exits are shared with other customers. Yours are the login, the line and its gigabytes.' },
      { q: 'What if an exit dies in the middle of a page?', a: 'That connection breaks, and the next one gets another exit. One retry is all the code it takes.', link: { to: '/python-proxy#retries', label: 'A retry in Python' } },
    ],
    next: [
      { to: '/buy-socks5-proxies', t: 'Rotating SOCKS5 proxies', d: 'The same kind of address, for tools that speak SOCKS5.' },
      { to: '/how-it-works', t: 'From email to first request', d: 'The steps, and the formats an entry comes in.' },
      { to: '/locations', t: 'Countries', d: 'How many home IPs there are, country by country.' },
    ],
    closing: ['Throw the proxy list away', 'and keep one address'],
  },
  {
    slug: '4g-mobile-proxies',
    pool: 'mobile',
    title: '4G mobile proxies: buy traffic, skip the phone | BurnerProxy',
    description: `4G mobile proxies by the gigabyte: the IPs of 4G and 5G carriers in many countries behind one login, over HTTP or SOCKS5. No modem, no SIM, from ${from('mobile')}.`,
    h1: '4G rotating proxy: a carrier’s IP, and a new one every minute or so',
    lead: 'A 4G mobile proxy sends you out through a phone company’s network. An app or a site sees the kind of address it sees all day from phones. The exit moves on by itself after about a minute, so bring small jobs.',
    aside: 'minutes',
    sections: [
      {
        look: 'wide',
        h2: 'Proxy for mobile, or mobile proxy? Two different errands',
        text: ['Whoever types "buy proxy, mobile" can mean either of these. Only the second one is for sale here.'],
        cards: [
          { t: 'A proxy for your phone', d: 'The phone itself goes through a proxy. On an iPhone the way is Settings, Wi-Fi, the small i in the row of your network, Configure Proxy. It takes an address, a port and a login. Android’s own Wi-Fi form only wants a host and a port, so the login has to come from an app. Any of the three pools will do.' },
          { t: 'A phone’s IP for your computer', d: 'Your script, browser or emulator leaves through a phone carrier, and the site sees that carrier. That is a mobile proxy, and it is what this page sells.' },
        ],
      },
      {
        look: 'amber',
        h2: 'Jobs for a mobile proxy server',
        chips: ['Apps made for phones', 'Android emulators', 'Social platforms', 'Google result pages, on a held IP', 'Sites that turn home lines away'],
      },
      {
        h2: 'Rotating mobile proxies: plan for one minute per IP',
        text: [
          'A rotating mobile proxy changes its carrier IP with each new connection. Ask it to hold one, and the exit still moves on after about a minute. No setting changes that, so a mobile proxy rotating by itself is not a fault.',
          `That makes mobile rotating proxies good at many small jobs and bad at one long one. Finish one job per IP, or write the script so that a change in the middle does not break it. For a login that has to last, take [a home line that holds for up to ${max} minutes](/rotating-residential-proxies).`,
          'One login is enough for a rotating 4G proxy. There is no list, and no link to call when you want the next IP. You open a new connection.',
        ],
      },
      {
        h2: 'Why a site thinks twice before it blocks a carrier IP',
        text: [
          'A carrier has more phones than IPv4 addresses, so many people sit behind one of them at the same time. Whoever blocks it blocks them all. That is the point of carrier mobile proxies. By the address alone, a 4G IP is a 4G IP, proxy or phone.',
          'It is no pass, though. Call it an anonymous proxy: mobile IPs hide where you sit, and that is all. What your account or your script does still counts, and the site still decides.',
          'Each mobile proxy IP is shared twice: by the carrier among its phones, and by this pool among its customers.',
        ],
      },
      {
        h2: 'Android emulator proxy: one option at the start',
        code: { file: 'terminal', body: ANDROID },
        after: ['The emulator from Android Studio takes a proxy with a login when it starts. The same fields are in its Extended controls, under Settings, Proxy. Restart it after you fill them in. Web pages and app requests go through the line from then on, UDP does not.'],
      },
      {
        h2: '5G mobile proxy, 4G, LTE: what you pick and what the pool picks',
        rows: [
          ['you', 'The country in every case, the city in many, and HTTP or SOCKS5.'],
          ['the pool', 'The carrier, and whether you leave through a 5G proxy or a 4G proxy this minute.'],
        ],
        after: [
          'For mobile proxies, 4G or 5G is a question the site never asks. It sees the carrier, not the antenna. LTE is the engineers’ word for 4G, so an LTE proxy is nothing new, and "4G LTE mobile proxies" says it twice. Write your order down as proxy, mobile, 5G, in this sequence: the last word is the one that changes nothing.',
          '5G mobile proxies and 4G ones come from the same pool at the same rate here, so you cannot buy LTE proxies by themselves either. If a shop sells you a mobile proxy, 5G only, ask how you can check that from the outside.',
          'If you came to buy 5G proxy access all the same, open a mobile line. Some of its exits are on 5G, and only the carrier knows which.',
        ],
      },
      {
        h2: 'When a modem is the better deal, and when to buy mobile proxies',
        text: [
          'Open up a typical mobile rotating proxy and you find a modem and its SIM card, rented by the month: one carrier, one city, a new IP when you press a button. "Unlimited mobile proxies" are mostly that, and what limits them is the SIM card, not the label.',
          `The sum is short: one month of rent, divided by the rate here. Say the rent is $60. That is an example, so put your own offer in its place. Against the lowest rate, ${from('mobile')}, that is ${Math.round(60 / rate('mobile'))} GB a month. Load more than that and the modem is the better deal. Load less and you pay for a box that waits.`,
          'When you buy 4G mobile proxies by the gigabyte instead, you get every country in the pool and nothing to plug in. So buy rotating mobile proxies for the jobs that come and go, and rent a modem for the one that never stops. With 4G proxies, buy for the job and not for the month.',
        ],
      },
      {
        look: 'raised',
        h2: `How to buy 4G proxies with $${minCrypto} and no modem`,
        steps: [
          'Sign up by email. There is no ID step, at any amount.',
          `$${minCrypto} of crypto is enough for the wallet, by card it is $${minCard}. The first payment is worth ${bonus} more.`,
          `Open a mobile line. The wallet has to be good for about 1 GB, and with $${minCrypto} it is. To buy mobile rotating proxies by the dozen, open this one line and make a dozen connections.`,
          'Choose country and protocol, copy the entry, paste it where the proxy goes.',
        ],
        after: ['You buy 4G mobile proxy traffic and not a device. A 4G proxy service like this one has nothing to ship and nothing that has to charge overnight. Use it for a weekend, and on Monday there is nothing to send back.'],
        spec: [
          ['ips', '4G and 5G carriers, IPv4'],
          ['where', 'by country, often by city'],
          ['one IP', 'new per connection, or held about a minute'],
          ['speaks', 'HTTP, HTTPS, SOCKS5'],
          login,
          ['billing', `per GB, from ${from('mobile')}`],
          smallest,
          ['not here', 'a carrier or a SIM card of your own'],
        ],
      },
      {
        h2: 'Rotating mobile proxy price: the rate is high, the job is light',
        id: 'jobs',
        text: ['Apps eat small portions. Say an app’s API answers with 10 KB where the web page weighs 100. Four examples, at the lowest rate:'],
        rows: [
          ['an app’s API', `20,000 answers of 10 KB are 0.2 GB: from ${usd(rate('mobile') * 0.2)}.`],
          ['result pages', `1,000 pages of 300 KB, each on a held IP, are 0.3 GB: from ${usd(rate('mobile') * 0.3)}.`],
          ['price monitoring', `A mobile proxy for price monitoring earns its rate where a shop shows other prices in its app. 5,000 products of 10 KB are 0.05 GB a run: from ${usd(rate('mobile') * 0.05)}.`],
          ['a feed of clips', `200 clips of 5 MB are a whole gigabyte: from ${usd(rate('mobile'))}. If you came for the captions, skip the clips.`],
        ],
        after: ['So a cheap rotating 4G proxy is not a lower rate, it is a lighter job. A small top-up starts at a higher rate than this one, and the dashboard tells you which. [All three pools, from 5 to 100 GB](/pricing#amounts)'],
      },
      {
        h2: 'Cheap mobile proxies: use the dearest pool for the short part',
        text: [
          `Mobile proxy pricing is one rate per gigabyte here, from ${usd(rate('mobile'))}, and it is the highest of the three pools. So the cheapest mobile proxy is the one you keep for the pages that need it. Few jobs need only mobile proxies. Cheap [server IPs](/rotating-datacenter-proxies) or home lines do most of the pages, from the same wallet. Send twenty requests through those two before you buy 4G proxy traffic for everything. And for your first 4G proxy, buy the smallest credit there is, $${minCrypto}.`,
          'Lists of the cheapest mobile proxies show prices per month. Divide by the gigabytes you will load, and a cheap mobile proxy can turn out dear.',
        ],
      },
      {
        h2: 'Labels on mobile proxies, and what is in the box',
        rows: [
          ['Fast mobile proxy service', 'Fast mobile proxies are fast next to one tower, at one hour. A "fast speed" mobile proxy at noon can be a slow one at eight. A phone network adds time to every request, and nobody who sells proxies owns the tower.'],
          ['Mobile proxies, rotating every 5 minutes', 'A modem with a timer. Ask what happens to an open connection when it rings.'],
          ['Mobile proxies, unlimited bandwidth', 'A SIM card has an amount after which it slows down. Ask for that amount.'],
          ['4G LTE mobile proxy', 'Two names for one network. Nothing to pay extra for.'],
          ['Cheap LTE proxies', 'Same masts, shorter name. If a cheap rotating LTE proxy costs less than the 4G one in the same shop, the network is not the reason. Look at how many gigabytes come with it.'],
          ['Premium mobile proxies', 'An adjective. Ask how many customers share one exit.'],
          ['Cheap rotating 4G proxies', 'A price for a month and a button for the next IP. Count the days on which you will press it.'],
        ],
      },
      {
        h2: 'How to spot the wrong mobile proxy provider',
        text: ['The best mobile proxies for your app are on no list, because nobody tested your app. The wrong mobile IP proxy provider is easier to find. Four checks:'],
        steps: [
          'Check the exit of the mobile proxy online, in any IP lookup. Its owner has to be a phone company. A cheap 4G proxy whose exit belongs to a hosting company is a datacenter proxy with a better story.',
          'Ask who changes the IP: a timer, a button or the network.',
          'Ask what is left of your money if you stop after a day.',
          'Ask for the country you need and look that up as well. A list of flags on a mobile proxy website proves nothing.',
        ],
        after: ['With rotating mobile proxies, price comes after these four. Cheap 4G mobile proxies that fail one of them can keep their discount.'],
      },
    ],
    faqTitle: 'Mobile proxies: known questions',
    faqs: [
      { q: 'Should I buy rotating mobile proxies or residential ones?', a: `Residential, as long as the site lets a home in: from ${from('residential')} there, from ${from('mobile')} here, and a home can hold one IP for up to ${max} minutes. Mobile, when the site wants a phone: an app, a social platform, a Google result page on a held IP.`, link: { to: '/rotating-residential-proxies', label: 'What a home IP does better' } },
      { q: 'When I buy rotating mobile proxy access, how do I see the IP change?', a: 'Send the same curl command twice, to a page that prints your IP. Two commands are two connections, so two carrier IPs come back. A browser keeps its connection open, so there you can meet the same one twice.', link: { to: '/curl-proxy#exits', label: 'The commands' } },
      { q: 'If I buy mobile rotating proxy access once, can three scripts share it?', a: 'Yes. The login works from any machine, and every connection gets an IP of its own. Only the meter is shared: gigabytes are counted per line. To see which script spent what, open a line for each. Every line needs about 1 GB of credit of its own.' },
      { q: 'Can I buy mobile proxy access for one day?', a: `There are no day tickets. $${minCrypto} of credit lasts until it is used, today or next year.` },
      { q: 'Is there a 4G SOCKS5 proxy?', a: 'Each mobile line is one. HTTP and SOCKS5 take the same login, so you have mobile rotating SOCKS5 proxies without asking for them.', link: { to: '/buy-socks5-proxies', label: 'Tools that take a SOCKS5 login' } },
      { q: 'Are these private mobile proxies?', a: 'The login is private. Behind it are shared 4G proxies and 5G proxies. A private mobile proxy would need its own modem and its own SIM card, and that is not sold here.' },
      { q: 'Is a 4G proxy cheaper than a 5G proxy?', a: `No. The 4G proxy price is the 5G price: one pool, one rate, from ${from('mobile')}. A mobile 4G proxy in Brazil costs what it costs in France, too. If you buy LTE proxy traffic and the exit happens to be on 5G, the wallet does not notice.` },
      { q: 'Where do I get an unlimited rotating mobile proxy?', a: 'Not here. An unlimited mobile proxy, or an offer of "mobile proxy, unlimited bandwidth", is mostly a rented modem, so ask at how many gigabytes its SIM card slows down. Here you can rotate as often as you like, and the gigabytes are counted.' },
      { q: 'Proxy, mobile: buy or rent?', a: 'Rent when one job runs all day from one city. Buy gigabytes for everything else.' },
      { q: 'Is this proxy mobile IPv4 or IPv6?', a: 'IPv4. Phones often use IPv6 too, but there are no such exits here. And with a mobile proxy, mobile IP is all you get: home lines are a pool of their own.' },
      { q: 'If I buy mobile IP proxy traffic, does the carrier’s name show?', a: 'Yes, any IP lookup names it. You cannot choose it, though. You choose the country, and often the city.' },
      { q: 'Do 4G rotating proxies need an app?', a: 'No. Whatever has a proxy field takes them: a script, a browser, an emulator. All you open on this mobile proxy site is the dashboard.' },
    ],
    next: [
      { to: '/rotating-residential-proxies', t: 'Sticky residential proxies', d: 'For the jobs that need more than a minute.' },
      { to: '/backconnect-proxies', t: 'Rotating proxies on one address', d: 'What happens between your script and the exit.' },
      { to: '/crypto', t: 'Pay with Bitcoin, Monero or USDT', d: `From $${minCrypto}, without a card or a bank.` },
    ],
    closing: [`4G mobile proxy: buy $${minCrypto} of it,`, 'leave the phone in your pocket'],
  },
  {
    slug: 'rotating-datacenter-proxies',
    pool: 'datacenter',
    title: 'Cheap datacenter proxies: buy these first | BurnerProxy',
    description: `Cheap datacenter proxies to try before anything dearer: server IPs behind one address, another one with each connection, HTTP and SOCKS5, from ${from('datacenter')}.`,
    h1: 'Buy rotating datacenter proxies and pay the low rate until a site says no',
    lead: 'A datacenter proxy is a server in somebody’s rack. A site that looks the IP up finds a hosting company. Plenty of sites do not look, or do not mind, and for those this is the pool to pay for.',
    aside: 'tally',
    sections: [
      {
        h2: 'Twenty requests know more than a list of the best datacenter proxies',
        text: ['The best datacenter proxy services on such a list have never met your site. Put the page you want into this script:'],
        code: { file: 'tally.sh', body: TALLY },
        after: [
          'For a first datacenter proxy, buy the smallest credit and spend a cent of it on this. Twenty times 200: stay here and keep the lowest rate. Mostly 403: the site may turn servers away, so send the same twenty through [a residential line](/rotating-residential-proxies). If the 403 stays there too, look at the request and not at the IP.',
          '429 means too many requests. Slow down before you change the pool.',
        ],
      },
      {
        look: 'amber',
        h2: 'Servers first, home lines for the rest: the price of a gigabyte',
        text: ['Send every page over the low rate first. Only what is refused goes out again over home lines. At the lowest rate of both pools it comes to this:'],
        part: 'bill',
        after: ['The refusals are small pages and not in the sum.'],
      },
      {
        h2: 'Buy cheap rotating datacenter proxies for the first pass',
        text: ['First proxy: datacenter. Second proxy: a home line, and only for the pages that were refused. One wallet pays for both. Put one page address per line into `urls.txt`:'],
        code: { file: 'two_pass.py', body: TWO_PASS, lang: 'python' },
        after: [
          'With datacenter rotating proxies each request in this script is a new connection, so it leaves from a new exit. Some sites say no with a 200 and a captcha in the page, so look into what you saved before you trust the count.',
        ],
      },
      {
        h2: 'Datacenter proxies for price monitoring: what each extra run costs',
        text: ['Price monitoring is the same light pages over and over, so the bill depends on how often you look. Take 4,000 products at five shops, 100 KB a page. That is 2 GB a run:'],
        rows: [
          ['once a night', `60 GB a month: from ${usd(rate('datacenter') * 60)}.`],
          ['every six hours', `240 GB a month: from ${usd(rate('datacenter') * 240)}.`],
          ['every six hours, prices only', `If a shop loads its prices as JSON, ask for that file and not for the page. At 5 KB a product the month is 12 GB: from ${usd(rate('datacenter') * 12)}.`],
        ],
        after: ['So look first how often those shops change a price. And when one of them refuses servers, only that one goes out over home lines. The script above sorts it out.'],
      },
      {
        h2: 'Cheap datacenter proxy: ten fixed ones, or the whole pool?',
        text: [
          'Elsewhere you buy datacenter proxy servers like parking spaces: ten fixed IPs, a monthly price, the same ten next month. That is right when somebody has to know your address in advance. It is not what you get here.',
          'Here one address stands for the whole pool, and what you load is what you pay. A fixed IP stops being cheap on the day your site blocks it, and the month is still paid. [Per IP, per month, per GB](/pricing#compare)',
          'Forums say DC proxies for both. A DC proxy is a server either way, and a site can look that up. The word rotating does not settle it either. Before you buy datacenter rotating proxy access anywhere, ask what it rotates through: ten IPs that take turns, or a pool.',
        ],
      },
      {
        look: 'raised',
        h2: 'How to buy datacenter proxies: a form or one API call',
        steps: [
          `Make an account with your email and put money in the wallet: $${minCrypto} at least with crypto, $${minCard} with a card.`,
          'Open a datacenter line, by hand or with the call below. The answer is what a proxy field wants: host, port, username, password.',
          'Point your tool at it. Each new connection is another exit.',
          'Job done? Delete the line. What is left in the wallet is still yours.',
        ],
        code: { file: 'request', body: API_OPEN },
        after: ['The datacenter proxy API is the same one as for the other pools. You make the key in the dashboard, after your first top-up. The address that belongs in place of `$API` stands on the same page. If the wallet does not cover about 1 GB for the new line, the answer is a 402 and nothing is opened. [What else the API does](/#api)', 'If you buy datacenter rotating proxies for a nightly run, the script can do both ends: open the line in the evening, delete it in the morning. With a small wallet that matters, because an open line keeps about a gigabyte of your credit set aside.'],
        spec: [
          ['ips', 'hosting companies, IPv4'],
          ['where', 'by country, no choice of city'],
          ['one IP', 'new per connection, or held about 10 min'],
          ['at once', 'a ceiling per line: above 100 connections, ask first'],
          ['speaks', 'HTTP, HTTPS, SOCKS5'],
          login,
          ['billing', `per GB, from ${from('datacenter')}`],
          smallest,
          ['not here', 'a server IP of your own'],
        ],
      },
      {
        h2: `Rotating datacenter proxy price: how far $${minCrypto} goes`,
        text: ['Nobody thinks in gigabytes, so here it is in pages and files:'],
        rows: [
          [`$${minCrypto} in crypto`, `At least ${least('datacenter', minCrypto)} GB. That is ${(least('datacenter', minCrypto) * 10000).toLocaleString('en-US')} pages of 100 KB, or one every ten seconds for about ${Math.round(least('datacenter', minCrypto) * 100000 / 86400)} days.`],
          [`$${minCard} by card`, `At least ${least('datacenter', minCard)} GB, or ${least('datacenter', minCard) * 4} files of 250 MB.`],
          ['a large top-up', `With rotating datacenter proxies, price follows the top-up. The lowest step is ${from('datacenter')}, and a million of those 100 KB pages are ${usd(rate('datacenter') * 100)} then.`],
        ],
        after: ['What keeps datacenter proxies cheap after that is the script. Leave the pictures where they are, give up after three tries, and do not load again what you already have. [The same sums for all three pools](/pricing#amounts)'],
      },
      {
        id: 'connections',
        h2: 'Five dull questions for a datacenter proxy provider',
        text: ['Datacenter proxy providers like to talk about speed. Ask about these instead:'],
        rows: [
          ['How many connections at once?', 'Here a line has a ceiling on the connections that are open at the same time. If you plan on more than about a hundred on one line, [ask us](/contact) before you top up. A second line has its own ceiling.'],
          ['Is the country right?', 'Look an exit up. The lookup has to name the country you asked for.'],
          ['How long does one IP stay?', 'Here about ten minutes, a fixed window. You cannot make it longer or shorter.'],
          ['What am I paying for?', 'Here for the bytes that went through. Not for IPs, not for lines, not for rotations.'],
          ['And if my site hates servers?', 'Then a month paid in advance is gone. Here you open a line in another pool, out of the same wallet.'],
        ],
      },
    ],
    faqTitle: 'Datacenter proxies: known questions',
    faqs: [
      { q: 'What are data center proxies made of?', a: 'Servers. The exit IPs belong to hosting companies: low in price, good at large files, and easy to recognise. Bandwidth is what a server room has most of, hence cheap data center proxies. Data center rotating proxies change that IP with each connection.' },
      { q: 'Can I buy rotating datacenter proxy access for one night?', a: `Yes. The night costs what goes through the line, out of a wallet that starts at $${minCrypto}, and the day after costs nothing. Where you buy cheap rotating datacenter proxy access by the month, the other 29 nights are on the bill too.` },
      { q: 'When is the cheapest rotating datacenter proxy enough?', a: 'When the site hands its pages to any server: open data, feeds, sitemaps, downloads, tests of your own pages. It is not enough for a login or a cart on a site that takes every server for a bot.', link: { to: '/rotating-residential-proxies', label: 'The pool for those' } },
      { q: 'Which are the cheapest datacenter proxies?', a: `There is always somebody a cent below, so the cheapest rotating datacenter proxies of today may be second by Friday. Look at the smallest payment and at what expires. Here that is $${minCrypto} and nothing.` },
      { q: 'If I buy datacenter proxy server access, can I install something on it?', a: 'No. It passes your requests on, and that is all it does. For a machine of your own you rent a server, and then you have one IP.' },
      { q: 'Is a server IP reserved for me?', a: 'No, only the login is. These are shared datacenter proxies: everybody in the pool leaves from the same server IPs.' },
      { q: 'HTTP or SOCKS5?', a: 'Both, on one login. You choose when you build the list.', link: { to: '/buy-socks5-proxies', label: 'SOCKS5, tool by tool' } },
    ],
    next: [
      { to: '/rotating-residential-proxies', t: 'Rotating residential proxies', d: `For the sites that say no to servers, from ${from('residential')}.` },
      { to: '/backconnect-proxies', t: 'How a rotating proxy works', d: 'One address, and when exactly the IP changes.' },
      { to: '/pricing#sum', t: 'Pages into gigabytes', d: 'What your job weighs, and what that costs per pool.' },
    ],
    closing: ['Try the cheap pool first.', 'The site will tell you if it was wrong'],
  },
  {
    slug: 'buy-socks5-proxies',
    title: 'SOCKS5 proxy: buy the login, no software to install | BurnerProxy',
    description: `SOCKS5 proxy with username and password: home, mobile or server IPs, another one with each connection. curl, git, npm and Go take it as it is. From ${from('datacenter')}.`,
    h1: 'SOCKS5 proxy server with a login, and a new exit per connection',
    lead: 'SOCKS5 is a short conversation with a proxy: a greeting, a login, a name to connect to, and then your traffic. This one wants a username and a password first. Behind it are homes, phone networks or servers, whichever pool you opened.',
    aside: 'handshake',
    sections: [
      {
        look: 'wide',
        h2: 'SOCKS5 proxy software: you already have it',
        text: [`There is nothing to install from us. SOCKS5 is inside the tools you use. These were tried on ${CHECKED_POOLS.day}, each with a login in the address:`],
        part: 'tools',
        after: ['Where it says no, take the HTTP entry of the same line. The login is the same. For everything in one terminal set `ALL_PROXY`. curl, git and requests read it.'],
      },
      {
        look: 'amber',
        h2: 'What does not go through',
        text: ['In theory a SOCKS5 proxy carries any connection. This one is meant for the web. What stays at the door:'],
        chips: ['SSH on port 22', 'Mail on port 25', 'UDP', 'SOCKS4', 'A login typed into Chrome'],
      },
      {
        h2: 'HTTP/SOCKS proxy: one line answers to both',
        text: [
          'Where you buy proxies, SOCKS5 is sometimes an extra. Not here: the username, the password, the exits and the price are the same, and the list builder prints the host and port for the one you choose.',
          'HTTP does best in browsers, a SOCKS5 proxy best in tools that speak nothing else. With SOCKS5 one letter matters. With `socks5h://` curl and requests hand the name of the site to the proxy. With `socks5://` they look it up on your computer first, and your DNS server learns where you are going. Over HTTP the name goes to the proxy anyway.',
        ],
      },
      {
        h2: 'Rotating SOCKS5 proxy: the exit changes, the login stays',
        text: ['A SOCKS5 rotating proxy service does one thing: a new connection gets another exit, and one that stays open keeps its own. So the SOCKS5 proxy IP that a site sees is never the address you typed in. Which pool stands behind your rotating SOCKS proxy is up to you:'],
        rows: [
          [`servers, from ${usd(rate('datacenter'))}`, 'Cheap rotating SOCKS5 proxies, good wherever a hosting company is welcome. [Datacenter proxies](/rotating-datacenter-proxies)'],
          [`homes, from ${usd(rate('residential'))}`, `A household, another one each time or one that stays for up to ${max} minutes. [Residential proxies that rotate or hold](/rotating-residential-proxies)`],
          [`phones, from ${usd(rate('mobile'))}`, 'A carrier, for about a minute at a time. [Mobile proxies on 4G and 5G](/4g-mobile-proxies)'],
        ],
        after: [
          'The last row is what shops call 4G rotating SOCKS5 proxies. There is no unlimited rotating SOCKS5 proxy among the three. Every pool has a meter.',
          `For a first try with SOCKS5 proxies, buy datacenter traffic: $${minCrypto} is at least ${least('datacenter', minCrypto)} GB there, enough to find out whether your tool and your site get along.`,
        ],
      },
      {
        h2: 'Buy private SOCKS5 proxy access or shared? It depends on who should know you',
        rows: [
          ['private', 'A firewall, a partner’s server, an account that panics at a new address: they have to meet the same IP next month. For that you buy private SOCKS5 proxies by the piece, one IP and one customer each. They are not sold here.'],
          ['shared', 'Nobody should know you. The exits belong to everybody in the pool, and your next connection takes another one. That is this shop.'],
        ],
        after: ['A button that says "Buy SOCKS5 private proxy" can mean the IP or only the login. Ask which. Here it is the login.'],
      },
      {
        h2: 'SSH SOCKS5 proxy, or a bought one?',
        text: ['If you have a server, you have a proxy. OpenSSH opens a SOCKS5 port on your computer and sends the traffic out through that server:'],
        code: { file: 'terminal', body: SSH_SOCKS },
        after: [
          'It has one IP, in one city, and a site sees a hosting company. It never rotates. Buy SOCKS5 proxy traffic when you need more exits than one, another country, or a home address.',
          'If one exit that never changes is all you want, do not buy SOCKS5 proxy server access from anybody. Rent a small server and keep the command above.',
          'The other way round does not work: an SSH login through one of these lines is refused.',
        ],
      },
      {
        look: 'raised',
        h2: 'How to buy SOCKS5 proxies here',
        steps: [
          'Open an account. It takes an email and a password, and no ID.',
          `A SOCKS5 proxy purchase starts at $${minCrypto} if you pay in crypto and at $${minCard} if you pay by card. There is no plan behind it.`,
          `Choose a pool and open a line in it. About 1 GB of credit is needed, and $${minCrypto} covers it.`,
          'In the list builder switch from HTTP to SOCKS5, set the country and the hold time, and copy.',
        ],
        after: ['When you purchase SOCKS5 proxy access here, you pay for gigabytes. Three thousand entries cost no more than one. Elsewhere you find SOCKS5 proxies for sale by the piece, and there the count is the price.'],
        spec: [
          ['speaks', 'SOCKS5 and HTTP, one login'],
          ['carries', 'web traffic over TCP'],
          ['exits', 'homes, phones or servers, IPv4'],
          ['where', `${FACTS.countries} countries on home lines, fewer on mobile`],
          ['one IP', 'new per connection, or on hold'],
          ['billing', `per GB, from ${from('datacenter')}`],
          smallest,
          ['not here', 'UDP, SOCKS4, open proxies'],
        ],
      },
      {
        h2: 'Two commands for the best SOCKS5 proxy service on your list',
        code: { file: 'terminal', body: SOCKS_CHECK },
        after: ['The first shows where you leave from. The second has to fail. Even the best SOCKS5 proxy server is worth nothing if a wrong password gets in, because then everybody does. Any SOCKS5 proxy provider should pass both.'],
      },
    ],
    faqTitle: 'SOCKS5: known questions',
    faqs: [
      { q: 'Do I get a private SOCKS5 proxy?', a: 'A private login, yes. The exits behind it are shared, in all three pools.' },
      { q: 'Does a SOCKS proxy service need my IP address?', a: 'One without a login does, or it would let everybody in. Here it is the password, so the line works from any network you sit in. SOCKS4 cannot carry a password at all, which is why it is missing here. So if you see a SOCKS proxy for sale and nobody mentions a login, ask how it will know you.' },
      { q: 'What should I ask before I buy a cheap SOCKS5 proxy?', a: 'What the meter counts: days, threads or gigabytes. What is left when you stop early. And whether the port asks for a password, because an open one lets strangers leave through the same exit.' },
      { q: 'Do I buy proxy, SOCKS5 and HTTP separately?', a: 'No. One line answers to both, at one rate, and you switch in the list builder.' },
      { q: 'Buy SOCKS5 proxy with credit card: from how much?', a: `From $${minCard}, on a page run by Stripe, and in some countries PayPal is on that page too. With coins it is $${minCrypto}, and no card company writes your name down. A gigabyte costs the same either way.`, link: { to: '/crypto#card', label: 'Card and coins, side by side' } },
      { q: 'When I buy mobile SOCKS5 proxy access, where is the switch?', a: `In the list builder. Open a mobile line first, then turn HTTP into SOCKS5 there. It costs what the pool costs over HTTP, from ${from('mobile')}, and the carrier IP moves on after about a minute, whatever hold time you set.`, link: { to: '/4g-mobile-proxies', label: 'What a carrier IP is for' } },
      { q: 'Does SOCKS5 make anything faster?', a: 'No. SOCKS5 needs three round trips to the proxy before your first byte, an HTTP tunnel one. After that both just pass bytes along.' },
      { q: 'Does SOCKS5 encrypt anything?', a: 'No. The login crosses the wire as plain text. The standard wants it that way. A page with https stays encrypted between your tool and the site.' },
      { q: 'Where is the list of SOCKS5 proxy servers?', a: 'There is none to download. Yours is one line long, a host and a port, and the exits change behind them. If a tool insists on more lines, the builder writes up to 3,000.' },
    ],
    next: [
      { to: '/curl-proxy#socks5', t: 'SOCKS5 in curl', d: 'With and without the h, and what goes wrong.' },
      { to: '/backconnect-proxies', t: 'Backconnect proxies', d: 'How one address turns into many exits.' },
      { to: '/python-proxy#socks5', t: 'SOCKS5 in Python', d: 'One package more, one letter more.' },
    ],
    closing: ['One login,', 'and curl already speaks the language'],
  },
]

export function findMoneyPage(slug: string): MoneyPage | undefined {
  return MONEY_PAGES.find(p => p.slug === slug)
}
