/** The three guides: linked from the header, the footer, the home page and from each other. */
export interface Guide { to: string; dir: string; label: string; line: string }

export const GUIDES: Guide[] = [
  { to: '/curl-proxy', dir: 'curl', label: 'curl through a proxy', line: 'flags, SOCKS5, error codes' },
  { to: '/python-proxy', dir: 'python', label: 'Python through a proxy', line: 'requests, Playwright, Selenium' },
  { to: '/407-proxy-authentication-required', dir: '407', label: 'Error 407, fixed', line: 'where the login gets lost' },
]
