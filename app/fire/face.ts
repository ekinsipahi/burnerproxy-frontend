/* The face of a card: country and kind of line in two corners, an engraved globe with the exit marked on it, the
 * address below. Drawn once per card and kept. */
import type { Exit, Suit } from '~/data/exits'

export const FACE_W = 500
export const FACE_H = 700
const INK = '#15110E', BONE = '#F1EFEB', FLAME = '#E8420B'

let earth: Promise<ImageData | null> | null = null
export const loadEarth = () => (earth ??= new Promise((ok) => {
  const i = new Image()
  i.onerror = () => ok(null)
  i.onload = () => {
    const c = document.createElement('canvas'); c.width = i.width; c.height = i.height
    const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(i, 0, 0)
    ok(x.getImageData(0, 0, c.width, c.height))
  }
  i.src = '/fire/earth.png'
}))

function suit(x: CanvasRenderingContext2D, kind: Suit, s: number) {
  if (kind === 'home') {
    x.beginPath()
    for (const [a, b] of [[0, -0.5], [0.52, -0.04], [0.38, -0.04], [0.38, 0.46], [0.11, 0.46], [0.11, 0.16], [-0.11, 0.16], [-0.11, 0.46], [-0.38, 0.46], [-0.38, -0.04], [-0.52, -0.04]] as const) x.lineTo(a * s, b * s)
    x.fill()
  }
  else if (kind === 'cell') for (let i = 0; i < 4; i++) { const h = (i + 1) * 0.24 * s; x.fillRect((-0.48 + i * 0.25) * s, 0.46 * s - h, 0.18 * s, h) }
  else for (let i = 0; i < 3; i++) x.fillRect(-0.46 * s, (-0.46 + i * 0.32) * s, 0.92 * s, 0.25 * s)
}

const RAD = Math.PI / 180
function globe(x: CanvasRenderingContext2D, land: ImageData | null, r: number, la0: number, lo0: number) {
  const tilt = la0 * RAD * 0.75, C = Math.cos(tilt), S = Math.sin(tilt)
  const at = (la: number, lo: number): [number, number, number] => {
    const a = la * RAD, b = (lo - lo0) * RAD, X = Math.cos(a) * Math.sin(b), Y = Math.sin(a), Z = Math.cos(a) * Math.cos(b)
    return [X * r, -(Y * C - Z * S) * r, Y * S + Z * C]
  }
  const net = new Path2D()
  const run = (f: (k: number) => [number, number, number]) => { let pen = false; for (let i = 0; i <= 72; i++) { const q = f(i / 72); if (q[2] < 0) { pen = false; continue } if (pen) net.lineTo(q[0], q[1]); else net.moveTo(q[0], q[1]); pen = true } }
  for (let l = -180; l < 180; l += 20) run(k => at(-90 + 180 * k, l))
  for (let l = -75; l <= 75; l += 15) run(k => at(l, -180 + 360 * k))
  x.strokeStyle = INK; x.globalAlpha = 0.34; x.lineWidth = 1; x.stroke(net); x.globalAlpha = 1
  if (land) {
    // the land is hatched along the parallels, thicker towards the light: six widths, each drawn in one go
    const strokes = Array.from({ length: 6 }, () => new Path2D())
    for (let la = -58; la < 82; la += 2.2) {
      const row = Math.floor(((90 - la) / 180) * land.height) * land.width
      let from: [number, number, number] | null = null
      for (let lo = lo0 - 94; lo < lo0 + 94; lo += 2) {
        const L = (lo + 540) % 360, q = at(la, lo)
        const on = q[2] > 0.04 && land.data[(row + Math.floor((L / 360) * land.width)) * 4]! > 127
        if (on && from) { const w = strokes[Math.min(5, Math.floor(q[2] ** 0.7 * (0.45 + 0.55 * (0.5 - (q[0] / r) * 0.5)) * 6))]!; w.moveTo(from[0], from[1]); w.lineTo(q[0], q[1]) }
        from = on ? q : null
      }
    }
    strokes.forEach((p, i) => { x.lineWidth = 0.9 + i * 0.45; x.stroke(p) })
  }
  for (const [w, d] of [[2.7, 0], [1.1, 8]] as const) { x.lineWidth = w; x.beginPath(); x.arc(0, 0, r + d, 0, 7); x.stroke() }
  return at
}

/** With `top` the address stands above the globe: the lower half of that card is behind something. */
export function drawFace(e: Exit, land: ImageData | null, width = FACE_W, top = false): HTMLCanvasElement {
  const c = document.createElement('canvas'), k = width / 560, W = 560, H = 784
  c.width = width; c.height = Math.round(H * k)
  const x = c.getContext('2d')!
  x.scale(k, k); x.fillStyle = BONE; x.fillRect(0, 0, W, H)
  const corner = () => {
    x.fillStyle = e.suit === 'home' ? FLAME : INK; x.textAlign = 'center'
    x.font = '700 74px "Sometype Mono",monospace'; x.fillText(e.country, 78, 92)
    x.save(); x.translate(78, 140); suit(x, e.suit, 46); x.restore()
  }
  corner(); x.save(); x.translate(W, H); x.rotate(Math.PI); corner(); x.restore()
  x.save(); x.translate(W / 2, H * 0.435)
  const q = globe(x, land, 176, e.la, e.lo - 14)(e.la, e.lo)
  x.translate(q[0], q[1])
  for (const [r, colour] of [[25, BONE], [18, FLAME]] as const) { x.fillStyle = colour; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill() }
  x.fillStyle = BONE; suit(x, e.suit, 20); x.restore()
  x.fillStyle = INK; x.textAlign = 'center'
  x.font = '700 47px "Sometype Mono",monospace'; x.fillText(e.ip, top ? 338 : W / 2, top ? 88 : H * 0.755)
  x.font = '600 25px "Sometype Mono",monospace'; x.fillText(`${e.city}, ${e.country}`, top ? 338 : W / 2, top ? 126 : H * 0.755 + 40)
  x.strokeStyle = 'rgba(21,17,14,.28)'; x.lineWidth = 2; x.beginPath(); x.roundRect?.(14, 14, W - 28, H - 28, 26); x.stroke()
  return c
}
export const cardFont = () => Promise.all([document.fonts?.load('700 47px "Sometype Mono"'), document.fonts?.load('600 25px "Sometype Mono"')]).catch(() => {})
