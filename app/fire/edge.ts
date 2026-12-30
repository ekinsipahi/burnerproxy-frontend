/* The burnt edge between two parts of a page. It is worked out once for the width of the window: the paper with its
 * char, and two layers of embers over it. What moves afterwards is only how strongly the two layers show, which the
 * browser does by itself (see BurntEdge.vue). */
import { NOISE, noiseTexture, program } from './noise'

const FS = `precision highp float;uniform vec2 R;uniform float S,U,V,Y;uniform vec3 C;${NOISE}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/V;float H=R.y/V,y=mix(f.y,H-f.y,U);
 float e=(y-H*.5)/H+(c1(vec2(f.x*.0085+S,S))-.48)*.62+(c2(vec2(f.x*.05,y*.05)+S)-.47)*.30,a=smoothstep(-.006,.006,e);
 if(Y<.5){gl_FragColor=vec4(mix(vec3(.05,.035,.03),C,smoothstep(.045,.30,e+(c2(f*.11)-.47)*.16))*a,a);return;}
 float lit=smoothstep(.40,.72,c1(vec2(f.x*.012+Y*3.7,Y*2.3+S)));
 vec3 g=(vec3(1.,.36,.05)*(exp(-abs(e)*70.)*1.5+exp(-max(e,0.)*24.)*.6*step(0.,e)+(1.-a)*exp(min(e,0.)*30.)*.5)+vec3(1.,.8,.4)*exp(-abs(e)*150.))*lit;
 gl_FragColor=vec4(min(g,vec3(1.)),clamp(max(g.r,g.g)*.8,0.,1.));}`

let tool: { cv: HTMLCanvasElement; gl: WebGLRenderingContext; pr: NonNullable<ReturnType<typeof program>>; idle: number } | null = null
function open() {
  if (tool) return tool
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false })
  const pr = gl && program(gl, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', FS)
  if (!gl || !pr) return null
  gl.useProgram(pr.p); noiseTexture(gl, 0); gl.uniform1i(pr.u.K!, 0)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(pr.a); gl.vertexAttribPointer(pr.a, 2, gl.FLOAT, false, 0, 0)
  return (tool = { cv, gl, pr, idle: 0 })
}

/** Draws the paper and the two ember layers. False when this browser cannot. */
export function drawEdge(layers: HTMLCanvasElement[], paper: [number, number, number], seed: number, down: boolean): boolean {
  const t = open()
  if (!t) return false
  const { cv, gl, pr } = t, w = layers[0]!.clientWidth, h = layers[0]!.clientHeight, k = Math.min(devicePixelRatio || 1, 1.5)
  if (!w || !h) return true
  cv.width = Math.round(w * k); cv.height = Math.round(h * k)
  gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(pr.u.R!, cv.width, cv.height); gl.uniform1f(pr.u.V!, k)
  gl.uniform1f(pr.u.S!, seed); gl.uniform1f(pr.u.U!, down ? 1 : 0); gl.uniform3f(pr.u.C!, paper[0] / 255, paper[1] / 255, paper[2] / 255)
  layers.forEach((c, i) => {
    gl.uniform1f(pr.u.Y!, i); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3)
    c.width = cv.width; c.height = cv.height; c.getContext('2d')!.drawImage(cv, 0, 0)
  })
  // the drawing board is given back once no edge asked for it for a while
  clearTimeout(t.idle)
  t.idle = window.setTimeout(() => { gl.getExtension('WEBGL_lose_context')?.loseContext(); tool = null }, 8000)
  return true
}
