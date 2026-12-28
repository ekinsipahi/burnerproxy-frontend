import { API } from '~/config/api'
import { LADDERS, type PoolSlug } from '~/data/site'

interface Tier { min_deposit_usd: string; price_per_gb: string }
interface ProxyType { slug: string; tiers: Tier[] }

/**
 * "From" prices for the public pages: the lowest step of a pool's ladder, from
 * the pricing API when it answers, from data/site.ts until then and whenever it
 * does not. The whole table is shown in the dashboard only. The fetch is lazy,
 * so a slow backend never holds a page back.
 */
export function usePricing() {
  const api = useApi()
  const { data } = useAsyncData('proxy-types', () =>
    // an address that answers with something else, a parking page for one, counts as no answer
    api.get<ProxyType[]>(API.billing.proxyTypes).then(list => (Array.isArray(list) ? list : [])).catch(() => [] as ProxyType[]),
  { lazy: true })

  function ladder(slug: PoolSlug): Array<[number, number]> {
    const live = (data.value || []).find(p => p.slug === slug)
    if (live?.tiers?.length) {
      const rows = [...live.tiers]
        .map(t => [Number(t.min_deposit_usd), Number(t.price_per_gb)] as [number, number])
        .filter(([d, p]) => Number.isFinite(d) && Number.isFinite(p) && p > 0)
        .sort((a, b) => a[0] - b[0])
      if (rows.length) return rows
    }
    return LADDERS[slug]
  }
  const floor = (slug: PoolSlug) => Math.min(...ladder(slug).map(r => r[1]))

  return { floor }
}
