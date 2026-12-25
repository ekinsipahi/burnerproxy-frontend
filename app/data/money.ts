/**
 * The three pool pages, rendered by app/pages/[slug].vue. Each one is written
 * for its own pool: what a site sees, how long an exit lasts, where the line
 * goes, and when another pool is the better buy. Words between backticks are
 * set as code. Prices: "from" only; the rates by top-up size are in the
 * dashboard. The slugs stand in pages.ts too.
 */
import { ANDROID, API_OPEN, TALLY } from './samples'
import { FACTS, LADDERS, usd, type PoolSlug } from './site'

export interface MoneySection {
  h2: string
  text: string[]
  code?: { file: string; body: string }
  link?: { to: string; label: string }
}
export interface MoneyFaq { q: string; a: string }
export interface MoneyPage {
  slug: string
  pool: PoolSlug
  title: string
  description: string
  h1: string
  lead: string
  /** What this pool is the right one for, a few words each. */
  uses: string[]
  sections: MoneySection[]
  faqs: MoneyFaq[]
}

const from = (pool: PoolSlug) => `${usd(Math.min(...LADDERS[pool].map(step => step[1])))}/GB`
const cost = (pool: PoolSlug): MoneyFaq => ({
  q: 'What does it cost?',
  a: `From ${from(pool)}. Your rate depends on the largest top-up you ever made, and it does not go back up. The whole table is in your dashboard. To open a line you need about 1 GB of credit at your rate.`,
})

export const MONEY_PAGES: MoneyPage[] = [
  {
    slug: 'residential-proxies',
    pool: 'residential',
    title: 'Private proxy, residential pool, your own login | BurnerProxy',
    description: `Private proxy, residential exits: the login is yours, the home IPs in ${FACTS.countries} countries are shared. New IP per connection, or one held up to ${FACTS.stickyMaxMinutes} minutes. From ${from('residential')}.`,
    h1: `Residential backconnect proxy: one login, ${FACTS.pool} home lines`,
    lead: 'A private proxy, residential kind: the login is yours alone, the home lines behind it are shared. A site sees a household in the country you picked, not a server.',
    uses: ['Pages that change with the country', 'Logins and carts on a held IP', 'Prices and stock as a local sees them', 'Sites that turn servers away'],
    sections: [
      {
        h2: 'Backconnect residential proxy: what is behind the address',
        text: [
          `You connect to one address with one login. Behind it are home internet lines in ${FACTS.countries} countries, and the gateway picks one of them for each new connection. You never see a list and never have to test one.`,
          'Homes are not servers. Somebody pulls the plug of a router, and that exit is gone in the middle of a page. Give every request a timeout and a second try, and it stops mattering.',
        ],
        link: { to: '/python-proxy#retries', label: 'A retry that leaves from another IP' },
      },
      {
        h2: 'Residential proxy for automation: rotate or hold',
        text: [
          'Rotate for work in which no request knows about the last one: prices, listings, stock. Every new connection gets a new home.',
          `Hold for anything with a session. Choose ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, and every connection with that entry leaves from the same home until your minutes are over or that home drops off the network. Give a residential proxy for bots that sign in a hold time from the start. A session that jumps to another city between two clicks may be ended by the site.`,
        ],
        link: { to: '/how-it-works', label: 'How a line is set up' },
      },
      {
        h2: 'Country always, city often',
        text: ['The country is a setting on every entry. Where the pool has enough homes in a city, you can ask for the city as well. The United States, the United Kingdom and France are the largest parts of it.'],
        link: { to: '/locations', label: 'The pool, country by country' },
      },
      {
        h2: 'When this is the wrong pool',
        text: [
          'For Google result pages take mobile, on a held IP. For large downloads from a site that does not mind servers take datacenter, at a lower rate.',
          'For one address that stays the same for weeks there is nothing here. We do not sell that in any pool.',
        ],
      },
    ],
    faqs: [
      { q: 'What is private about it?', a: 'The login, the settings and the usage count. The exit IPs are not. The pool serves every customer, and an IP you leave can go to somebody else.' },
      { q: 'How long can I keep one IP?', a: `${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, and less if that home goes offline before. Then the line moves on to another home in the country you set.` },
      { q: 'Does it work in Chrome?', a: 'Yes, through the HTTP port. Chrome cannot sign in to a SOCKS5 proxy, so keep SOCKS5 for programs that can.' },
      cost('residential'),
    ],
  },
  {
    slug: 'mobile-proxies',
    pool: 'mobile',
    title: 'Mobile proxy for automation: 4G and 5G carrier IPs | BurnerProxy',
    description: `Mobile proxy for automation, bots and phone emulators: the IPs of 4G and 5G carriers behind one login. HTTP and SOCKS5, paid by the gigabyte, from ${from('mobile')}.`,
    h1: 'Mobile backconnect proxy: the IPs that phones use',
    lead: 'One login, and behind it the addresses that carriers give to phones on 4G and 5G. An app or a social platform sees the network of a phone company.',
    uses: ['Apps made for phones', 'Android emulators', 'Social platforms', 'Google result pages'],
    sections: [
      {
        h2: 'Why a carrier IP is treated differently',
        text: [
          'A carrier has more phones than IPv4 addresses, so many people sit behind one address at the same time. For a site, blocking one of them is an expensive decision.',
          'It is no pass, though. What your account or your script does still counts, and the site still decides.',
        ],
      },
      {
        h2: 'Mobile proxy for bots: plan for about a minute',
        text: [
          'A mobile exit moves on after about a minute, also when you ask it to stay. No setting changes that. Finish one small job per IP, or write the script so that a new IP in the middle does not break it.',
          'Which carrier it is, and whether 4G or 5G, is up to the pool. So a 4G backconnect proxy and a 5G one are one and the same here, and a 4G proxy for automation is no product of its own either. You choose the country, and a city where the pool has one.',
        ],
      },
      {
        h2: 'Android emulator proxy: where the line goes',
        code: { file: 'terminal', body: ANDROID },
        text: [
          'The emulator that comes with Android Studio takes a proxy with a login when it starts. The same fields are in its Extended controls, under Settings, Proxy. Restart the emulator after you fill them in.',
          'What the virtual phone sends over TCP goes through the line from then on. UDP is not covered.',
        ],
      },
      {
        h2: 'Try the other two first',
        text: ['Mobile costs the most of the three. If the job works on residential or datacenter, run it there. Mobile is for apps, for Google result pages on a held IP, and for places where the other two get no answer.'],
        link: { to: '/pricing', label: 'The three pools side by side' },
      },
    ],
    faqs: [
      { q: 'Can I have 4G only, or one carrier only?', a: 'No. You choose the country, and a city where the pool has one. The rest is up to the pool.' },
      { q: 'Can I hold a mobile IP longer than a minute?', a: `No. For a longer hold take a residential line, which keeps an exit for up to ${FACTS.stickyMaxMinutes} minutes.` },
      { q: 'Do I get a modem or a SIM card of my own?', a: 'No. The username and password are yours, the IPs are shared with the other customers of the pool.' },
      cost('mobile'),
    ],
  },
  {
    slug: 'datacenter-proxies',
    pool: 'datacenter',
    title: 'Datacenter proxy for bots that move a lot of data | BurnerProxy',
    description: `Datacenter proxy for bots, downloads and test runs: server IPs behind one address, opened from the dashboard or the API. HTTP and SOCKS5, from ${from('datacenter')}.`,
    h1: 'Backconnect datacenter proxy: the lowest rate of the three',
    lead: 'Exit IPs of hosting companies. A site that looks can tell that you are a server. Plenty of sites do not mind, and for those this is the pool to use.',
    uses: ['Large downloads', 'Open data', 'Your own pages, seen from other countries', 'Test runs'],
    sections: [
      {
        h2: 'Twenty requests tell you whether it is enough',
        code: { file: 'tally.sh', body: TALLY },
        text: [
          'Point this at the page you want. If it prints twenty times 200, stay here and keep the lower rate.',
          'If most answers are 403, the site may turn servers away. Run the same lines through a residential entry. If the 403 stays, look at your request and not at the IP.',
        ],
      },
      {
        h2: 'Datacenter proxy for automation, opened by the automation',
        code: { file: 'request', body: API_OPEN },
        text: [
          'The datacenter proxy API is the same one as for the other pools. This call opens a line, and the answer has its host, port, username and password. Another call deletes it when the job is done.',
          'You make the key in the dashboard, after your first top-up. If the wallet does not cover a new line, the answer is a 402 and nothing is opened.',
        ],
        link: { to: '/#api', label: 'What else the API does' },
      },
      {
        h2: 'About ten minutes, and the country',
        text: ['A held datacenter IP stays for a fixed window of about ten minutes. You cannot make it longer or shorter. You choose the country. There is no choice of city in this pool.'],
      },
    ],
    faqs: [
      { q: 'When do I need another pool?', a: 'When the site turns servers away, or when you need one IP for longer than about ten minutes. Residential does both.' },
      { q: 'Are the server IPs reserved for me?', a: 'No, only the login is. Everybody in this pool leaves from the same set of server IPs.' },
      { q: 'HTTP or SOCKS5?', a: 'Both, with the same username and password. Choose one when you build the list.' },
      cost('datacenter'),
    ],
  },
]

export function findMoneyPage(slug: string): MoneyPage | undefined {
  return MONEY_PAGES.find(p => p.slug === slug)
}
