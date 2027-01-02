/* A hand of cards, each an exit IP. On the first page a spark runs along the fuse from your script through the card
 * in front to the site, then that card burns to ash and the next one is dealt. On the other pages the hand stands
 * behind a window, without the fuse.
 *
 * Made to be light: the noise and the card faces are drawn once and kept, only the one burning card has the
 * expensive drawing, its ash is worked out when it catches fire and not with every picture, and nothing at all is
 * drawn while nothing moves. A computer that falls behind gets a coarser picture by itself. */
import { EXIT_COUNT, sampleExit, type Exit } from '~/data/exits'
import { cardFont, drawFace, loadEarth } from './face'
import { BURN, burnTime, NOISE, noiseTexture, program } from './noise'

export interface TableOptions {
  /** the picture of the cards */
  cards: HTMLCanvasElement
  /** the fuse behind it, where there is one */
  fuse?: HTMLCanvasElement | null
  /** the hand stands low and wide, its lower part is behind something */
  low?: boolean
  /** lights up with the fire; only its opacity changes */
  glow?: HTMLElement | null
  /** a card is in front: which exit, and the number of the connection */
  dealt?: (exit: Exit, connection: number) => void
  burnt?: (exit: Exit) => void
  /** the site has answered (or a new request is on its way) */
  answered?: (yes: boolean) => void
  /** burn cards by itself, this many */
  auto?: number
  /** the exits on the table, all of the sample when left out */
  exits?: Exit[]
}
export interface Table { burn: () => void; hold: (on: boolean) => void; stop: () => void }

interface Card { e: Exit; tex: WebGLTexture; k: number; b: number; s: number; t: number; p: number[]; glow: number; ash: number }
type XY = [number, number]

const SPEED = 0.52        // burn time per second
const LIFE = 3.4          // the oldest flake, seconds
const FLAKES = 1500
const POSE = `uniform vec2 R,P,Z;uniform vec3 A;vec4 put(vec2 l){float c=cos(A.x),s=sin(A.x),x=l.x*c,z=l.x*s;float y=l.y*cos(A.y)-z*sin(A.y);z=l.y*sin(A.y)+z*cos(A.y);vec2 q=vec2(x*cos(A.z)-y*sin(A.z),x*sin(A.z)+y*cos(A.z));float w=1.-z/1500.;vec2 k=(P+q/w)/R*2.-1.;return vec4(vec2(k.x,-k.y)*w,0.,w);}`
const HEAD = 'precision highp float;varying vec2 u;uniform sampler2D C;uniform vec2 Z;float rr(vec2 p){vec2 q=abs((p-.5)*Z)-Z*.5+Z.x*.055;return length(max(q,0.))-Z.x*.055;}'
const QUAD = (x0: number, x1: number, y0: number, y1: number) => `attribute vec2 a;varying vec2 u;${POSE}void main(){u=vec2(mix(${x0.toFixed(2)},${x1.toFixed(2)},a.x),mix(${y0.toFixed(2)},${y1.toFixed(2)},a.y));gl_Position=put((u-.5)*Z);}`
/** A card that is not burning: its face, the light of the fire on it, its shadow. Light and shadow are gone before the
 * edge of the square they are drawn in (w), however coarse the picture is. */
const FS_CARD = `${HEAD}uniform float L,D,G;void main(){float d=rr(u),in0=smoothstep(1.,-1.,d),r=d/Z.x,w=smoothstep(0.,.09,min(min(u.x+.14,1.14-u.x),min(u.y+.10,1.14-u.y)));vec3 c=texture2D(C,u).rgb*D+vec3(1.,.42,.1)*L*(.12+.28*u.y)+vec3(1.,.5,.12)*G*exp(min(r,0.)*18.)*1.3;
float sh=exp(-max(rr(u-vec2(0.,.03)),0.)/Z.x*24.)*.55*(1.-in0)*w;gl_FragColor=vec4(c*in0+vec3(1.,.38,.06)*G*exp(-max(r,0.)*20.)*(1.-in0)*.8*w,max(in0,sh));}`
/** The burning card. The flames above a point are the fire found on six looks down from it. */
const FS_FIRE = `${HEAD}uniform float B,S,T,D;${NOISE}${BURN}
vec3 fire(float k){return mix(mix(mix(vec3(.45,.05,.0),vec3(1.,.27,.02),smoothstep(0.,.4,k)),vec3(1.,.66,.14),smoothstep(.35,.72,k)),vec3(1.,.96,.78),smoothstep(.7,1.,k));}
void main(){float d=rr(u),in0=smoothstep(1.,-1.,d),e=tb(u,S)-B,left=in0*smoothstep(-.004,.004,e);vec3 col=vec3(0.);float al=0.;
 if(left>0.){vec3 c=texture2D(C,u).rgb*D;c=mix(c,c*vec3(.72,.5,.3),smoothstep(.30,.10,e));c=mix(c,vec3(.055,.035,.028),smoothstep(.13,.045,e+(c2(u*22.)-.47)*.07));if(e<.09)c+=fire(.55+.45*c2(u*14.+T))*exp(-max(e,0.)*70.)*1.5;col=c*left;al=left;}
 if(e<0.&&e>-.2&&in0>0.){float lace=smoothstep(.47,.55,c2(u*vec2(26.,20.)+S*3.))*smoothstep(-.20,-.02,e)*(1.-left)*in0;vec3 ash=mix(vec3(.17,.155,.15),vec3(1.,.32,.04),smoothstep(-.07,0.,e)*(.6+.4*sin(T*9.+u.x*30.)));col=mix(col,ash,lace);al=max(al,lace*.92);}
 if(e<.40){float sway=(c1(vec2(u.x*5.+S,u.y*4.2+T*2.4))-.47)*.30,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),f=0.;
  for(int i=0;i<6;i++){float k=(float(i)+j)/6.;vec2 q=u+vec2(sway*k,k*.42);float x=(tb(q,S)-B+.02)/.055;f+=smoothstep(6.,-6.,rr(q))*exp(-x*x)*(1.-k)*(1.-k);}
  f=clamp(f*.80,0.,1.);f*=smoothstep(.12,.60,c1(vec2(u.x*9.+S,u.y*5.+T*3.4))*.75+c2(vec2(u.x*24.,u.y*11.+T*5.))*.25+f*.30);col=col*(1.-f*.55)+fire(f)*smoothstep(.02,.34,f);al=max(al,f*.75);}
 gl_FragColor=vec4(col,al);}`
/** Sparks that cool down to ash. When and where each one leaves the card comes with it. */
const VS_ASH = `attribute vec4 a;uniform float B,T,Q;varying vec4 k;${POSE}void main(){float g=(B-a.w)*${(1 / SPEED).toFixed(3)},life=1.2+${(LIFE - 1.2).toFixed(1)}*a.z,s=fract(a.z*37.);k=vec4(0.);gl_Position=vec4(3.);gl_PointSize=0.;if(g>0.&&g<life){
 vec2 l=(a.xy-.5)*Z;l.x+=(sin(a.y*11.+T*1.9+s*6.)*.10+sin(a.x*7.+g*2.3)*.07)*Z.x*g+g*g*Z.x*.05;l.y-=Z.y*(.10+.26*s)*g*(1.-.12*g)-step(.6,s)*g*g*Z.y*.035;gl_Position=put(l);float h=smoothstep(1.1+s,0.,g);gl_PointSize=Q*(1.6+4.2*a.z*(1.-g/life))*(1.+.8*step(.93,s));
 vec3 c=mix(vec3(.36,.34,.33),mix(vec3(1.,.30,.03),vec3(1.,.82,.35),h*h),h);float al=smoothstep(life,life*.45,g)*mix(.75,1.,h);k=vec4(c*al,al*mix(.85,.1,h));}}`
const FS_ASH = 'precision mediump float;varying vec4 k;void main(){vec2 p=gl_PointCoord-.5;gl_FragColor=k*smoothstep(.5,.3,max(abs(p.x)*1.2+abs(p.y)*.5,abs(p.y)*.9));}'

const SCALES = [1, 0.75, 0.55, 0.42]
const MEMO = 'fire-size'

export function startTable(o: TableOptions): Table | null {
  const { cards: cv, fuse, low } = o
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' })
  if (!gl) return null
  const still = program(gl, QUAD(-0.14, 1.14, -0.1, 1.14), FS_CARD), burning = program(gl, QUAD(-0.18, 1.18, -0.5, 1.04), FS_FIRE), ash = program(gl, VS_ASH, FS_ASH)
  if (!still || !burning || !ash) return null
  const x = fuse?.getContext('2d'), exits = o.exits ?? Array.from({ length: EXIT_COUNT }, (_, i) => sampleExit(i + 1))
  const quad = gl.createBuffer(), flakes = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ARRAY_BUFFER, flakes); gl.bufferData(gl.ARRAY_BUFFER, FLAKES * 16, gl.DYNAMIC_DRAW)
  noiseTexture(gl, 1); gl.activeTexture(gl.TEXTURE0)
  gl.useProgram(burning.p); gl.uniform1i(burning.u.K!, 1)
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0)

  let W = 0, H = 0, dp = 1, lp = 1, over = false, ready = false, on = false, raf = 0
  let land: ImageData | null = null
  const G = { ch: 0, cw: 0, x: 0, y: 0, you: [0, 0] as XY, site: [0, 0] as XY }
  const T0 = performance.now(), now = () => (performance.now() - T0) / 1e3

  /* --- the faces: the five on the table at once, the others while the page has nothing to do --- */
  const faces = new Map<string, WebGLTexture>()
  function face(e: Exit) {
    let t = faces.get(e.ip)
    if (t) return t
    t = gl!.createTexture()!
    gl!.bindTexture(gl!.TEXTURE_2D, t); gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, drawFace(e, land, undefined, low))
    for (const [k, v] of [[gl!.TEXTURE_MIN_FILTER, gl!.LINEAR], [gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE], [gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE]] as const) gl!.texParameteri(gl!.TEXTURE_2D, k, v)
    faces.set(e.ip, t)
    return t
  }
  const later = (f: () => void) => (window.requestIdleCallback ? window.requestIdleCallback(f, { timeout: 4000 }) : window.setTimeout(f, 120))
  function prepare() {
    const e = exits.find(q => !faces.has(q.ip))
    if (e && !over) later(() => { if (!over) { face(e); prepare() } })
  }

  /* --- the size of the picture, and how fine it is drawn --- */
  let level = !calm && (navigator.hardwareConcurrency || 8) <= 4 ? 1 : 0, trying = false, settled = false, skip = 6, gaps: number[] = []
  try { if (!calm) level = Math.min(SCALES.length - 1, Math.max(level, Number(sessionStorage.getItem(MEMO)) || 0)) } catch { /* private window */ }
  let bed: HTMLCanvasElement | null = null, ways: [XY[], XY[]] = [[], []]
  /** While something burns the picture may be coarse. The moment the hand lies still it is drawn once more, sharp. */
  let sharp = false
  function grain(fine: boolean) {
    sharp = fine; dp = lp * (fine ? 1 : SCALES[level]!)
    cv.width = Math.round(W * dp); cv.height = Math.round(H * dp)
    gl!.viewport(0, 0, cv.width, cv.height)
  }
  function size() {
    W = cv.clientWidth; H = cv.clientHeight
    if (!W || !H) return
    lp = Math.min(devicePixelRatio || 1, 1.5, Math.max(1, Math.sqrt(1.6e6 / (W * H))))
    grain(false)
    // the whole hand stays inside the picture, so that no card is cut off in the middle of the page
    const ch = low ? Math.min(H * 0.66, W * 0.57) : Math.min(H * 0.64, W * 0.59)
    Object.assign(G, { ch, cw: ch / 1.4, x: W * 0.5, y: low ? H * 0.25 + ch * 0.5 : H * 0.49, you: [W * 0.05, H * 0.82], site: [W * 0.95, H * 0.14] })
    if (fuse && x) { fuse.width = Math.round(W * lp); fuse.height = Math.round(H * lp); layFuse(fuse) }
    for (const c of hand) if (c.k >= 0) c.p = pose(c.k)
  }
  /** Looks at how far apart the browser's frames come while something burns. */
  function pace(d: number) {
    if (settled || calm) return
    if (skip > 0) { skip--; return }
    if (d > 0.5) return
    gaps.push(d)
    if (gaps.length < 12) return
    const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length, capped = gaps.every(g => g > 0.028 && g < 0.039)
    gaps = []
    const go = (to: number) => { level = Math.min(SCALES.length - 1, to); skip = 4; try { sessionStorage.setItem(MEMO, String(level)) } catch { /* private window */ } size() }
    // an even thirty a second that a coarser picture does not change is a phone saving power, not a slow drawing
    if (trying && capped) { settled = true; go(level - 1); return }
    trying = false
    if (mean < 0.023 || level === SCALES.length - 1) return
    trying = capped; go(level + (mean > 0.045 ? 2 : 1))
  }

  /* --- the cards: k 0 in front, 1 to 4 in the hand behind it, -1 burning --- */
  const hand: Card[] = []
  let next = 0, connection = 5, held = false, left = calm ? 0 : o.auto ?? 0, t0 = 0, said = false
  function pose(k: number): number[] {
    const { x, y, ch } = G
    if (k <= 0) return [x, y, -0.1, 0.02, -0.045, 1, 1]
    const a = ([0, 0.19, -0.18, 0.36, -0.34][k] ?? 0), R = ch * 1.25
    return [x + Math.sin(a) * R, y + R * 0.8 - Math.cos(a) * R * 0.86, a * 0.25, 0, a, low ? 0.86 : 0.8, k < 3 ? 0.56 : 0.34]
  }
  function deal(k: number, p = pose(k)) {
    const e = exits[next++ % exits.length]!
    hand.push({ e, tex: face(e), k, b: -1, s: Math.random() * 40, t: 0, p, glow: 0, ash: 0 })
  }
  const front = () => hand.find(c => c.k === 0)
  function request(at: number) { t0 = at; said = false; connection++; o.answered?.(false); const f = front(); if (f) o.dealt?.(f.e, connection) }
  function burn() {
    const f = front()
    if (!f || !ready) return
    if (held) { request(now()); wake(); return }
    for (let i = hand.length - 1; i >= 0; i--) if (hand[i]!.k < 0) hand.splice(i, 1)
    f.k = -1; f.b = -0.08; f.t = now()
    // every flake knows when the fire reaches it: sorted, so only those in the air are drawn
    const d = new Float32Array(FLAKES * 4), rows = Array.from({ length: FLAKES }, () => { const u = Math.random(), v = Math.random(); return [u, v, Math.random(), burnTime(u, v, f.s)] }).sort((a, b) => a[3]! - b[3]!)
    rows.forEach((r, i) => d.set(r, i * 4)); times = rows.map(r => r[3]!)
    gl!.bindBuffer(gl!.ARRAY_BUFFER, flakes); gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, d)
    for (const c of hand) if (c.k > 0) c.k--
    deal(4, [W + G.cw * 0.6, H * 0.5, 0, 0, 1.1, 0.8, 0.3])
    o.burnt?.(f.e); request(now() + 0.55); wake()
  }
  let times: number[] = []

  /* --- the fuse: you, the card, the site --- */
  function layFuse(fuse: HTMLCanvasElement) {
    const { you, site, x: cx, y: cy, cw, ch } = G
    const curve = (P: XY[]) => Array.from({ length: 41 }, (_, i): XY => { const k = i / 40, j = 1 - k, f = (q: 0 | 1) => j * j * j * P[0]![q] + 3 * j * j * k * P[1]![q] + 3 * j * k * k * P[2]![q] + k * k * k * P[3]![q]; return [f(0), f(1)] })
    ways = [curve([you, [you[0] + cw * 0.3, you[1] + ch * 0.16], [cx - cw * 0.9, cy + ch * 0.32], [cx, cy + ch * 0.1]]), curve([[cx, cy - ch * 0.1], [cx + cw * 0.8, cy - ch * 0.36], [site[0] - cw * 0.35, site[1] + ch * 0.2], site])]
    bed = document.createElement('canvas'); bed.width = fuse.width; bed.height = fuse.height
    const b = bed.getContext('2d')!; b.scale(lp, lp); b.lineWidth = 5
    for (const w of ways) for (const [colour, dash] of [['#3A2C22', []], ['#8A6A4C', [3, 4]]] as Array<[string, number[]]>) { b.strokeStyle = colour; b.setLineDash(dash); b.beginPath(); w.forEach(q => b.lineTo(...q)); b.stroke() }
  }
  function spark(x: CanvasRenderingContext2D, q: XY) {
    const s = 26 + 8 * Math.random(), g = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], s)
    g.addColorStop(0, '#FFFBE6'); g.addColorStop(0.18, '#FFC34A'); g.addColorStop(0.45, 'rgba(255,96,10,.55)'); g.addColorStop(1, 'rgba(255,60,0,0)')
    x.fillStyle = g; x.fillRect(q[0] - s, q[1] - s, s * 2, s * 2); x.fillStyle = '#FFC34A'
    for (let i = 0; i < 6; i++) { const w = Math.random() * 6.3, d = 8 + Math.random() * 22; x.fillRect(q[0] + Math.cos(w) * d, q[1] + Math.sin(w) * d, 2, 2) }
  }
  let drawn = -1
  function lightFuse(h: number) {
    const a = Math.max(0, Math.min(1, h / 0.75)), b = Math.max(0, Math.min(1, (h - 0.95) / 0.6))
    if (a + b === drawn) return
    drawn = a + b
    if (b >= 1 && !said) { said = true; o.answered?.(true) }
    if (!fuse || !x) return
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, fuse.width, fuse.height); if (bed) x.drawImage(bed, 0, 0)
    x.setTransform(lp, 0, 0, lp, 0, 0)
    ways.forEach((w, i) => {
      const k = i ? b : a, m = Math.round(k * 40)
      if (!m) return
      for (const [colour, wide] of [['rgba(255,100,18,.22)', 11], ['rgba(255,120,30,.95)', 2.6]] as const) { x.strokeStyle = colour; x.lineWidth = wide; x.beginPath(); for (let j = 0; j <= m; j++) x.lineTo(...w[j]!); x.stroke() }
      if (k < 1) spark(x, w[m]!)
    })
  }

  /* --- one picture --- */
  function put(pr: NonNullable<ReturnType<typeof program>>, c: Card) {
    const p = c.p, u = pr.u
    gl!.uniform2f(u.R!, cv.width, cv.height); gl!.uniform2f(u.P!, p[0]! * dp, p[1]! * dp); gl!.uniform2f(u.Z!, G.cw * p[5]! * dp, G.ch * p[5]! * dp); gl!.uniform3f(u.A!, p[2]!, p[3]!, p[4]!)
  }
  let shine = -1
  /** Draws, and says whether anything still moves. */
  function frame(t: number, dt: number): boolean {
    let busy = false
    const h = t - t0
    for (let i = hand.length - 1; i >= 0; i--) {
      const c = hand[i]!
      if (c.k < 0) {
        c.b = -0.08 + (t - c.t) * SPEED; c.p[1]! -= dt * 5; c.p[2]! += (0.12 - c.p[2]!) * dt
        if (c.b > 1.15 + LIFE * SPEED) hand.splice(i, 1)
        busy = true
        continue
      }
      const q = pose(c.k), z = 1 - (c.k ? 0.02 : 0.004) ** dt
      q.forEach((v, j) => { const d = v - c.p[j]!; if (Math.abs(d) > (j < 2 ? 0.3 : 0.002)) { c.p[j]! += d * z; busy = true } else c.p[j] = v })
      c.glow = c.k ? 0 : Math.max(0, 1 - Math.abs(h - 1) / 0.3)
    }
    if (h < 1.7) busy = true
    lightFuse(calm ? 9 : h)
    const lit = hand.find(c => c.k < 0), blaze = lit ? Math.max(0, Math.min(1, (lit.b + 0.1) * 4)) * Math.max(0, 1 - Math.max(0, lit.b - 0.75) * 2.4) : 0, L = blaze * (0.8 + 0.2 * Math.random())
    if (o.glow && Math.abs(L - shine) > 0.03) { shine = L; o.glow.style.opacity = L.toFixed(2) }

    gl!.clear(gl!.COLOR_BUFFER_BIT); gl!.bindBuffer(gl!.ARRAY_BUFFER, quad)
    gl!.useProgram(still!.p); gl!.enableVertexAttribArray(still!.a); gl!.vertexAttribPointer(still!.a, 2, gl!.FLOAT, false, 0, 0)
    for (const c of hand.filter(q => q.k >= 0).sort((a, b) => b.k - a.k)) {
      put(still!, c); gl!.bindTexture(gl!.TEXTURE_2D, c.tex)
      gl!.uniform1f(still!.u.D!, c.p[6]!); gl!.uniform1f(still!.u.L!, L * (c.k ? 0.8 : 0.35)); gl!.uniform1f(still!.u.G!, c.glow); gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
    }
    if (lit) {
      if (lit.b < 1.3) {
        gl!.useProgram(burning!.p); gl!.enableVertexAttribArray(burning!.a); gl!.vertexAttribPointer(burning!.a, 2, gl!.FLOAT, false, 0, 0)
        put(burning!, lit); gl!.bindTexture(gl!.TEXTURE_2D, lit.tex)
        gl!.uniform1f(burning!.u.B!, lit.b); gl!.uniform1f(burning!.u.S!, lit.s); gl!.uniform1f(burning!.u.T!, t); gl!.uniform1f(burning!.u.D!, 1); gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
      }
      let a = lit.ash; while (a < FLAKES && times[a]! < lit.b - LIFE * SPEED) a++
      lit.ash = a; let z = a; while (z < FLAKES && times[z]! < lit.b) z++
      if (z > a) {
        gl!.useProgram(ash!.p); gl!.bindBuffer(gl!.ARRAY_BUFFER, flakes); gl!.enableVertexAttribArray(ash!.a); gl!.vertexAttribPointer(ash!.a, 4, gl!.FLOAT, false, 0, 0)
        put(ash!, lit); gl!.uniform1f(ash!.u.B!, lit.b); gl!.uniform1f(ash!.u.T!, t); gl!.uniform1f(ash!.u.Q!, dp * G.ch / 520); gl!.drawArrays(gl!.POINTS, a, z - a)
      }
    }
    return busy
  }

  /* --- running: only while the table is in sight and something moves --- */
  let last = 0, rest = 0
  function loop(ms: number) {
    raf = 0
    if (over || !on || !ready || document.hidden) return
    const d = (ms - last) / 1e3
    if (d < 0.0145) { raf = requestAnimationFrame(loop); return }
    last = ms
    if (sharp) grain(false)
    if (hand.some(c => c.k < 0)) pace(d)
    if (frame(now(), Math.min(0.05, d))) { raf = requestAnimationFrame(loop); return }
    if (level) { grain(true); frame(now(), 0) }
    if (left > 0 && !held) { left--; clearTimeout(rest); rest = window.setTimeout(burn, 900) }
  }
  function wake() { if (!raf && !over) { last = performance.now(); raf = requestAnimationFrame(loop) } }

  const io = new IntersectionObserver((e) => { on = e[0]!.isIntersecting; if (on) wake() })
  const ro = new ResizeObserver(() => { if (cv.clientWidth === W && cv.clientHeight === H) return; size(); if (ready) { frame(now(), 0.016); wake() } })
  const seen = () => { if (!document.hidden) wake() }
  document.addEventListener('visibilitychange', seen)
  Promise.all([loadEarth(), cardFont()]).then(async ([l]) => {
    if (over) return
    land = l; size(); ready = true; t0 = now() + 99
    ro.observe(cv); io.observe(cv)
    // the hand comes up from below, one card after the other: each face is drawn on its own, so the page never stands still
    for (let k = 4; k >= 0; k--) {
      deal(k, calm ? pose(k) : [W * 0.5 + (k % 2 ? 1 : -1) * G.cw * 0.5, H + G.ch * 0.6, 0, 0, k % 2 ? 0.6 : -0.6, 0.8, 0.3])
      if (!calm) wake()
      await new Promise(r => setTimeout(r, 45))
      if (over) return
    }
    t0 = calm ? -9 : now() + 0.6
    const f = front(); if (f) o.dealt?.(f.e, connection)
    if (calm) frame(0, 1)
    else wake()
    prepare()
  })
  return {
    burn() { left = 0; clearTimeout(rest); burn() },
    hold(v) { held = v; if (v) { left = 0; clearTimeout(rest) } },
    stop() { over = true; cancelAnimationFrame(raf); clearTimeout(rest); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', seen); gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
}
