/**
 * Money pages: one page per pool, rendered by app/pages/[slug].vue.
 *
 * This is the SCHEMA. Titles, descriptions, H1s and leads below are neutral
 * and built from verified facts only; they get replaced from the owner's own
 * keyword research (his CSV) before these pages are promoted. `sections` is
 * where keyword-led copy goes later: each {h2, html} block is rendered in
 * order when present. Slugs can change here; the sitemap and links follow.
 * Prices: "from" only. The rate table by top-up size is shown in the dashboard.
 */
import type { PoolSlug } from './site'

export interface MoneySection { h2: string; html: string }
export interface MoneyFaq { q: string; a: string }
export interface MoneyPage {
  slug: string
  pool: PoolSlug
  title: string
  description: string
  h1: string
  lead: string
  /** what people use this pool for, in plain words */
  uses: string[]
  sections: MoneySection[]
  faqs: MoneyFaq[]
}

export const MONEY_PAGES: MoneyPage[] = [
  {
    slug: 'residential-proxies',
    pool: 'residential',
    title: 'Residential Proxies — Pay per GB in Crypto, No ID | BurnerProxy',
    description: 'Rotating residential proxies on real home connections in 180+ countries. Sticky sessions up to 120 minutes, HTTP(S) and SOCKS5, from $0.99/GB, paid in crypto with no ID.',
    h1: 'Residential proxies',
    lead: 'Exit IPs on real home internet lines in 180+ countries. A site sees an ordinary visitor from the country you picked, not a server.',
    uses: ['Browsing as a local visitor', 'Collecting public data', 'Checking prices and search results by country', 'Logins and checkouts on a sticky session'],
    sections: [],
    faqs: [
      { q: 'How long can I keep the same IP?', a: 'Choose a sticky session and a line keeps its IP for 1 to 120 minutes. Choose rotating and every request gets a new one.' },
      { q: 'Can I pick a city?', a: 'You always pick the country, and a city where the pool covers it. You choose both in the dashboard list builder or through the API.' },
      { q: 'Which protocols work?', a: 'HTTP, HTTPS and SOCKS5, with a username and a password. In Chrome use the HTTP port: Chrome cannot sign in to a SOCKS5 proxy.' },
      { q: 'What does it cost?', a: 'From $0.99/GB. Your rate depends on your biggest single top-up and you see the full table in your dashboard. Credit never expires.' },
    ],
  },
  {
    slug: 'mobile-proxies',
    pool: 'mobile',
    title: 'Mobile 4G/5G Proxies — Pay per GB in Crypto | BurnerProxy',
    description: 'Mobile proxies on real 4G and 5G carrier IPs. Rotating or sticky, HTTP(S) and SOCKS5, unlimited connections, from $2.49/GB, paid in crypto with no ID.',
    h1: 'Mobile 4G/5G proxies',
    lead: 'Exit IPs that belong to phone carriers. Apps and social platforms see the kind of connection they see all day.',
    uses: ['Apps built for phones', 'Social platforms', 'Targets that are strict about who they let in'],
    sections: [],
    faqs: [
      { q: 'What makes a mobile IP different?', a: 'It belongs to a 4G or 5G carrier, so a site sees a phone connection instead of a home line or a server.' },
      { q: 'Rotating or sticky?', a: 'Both. Rotating gives each request a new exit IP; sticky keeps one for a while, which suits logins.' },
      { q: 'How much do I need to open a line?', a: 'A mobile line opens once your wallet holds about 1 GB of credit at your rate.' },
      { q: 'What does it cost?', a: 'From $2.49/GB. Your rate depends on your biggest single top-up and you see the full table in your dashboard.' },
    ],
  },
  {
    slug: 'datacenter-proxies',
    pool: 'datacenter',
    title: 'Datacenter Proxies — Pay per GB in Crypto | BurnerProxy',
    description: 'Datacenter proxies at the lowest price per GB: rotating or sticky, HTTP(S) and SOCKS5, unlimited connections, from $0.59/GB, paid in crypto with no ID.',
    h1: 'Datacenter proxies',
    lead: 'Exit IPs in datacenters: the least disguise and the lowest price per GB, for sites that do not care who is asking.',
    uses: ['Big jobs at high volume', 'Lenient targets', 'Testing and monitoring'],
    sections: [],
    faqs: [
      { q: 'When is datacenter the right pick?', a: 'When the target accepts server traffic and volume matters more than disguise. If a site blocks it, move to residential.' },
      { q: 'How many connections can I run?', a: 'As many as your job needs. There is no limit on concurrent connections.' },
      { q: 'How much do I need to open a line?', a: 'A datacenter line opens once your wallet holds about 1 GB of credit at your rate.' },
      { q: 'What does it cost?', a: 'From $0.59/GB, our lowest price. Your rate depends on your biggest single top-up and you see the full table in your dashboard.' },
    ],
  },
]

export function findMoneyPage(slug: string): MoneyPage | undefined {
  return MONEY_PAGES.find(p => p.slug === slug)
}
