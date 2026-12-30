/* Smoke and flames are noise. It is worked out once, here, into a small picture that repeats without a seam; after
 * that every flame reads it with a single look-up instead of doing the sum again for each point of the screen. */
export const SIZE = 256
/** One turn of the picture stands for this many cells of the coarsest noise. */
export const CELLS = 8

let made: Uint8Array | null = null

/** Two fields of cloudy noise in the red and the green channel. */
export function clouds(): Uint8Array {
  if (made) return made
  let seed = 20261230
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF; return seed / 0x7FFFFFFF }
  const out = new Uint8Array(SIZE * SIZE * 4)
  for (let ch = 0; ch < 2; ch++) {
    const sum = new Float32Array(SIZE * SIZE)
    for (let o = 0, cells = CELLS, amp = 0.5; o < 4; o++, cells *= 2, amp /= 2) {
      const g = Float32Array.from({ length: cells * cells }, rnd), step = cells / SIZE
      for (let y = 0; y < SIZE; y++) {
        const fy = y * step, y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty), a = y0 * cells, b = ((y0 + 1) % cells) * cells
        for (let x = 0; x < SIZE; x++) {
          const fx = x * step, x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % cells
          const top = g[a + x0]! + (g[a + x1]! - g[a + x0]!) * sx, low = g[b + x0]! + (g[b + x1]! - g[b + x0]!) * sx
          sum[y * SIZE + x]! += amp * (top + (low - top) * sy)
        }
      }
    }
    for (let i = 0; i < sum.length; i++) out[i * 4 + ch] = Math.round(sum[i]! * 255)
  }
  for (let i = 3; i < out.length; i += 4) out[i] = 255
  return (made = out)
}

/** The red field at a point, as the graphics chip reads it. */
export function cloud(x: number, y: number): number {
  const d = clouds(), u = (x / CELLS) * SIZE - 0.5, v = (y / CELLS) * SIZE - 0.5, x0 = Math.floor(u), y0 = Math.floor(v), tx = u - x0, ty = v - y0, m = SIZE - 1
  const at = (a: number, b: number) => d[((b & m) * SIZE + (a & m)) * 4]!
  const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx, low = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx
  return (top + (low - top) * ty) / 255
}

/** When a point of a card burns, 0 first and about 1 last: from the lower right corner up, eaten into by the noise. */
export const burnTime = (u: number, v: number, seed: number) =>
  Math.hypot((u - 0.86) * 0.8, v - 1.02) * 0.62 + (cloud(u * 3.2 + seed, v * 4.4 + seed) - 0.47) * 0.62 + 0.1

/** The same two functions for the graphics chip. `K` is the noise picture. */
export const NOISE = `uniform sampler2D K;float c1(vec2 p){return texture2D(K,p*${1 / CELLS}).r;}float c2(vec2 p){return texture2D(K,p*${1 / CELLS}).g;}`
export const BURN = 'float tb(vec2 u,float s){vec2 a=u-vec2(.86,1.02);return length(a*vec2(.8,1.))*.62+(c1(u*vec2(3.2,4.4)+s)-.47)*.62+.10;}'

export function noiseTexture(gl: WebGLRenderingContext, unit: number) {
  gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIZE, SIZE, 0, gl.RGBA, gl.UNSIGNED_BYTE, clouds())
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
}

export function program(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const make = (type: number, text: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, text); gl.compileShader(s); return s }
  const p = gl.createProgram()!
  gl.attachShader(p, make(gl.VERTEX_SHADER, vertex)); gl.attachShader(p, make(gl.FRAGMENT_SHADER, fragment)); gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null
  const u: Record<string, WebGLUniformLocation> = {}
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const name = gl.getActiveUniform(p, i)!.name; u[name] = gl.getUniformLocation(p, name)! }
  return { p, u, a: gl.getAttribLocation(p, 'a') }
}
