/**
 * Sample exit IPs for the cards and the drawings. Made up, and shown with the
 * last part hidden. The same number always gives the same address, so the
 * server's page and the browser agree.
 */
export type Suit = 'home' | 'cell' | 'rack'

/** first two parts of the address, city, country, latitude, longitude, kind of line */
const PLACES: Array<[string, string, string, number, number, Suit]> = [
  ['91.64', 'Berlin', 'DE', 52, 13, 'home'],
  ['73.158', 'San Jose', 'US', 37, -122, 'home'],
  ['86.9', 'Leeds', 'GB', 54, -1.5, 'home'],
  ['126.74', 'Osaka', 'JP', 35, 135, 'cell'],
  ['177.92', 'São Paulo', 'BR', -23, -46, 'home'],
  ['90.84', 'Lyon', 'FR', 46, 5, 'home'],
  ['49.36', 'Mumbai', 'IN', 19, 73, 'cell'],
  ['24.114', 'Toronto', 'CA', 44, -79, 'home'],
  ['36.72', 'Jakarta', 'ID', -6, 107, 'cell'],
  ['151.36', 'Turin', 'IT', 45, 8, 'home'],
  ['174.205', 'Chicago', 'US', 42, -88, 'cell'],
  ['92.40', 'Glasgow', 'GB', 56, -4, 'cell'],
  ['45.83', 'Amsterdam', 'NL', 52, 5, 'rack'],
  ['104.238', 'Dallas', 'US', 33, -97, 'rack'],
  ['185.107', 'Frankfurt', 'DE', 50, 9, 'rack'],
  ['51.68', 'Paris', 'FR', 49, 2, 'rack'],
  ['77.68', 'London', 'GB', 51, 0, 'rack'],
]

export interface Exit { ip: string; net: string; city: string; country: string; la: number; lo: number; suit: Suit }

export const EXIT_COUNT = PLACES.length
/** The numbers of the exits on these kinds of line, in an order that mixes them. */
export function exitsOf(suits: Suit[]): number[] {
  const rows = suits.map(s => PLACES.flatMap((p, i) => (p[5] === s ? [i] : [])))
  return Array.from({ length: Math.max(...rows.map(r => r.length)) }, (_, n) => rows.flatMap(r => (n < r.length ? [r[n]!] : []))).flat()
}

export function sampleExit(i: number): Exit {
  const [net, city, country, la, lo, suit] = PLACES[i % PLACES.length]!
  return { ip: `${net}.${(i * 37 + 23) % 230}.••`, net, city, country, la, lo, suit }
}
