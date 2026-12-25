/**
 * Sample exit IPs for the drawings on the home page and the curl guide. Made
 * up, and shown with the last part hidden. The same number always gives the
 * same address, so the server's page and the browser agree.
 */
const PLACES: Array<[string, string, string]> = [
  ['91.64', 'Berlin', 'DE'],
  ['73.158', 'San Jose', 'US'],
  ['86.9', 'Leeds', 'GB'],
  ['126.74', 'Osaka', 'JP'],
  ['177.92', 'São Paulo', 'BR'],
  ['90.84', 'Lyon', 'FR'],
  ['49.36', 'Mumbai', 'IN'],
  ['24.114', 'Toronto', 'CA'],
  ['36.72', 'Jakarta', 'ID'],
  ['151.36', 'Turin', 'IT'],
]

export interface Exit { ip: string; net: string; city: string; country: string }

export function sampleExit(i: number): Exit {
  const [net, city, country] = PLACES[i % PLACES.length]!
  return { ip: `${net}.${(i * 37 + 23) % 230}.••`, net, city, country }
}
