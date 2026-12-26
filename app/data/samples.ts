/**
 * The code on the home page and in the guides, word for word as printed there.
 * It is kept in one file so that it can be run: put a real line in place of
 * USER, PASS, HOST and PORT and start each one. All of it was run on the day in
 * CHECKED with the versions named there; after a change, run it again and move
 * the day. Two pieces were not run: the API calls (they need an account) and
 * the Android line, which is the form Google's emulator documentation gives.
 * What the product pages added a day later has its own day, CHECKED_POOLS.
 */
export const CHECKED = {
  day: '25 December 2026',
  iso: '2026-12-25',
  curl: '8.5.0',
  python: '3.12',
  requests: '2.34',
  httpx: '0.29',
  aiohttp: '3.14',
  playwright: '1.62',
  selenium: '4.55',
  chrome: '159',
  node: '22.22',
  undici: '8.14',
} as const

/* ---- curl ---- */

export const CURL_FIRST = `curl -x http://USER:PASS@HOST:PORT https://ifconfig.me/ip`

export const CURL_HOME = `curl -w '\\n' -x http://USER:PASS@HOST:PORT https://ifconfig.me/ip
curl -w '\\n' -x http://USER:PASS@HOST:PORT https://ifconfig.me/ip

# two commands, two connections, two exit IPs`

export const CURL_LOGIN = `# in a flag of its own: any sign is fine inside single quotes
curl -x http://HOST:PORT -U 'USER:PASS' https://ifconfig.me/ip

# inside the address: a password like p@ss:1 has to be encoded
curl -x 'http://USER:p%40ss%3A1@HOST:PORT' https://ifconfig.me/ip`

export const CURL_SOCKS = `# socks5h: the proxy looks the name up
curl -x socks5h://USER:PASS@HOST:PORT https://ifconfig.me/ip

# socks5: your computer looks the name up first
curl -x socks5://USER:PASS@HOST:PORT https://ifconfig.me/ip`

export const CURL_FILE = `# proxy.curlrc
proxy = "http://HOST:PORT"
proxy-user = "USER:PASS"`

export const CURL_FILE_USE = `chmod 600 proxy.curlrc
curl -K proxy.curlrc https://ifconfig.me/ip`

export const CURL_ENV = `export http_proxy=http://USER:PASS@HOST:PORT
export https_proxy=http://USER:PASS@HOST:PORT
export no_proxy=localhost,127.0.0.1

curl https://ifconfig.me/ip`

export const CURL_EXITS = `# one command, two addresses: one tunnel, the same exit IP twice
curl -w '\\n' -x http://USER:PASS@HOST:PORT \\
  https://ifconfig.me/ip https://ifconfig.me/ip

# a tunnel for each address: two exit IPs
curl -w '\\n' --http1.1 -H 'Connection: close' -x http://USER:PASS@HOST:PORT \\
  https://ifconfig.me/ip https://ifconfig.me/ip`

export const CURL_LOOP = `for i in 1 2 3 4 5; do
  curl -sS -w '\\n' -x http://USER:PASS@HOST:PORT https://ifconfig.me/ip
done`

export const CURL_CHECK = `curl -sS -o /dev/null \\
  -w 'site %{http_code}, proxy %{http_connect}, %{time_total}s\\n' \\
  -x http://USER:PASS@HOST:PORT https://ifconfig.me/ip`

export const CURL_VERBOSE = `curl -v -x http://USER:PASS@HOST:PORT https://ifconfig.me/ip 2>&1 | grep -i 'proxy'`

/* ---- Python ---- */

export const PY_FIRST = `import requests

proxy = "http://USER:PASS@HOST:PORT"
proxies = {"http": proxy, "https": proxy}

r = requests.get("https://ifconfig.me/ip", proxies=proxies, timeout=30)
print(r.text)`

export const PY_HOME = `import requests

proxy = "http://USER:PASS@HOST:PORT"
proxies = {"http": proxy, "https": proxy}

for _ in range(3):
    r = requests.get("https://ifconfig.me/ip",
                     proxies=proxies, timeout=30)
    print(r.text)          # three connections, three IPs`

export const PY_QUOTE = `from urllib.parse import quote

user, password = "USER", "p@ss:1"
proxy = f"http://{user}:{quote(password, safe='')}@HOST:PORT"`

export const PY_SESSION = `with requests.Session() as session:
    session.trust_env = False      # do not read HTTPS_PROXY from this computer
    session.proxies = proxies
    for _ in range(3):             # same IP, three times
        print(session.get("https://ifconfig.me/ip", timeout=30).text)`

export const PY_THREADS = `from concurrent.futures import ThreadPoolExecutor

def visit(url):
    r = requests.get(url, proxies=proxies, timeout=30)
    return r.status_code, url

urls = ["https://example.com/a", "https://example.com/b", "https://example.com/c"]

with ThreadPoolExecutor(max_workers=8) as pool:
    for status, url in pool.map(visit, urls):
        print(status, url)`

export const PY_RETRY = `import time

def fetch(url, tries=4):
    for n in range(tries):
        try:
            r = requests.get(url, proxies=proxies, timeout=(10, 30))
            if r.status_code not in (429, 502, 503):
                return r
        except (requests.ConnectionError, requests.Timeout):
            pass                   # the exit went away: the next try gets another one
        if n < tries - 1:
            time.sleep(2 ** n)     # 1, 2, 4 seconds
    raise RuntimeError(f"no answer from {url}")`

export const PY_SOCKS = `# pip install "requests[socks]"
# the h in socks5h sends the name lookup through the proxy too
proxy = "socks5h://USER:PASS@HOST:PORT"
proxies = {"http": proxy, "https": proxy}`

export const PY_HTTPX = `import httpx

proxy = "http://USER:PASS@HOST:PORT"

print(httpx.get("https://ifconfig.me/ip", proxy=proxy, timeout=30).text)

with httpx.Client(proxy=proxy, timeout=30) as client:  # keeps its tunnel open
    print(client.get("https://ifconfig.me/ip").text)`

export const PY_AIOHTTP = `import asyncio
import aiohttp

async def main():
    async with aiohttp.ClientSession() as session:
        async with session.get("https://ifconfig.me/ip",
                               proxy="http://USER:PASS@HOST:PORT") as r:
            print(await r.text())

asyncio.run(main())`

export const PY_ENV = `export HTTP_PROXY=http://USER:PASS@HOST:PORT
export HTTPS_PROXY=http://USER:PASS@HOST:PORT
python your_script.py`

export const PY_PLAYWRIGHT = `from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(proxy={
        "server": "http://HOST:PORT",
        "username": "USER",
        "password": "PASS",
    })
    page = browser.new_page()
    page.goto("https://ifconfig.me/ip")
    print(page.inner_text("body"))
    browser.close()`

export const PY_PLAYWRIGHT_CONTEXTS = `from playwright.sync_api import sync_playwright

PROXY = {"server": "http://HOST:PORT", "username": "USER", "password": "PASS"}

with sync_playwright() as p:
    browser = p.chromium.launch()
    for _ in range(3):
        context = browser.new_context(proxy=PROXY)    # clean cookies, new exit IP
        page = context.new_page()
        page.goto("https://ifconfig.me/ip")
        print(page.inner_text("body"))
        context.close()
    browser.close()`

/** Goes before page.goto(): the three heaviest kinds of files are never asked for. */
export const PY_PLAYWRIGHT_LIGHT = `SKIP = {"image", "media", "font"}

page.route("**/*", lambda route: route.abort()
           if route.request.resource_type in SKIP else route.continue_())`

export const PY_SELENIUM = `from selenium import webdriver
from selenium.webdriver.common.by import By

options = webdriver.ChromeOptions()
options.enable_bidi = True
options.add_argument("--proxy-server=http://HOST:PORT")  # no login in here
options.add_argument("--disable-component-update")       # no downloads of its own

driver = webdriver.Chrome(options=options)
login = driver.network.add_auth_handler("USER", "PASS")  # the login goes in here

driver.browsing_context.navigate(                        # the first page
    context=driver.current_window_handle,
    url="https://ifconfig.me/ip", wait="complete")
driver.network.remove_auth_handler(login)                # Chrome remembers it now
print(driver.find_element(By.TAG_NAME, "body").text)

driver.get("https://example.com/")                       # every other page as usual
print(driver.title)
driver.quit()`

export const PY_SELENIUM_HOME = `from selenium import webdriver
from selenium.webdriver.common.by import By

options = webdriver.ChromeOptions()
options.enable_bidi = True
options.add_argument("--proxy-server=http://HOST:PORT")

driver = webdriver.Chrome(options=options)
login = driver.network.add_auth_handler("USER", "PASS")
driver.browsing_context.navigate(
    context=driver.current_window_handle,
    url="https://ifconfig.me/ip", wait="complete")
driver.network.remove_auth_handler(login)
print(driver.find_element(By.TAG_NAME, "body").text)
driver.quit()`

/* ---- Node ---- */

export const NODE_UNDICI = `// npm install undici
import { fetch, ProxyAgent } from "undici";

const dispatcher = new ProxyAgent("http://USER:PASS@HOST:PORT");

const r = await fetch("https://ifconfig.me/ip", { dispatcher });
console.log(await r.text());`

export const NODE_ENV = `NODE_USE_ENV_PROXY=1 HTTPS_PROXY=http://USER:PASS@HOST:PORT node script.mjs`

/* ---- Error 407 ---- */

export const EXCHANGE = `CONNECT example.com:443 HTTP/1.1
Host: example.com:443

HTTP/1.1 407 Proxy Authentication Required
Proxy-Authenticate: Basic realm="proxy"

CONNECT example.com:443 HTTP/1.1
Host: example.com:443
Proxy-Authorization: Basic VVNFUjpQQVNT

HTTP/1.1 200 Connection established`

/** A small forwarder: takes a program's requests on this computer and adds the proxy login to them. */
export const FORWARDER = `# forward.py: python forward.py, then point the program at http://127.0.0.1:8080
import asyncio
import base64
import re

HOST, PORT, USER, PASS = "HOST", "PORT", "USER", "PASS"
LOGIN = b"Basic " + base64.b64encode(f"{USER}:{PASS}".encode())

async def copy(reader, writer):
    while data := await reader.read(65536):
        writer.write(data)
        await writer.drain()

async def add_login(program, proxy):
    while True:
        head = await program.readuntil(b"\\r\\n\\r\\n")
        first, rest = head.split(b"\\r\\n", 1)
        proxy.write(first + b"\\r\\nProxy-Authorization: " + LOGIN + b"\\r\\n" + rest)
        if first.startswith(b"CONNECT"):
            return await copy(program, proxy)  # https: encrypted from here on
        if body := re.search(rb"content-length: *(\\d+)", rest, re.I):
            proxy.write(await program.readexactly(int(body[1])))

async def handle(program_in, program_out):
    proxy_in, proxy_out = await asyncio.open_connection(HOST, PORT)
    jobs = [asyncio.create_task(add_login(program_in, proxy_out)),
            asyncio.create_task(copy(proxy_in, program_out))]
    await asyncio.wait(jobs, return_when=asyncio.FIRST_COMPLETED)
    for job in jobs:
        job.cancel()
    await asyncio.gather(*jobs, return_exceptions=True)
    proxy_out.close()
    program_out.close()

async def main():
    async with await asyncio.start_server(handle, "127.0.0.1", 8080) as server:
        await server.serve_forever()

asyncio.run(main())`

/* ---- The product pages ---- */

/**
 * ROTATOR, EXITS, TWO_PASS, SSH_SOCKS, SOCKS_CHECK and the table in SocksTools.vue
 * were run on this day against a test proxy on one computer: with a
 * login, a new exit for each connection, and a site that refuses some of them.
 */
export const CHECKED_POOLS = { day: '26 December 2026', iso: '2026-12-26' } as const

/**
 * The same script before and after, as a diff: ' ' stays, '-' goes, '+' is new.
 * The lines without '+' are a script that runs, and so are the lines without '-'.
 * Lines stay under 40 signs and are indented with tabs, so that RotatorDiff.vue can fit them on a phone.
 */
export const ROTATOR: ReadonlyArray<readonly [' ' | '-' | '+', string]> = [
  [' ', 'import requests'],
  ['-', 'from itertools import cycle'],
  [' ', ''],
  ['-', 'pool = open("list.txt").read().split()'],
  ['-', 'ring, dead = cycle(pool), set()'],
  ['+', 'proxy = "http://USER:PASS@HOST:PORT"'],
  [' ', ''],
  [' ', 'def get(url):'],
  ['-', '\tfor proxy in ring:'],
  ['-', '\t\tif len(dead) == len(pool):'],
  ['-', '\t\t\traise SystemExit("all dead")'],
  ['-', '\t\tif proxy in dead:'],
  ['-', '\t\t\tcontinue'],
  ['+', '\tfor attempt in range(3):'],
  [' ', '\t\tway = {"http": proxy,'],
  [' ', '\t\t\t"https": proxy}'],
  [' ', '\t\ttry:'],
  [' ', '\t\t\treturn requests.get('],
  [' ', '\t\t\t\turl, proxies=way, timeout=20)'],
  [' ', '\t\texcept requests.RequestException:'],
  ['-', '\t\t\tdead.add(proxy)'],
  ['+', '\t\t\tpass  # next try, another exit'],
  ['+', '\traise SystemExit("no exit answered")'],
]

/** Thirty connections, counted by exit IP. */
export const EXITS = `for i in $(seq 30); do
  curl -sS -w '\\n' -x http://USER:PASS@HOST:PORT \\
    https://ifconfig.me/ip
done | sort | uniq -c | sort -rn`

/** Every page over server IPs first, then the refused ones over home lines. */
export const TWO_PASS = `import requests

SERVERS = "http://USER:PASS@HOST:PORT"       # a datacenter line
HOMES = "http://USER2:PASS2@HOST2:PORT2"     # a residential line

def load(url, line):
    proxies = {"http": line, "https": line}
    return requests.get(url, proxies=proxies, timeout=30)

pages, refused = {}, []

for url in open("urls.txt").read().split():
    r = load(url, SERVERS)
    if r.ok:
        pages[url] = r.text
    elif r.status_code in (403, 429):
        refused.append(url)

for url in refused:  # only these go over home lines
    r = load(url, HOMES)
    if r.ok:
        pages[url] = r.text

print(len(pages), "loaded,", len(refused), "asked twice")`

export const SSH_SOCKS = `# a SOCKS5 port on your computer, the exit is your server
ssh -N -D 1080 you@your-server

# in a second terminal
curl -x socks5h://127.0.0.1:1080 https://ifconfig.me/ip`

/** Two commands, and in the last line what curl says when the server refuses the login. */
export const SOCKS_CHECK = `# the right login prints the exit IP
curl -x socks5h://USER:PASS@HOST:PORT https://ifconfig.me/ip

# a wrong password must not
curl -x socks5h://USER:WRONG@HOST:PORT https://ifconfig.me/ip
# curl: (97) User was rejected by the SOCKS5 server (1 1).`

/** Twenty answers, counted: is this pool enough for this site? */
export const TALLY = `for i in $(seq 20); do
  curl -sS -o /dev/null -w '%{http_code}\\n' \\
    -x http://USER:PASS@HOST:PORT https://example.com/page
done | sort | uniq -c`

export const ANDROID = `emulator @MyAvd -http-proxy http://USER:PASS@HOST:PORT`

/* ---- The API (app/pages/dashboard/api.vue has the full reference) ---- */

export const API_OPEN = `curl -X POST "$API/proxies" \\
  -H "Authorization: Bearer $KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"proxy_type": "datacenter", "name": "nightly run"}'`

export const API_LIST = `curl -X POST "$API/proxies/$LINE/list" \\
  -H "Authorization: Bearer $KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"count": 3, "country": "US", "protocol": "http",
       "session_mode": "sticky", "session_lifetime": 30}'`

export const API_LIST_ANSWER = `{
  "count": 3,
  "proxies": [
    "HOST:PORT:USER-1:PASS",
    "HOST:PORT:USER-2:PASS",
    "HOST:PORT:USER-3:PASS"
  ]
}`
