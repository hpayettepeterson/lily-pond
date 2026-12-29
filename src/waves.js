import * as T from 'three'
import { U, rng, PACE } from './water.js'
const { sin, cos, sqrt, exp, PI, max, min } = Math, D = PI / 180, ss = (x, a, b) => { x = max(0, min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x) }

/* The waves of the pond: 16 waves from 2.5 m down to 17 cm, and below that a small moving picture of ripples.
   All of them are described for a wind that blows along x. "uDir" turns them into the real direction. */
const N = 16, W = [], r = rng(52)
for (let i = 0; i < N; i++) { // long waves run with the wind, short ones also at an angle to it
  const L = 2.5 * .835 ** i * (.95 + .10 * r()), k = 2 * PI / L, a = [.16, -.34, .42, -.12, .58, -.50, .22, -.78, .70, -.30, .95, -.62, .10, 1.10, -.95, .45][i] + .08 * (r() - .5)
  W.push({ x: k * cos(a), y: k * sin(a), k, w: sqrt(9.81 * k + 7.3e-5 * k ** 3), p: 2 * PI * r() })
}
const D16 = Array.from({ length: 4 }, () => new T.Vector4()), P16 = Array.from({ length: 4 }, () => new T.Vector4()), at = (list, i, v) => list[i >> 2].setComponent(i & 3, v)
Object.assign(U, {
  uGlass: { value: 0 }, // the view at the waterline looks through a pane of glass; the water starts this far in front of the eye
  uDir: { value: new T.Vector2(1, 0) }, uAmp: { value: D16 }, uPhase: { value: P16 }, uCrest: { value: 0 }, uBlow: { value: 0 }, tRip: { value: null },
  uSea: { value: new T.Vector4(0, 0, 1, 1) } // slope of all waves, slope of the ripples, how much of the water has no ripples, how much wind reaches the water near the eye
})

const G4 = f => Array.from({ length: 4 }, (_, g) => f(g, `vec4(${[0, 1, 2, 3].map(j => W[g * 4 + j].x.toFixed(4))})`, `vec4(${[0, 1, 2, 3].map(j => W[g * 4 + j].y.toFixed(4))})`)).join('\n  ')
export const waveGLSL = /* glsl */`
uniform vec4 uAmp[4],uPhase[4];uniform float uCrest;
vec2 along(vec2 q){return vec2(dot(q,uDir),uDir.x*q.y-uDir.y*q.x);}
vec2 back(vec2 s){return uDir*s.x+vec2(-uDir.y,uDir.x)*s.y;}
vec3 tops(vec3 r){r.yz*=1.+2.*uCrest*r.x;r.x+=uCrest*r.x*r.x;return vec3(r.x,back(r.yz));} // the crests are sharper than the troughs
vec3 wave(vec2 p){ // height, slope x, slope z
  vec2 q=along(p);vec3 r=vec3(0.);vec4 X,Y,g,c;
  ${G4((g, x, y) => `X=${x};Y=${y};g=X*q.x+Y*q.y-uPhase[${g}];c=uAmp[${g}]*cos(g);r+=vec3(dot(uAmp[${g}],sin(g)),dot(c,X),dot(c,Y));`)}
  return tops(r);
}
// The same for one point of a picture that covers the size "u" and "v" on the water. A wave that is too small for this point would only flicker: it is left out, and its slope goes into "lost".
vec3 waves(vec2 p,vec2 u,vec2 v,out float lost){
  vec2 q=along(p),a=along(u),b=along(v);vec3 r=vec3(0.);lost=0.;vec4 X,Y,A,g,c;
  ${G4((g, x, y) => `X=${x};Y=${y};g=X*a.x+Y*a.y;c=X*b.x+Y*b.y;A=uAmp[${g}]*exp(-.17*(g*g+c*c));lost+=.5*dot(uAmp[${g}]*uAmp[${g}]-A*A,X*X+Y*Y);g=X*q.x+Y*q.y-uPhase[${g}];c=A*cos(g);r+=vec3(dot(A,sin(g)),dot(c,X),dot(c,Y));`)}
  return tops(r);
}`

const amp = new Float32Array(N), goal = new Float32Array(N), phase = new Float32Array(N), S = { crest: 0, sea: [0, 0, 1, 1], angle: null, speed: 0, level: 1, turn: false }
export const waveHeight = (x, z) => { const d = U.uDir.value, a = x * d.x + z * d.y, b = d.x * z - d.y * x; let h = 0; for (let i = 0; i < N; i++) h += amp[i] * sin(W[i].x * a + W[i].y * b - phase[i]); return h + S.crest * h * h }

/* What does a wind of "kmh" from the compass direction "from" do to the water in front of the eye? The open water lies in front, mostly to the
   south-west; behind the eye is the shore. So a wind across the pond makes the highest waves, and a wind from the land only small ones near the eye.
   Height after the usual formula for a short open distance (JONSWAP), with two thirds of the wind, because trees stand around the pond. */
export const taste = { high: 1, pace: PACE, ripples: .6, gusts: .2 } // height: 1 is the calculated one; pace: 1 is real time; ripples: their part of it; gusts: their part of the wind speed
export function sea(kmh, from) {
  const c = cos((from - 228) * D), open = .25 + .75 * ss(c, -.40, .85), u = kmh / 3.6, high = min(.095, .0068 * u * open * ss(u, .4, 3.6)) * taste.high, long = .40 + 17 * high, kp = 2 * PI / long, v = .68 * u * (.45 + .55 * open)
  let sum = 0; const e = W.map(w => { const q = (kp / w.k) ** 2, x = q * exp(-1.25 * q) * min(1, (w.k / kp) ** -.6); sum += x; return x }), s = high / 4 * sqrt(2 / max(sum, 1e-6)), slow = 1 - ss(high, .010, .035)
  let slope = 0; const a = W.map((w, i) => { const x = s * sqrt(e[i]) + .0045 * slow * ss(w.k, 2.6, 4.5) * ss(w.k, 22, 7) / w.k; slope += (x * w.k) ** 2 / 2; return x }) // even without wind the water is never quite still
  return { a, high, slope: sqrt(slope), crest: kp * ss(high, .012, .05) * .8, rip: .19 * ss(v, .9, 5.5), bare: .66 - .50 * ss(v, .8, 4.2), lee: .30 + .70 * ss(c, -.40, .60), gust: u * taste.gusts }
}

/* One step of time. After a new weather report, the waves grow or fade within some seconds, and they turn slowly into the new direction.
   When the wind comes from quite another side, the old waves fade first, and then new ones grow. The result says how much of the waves is there, from 0 to 1. */
export function blow(dt, kmh, from, now = false) {
  const g = sea(kmh, from), aim = (from - 58) * D, k = (now ||= S.angle === null) ? 1 : 1 - exp(-dt / 3.5); let d = now ? 0 : ((aim - S.angle) % (2 * PI) + 3 * PI) % (2 * PI) - PI
  if (Math.abs(d) > 1) S.turn = true; if (now || S.turn && S.level < .06) { S.angle = aim; S.turn = false; d = 0 }
  S.angle += max(-dt * .03, min(dt * .03, d)); U.uDir.value.set(sin(S.angle), -cos(S.angle)); S.level = now ? 1 : S.level + ((S.turn ? 0 : 1) - S.level) * (1 - exp(-dt / (S.turn ? 1.2 : 2.5)))
  for (let i = 0; i < N; i++) at(D16, i, amp[i] = S.level * (goal[i] += (g.a[i] - goal[i]) * k))
  U.uCrest.value = S.crest += (g.crest - S.crest) * k;[g.slope, g.rip, g.bare, g.lee].forEach((v, i) => { S.sea[i] += (v - S.sea[i]) * k; U.uSea.value.setComponent(i, S.sea[i] * (i < 2 ? S.level : 1)) })
  S.speed += (g.gust - S.speed) * k; U.uBlow.value = (U.uBlow.value + S.speed * dt) % 80; return S.level
}
// The place of every crest. Calculated here, because the numbers would be too large for the graphics chip. The water has its own clocks, one for the waves and one for the ripples.
let tw = 40, tr = 40
export function flow(dt) { tw += dt * taste.pace; tr += dt * taste.pace * taste.ripples; for (let i = 0; i < N; i++) at(P16, i, phase[i] = (W[i].w * tw - W[i].p) % (2 * PI)) }

/* Ripples of 2 to 16 cm, as a small picture that repeats: the slope along the wind and across it. */
const TILE = .56
export class Ripples {
  constructor(size = 256) {
    this.rt = new T.WebGLRenderTarget(size, size, { type: T.HalfFloatType, format: T.RGBAFormat, depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: 8 }); U.tRip.value = this.rt.texture
    const r = rng(77), list = []; while (list.length < 24) { const m = 3.6 * 7.2 ** r(), a = (r() + r() + r() - 1.5) * 1.5, x = Math.round(m * cos(a)), y = Math.round(m * sin(a)); if (x > 0 && !list.some(l => l.x === x && l.y === y)) { const k = 2 * PI * Math.hypot(x, y) / TILE; list.push({ x, y, k, w: sqrt(9.81 * k + 7.3e-5 * k ** 3), p: 2 * PI * r() }) } }
    this.list = list; this.ph = Array.from({ length: 6 }, () => new T.Vector4()); let s = 0; for (const l of list) s += (l.a = (l.k * TILE) ** -.4) ** 2; s = sqrt(2 / s) // together: a slope of 1. The finest ripples are the flattest
    this.scene = new T.Scene(); this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { uP: { value: this.ph } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=(position.xy*.5+.5)*6.2831853;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 u;uniform vec4 uP[6];void main(){vec2 s=vec2(0.);${list.map((l, i) => { const q = Math.hypot(l.x, l.y); return `s+=vec2(${(l.x / q * l.a * s).toFixed(5)},${(l.y / q * l.a * s).toFixed(5)})*cos(dot(u,vec2(${l.x}.,${l.y}.))-uP[${i >> 2}].${'xyzw'[i & 3]});` }).join('')}gl_FragColor=vec4(s,dot(s,s),1.);}` }))
    m.frustumCulled = false; this.scene.add(m)
  }
  render(gl) { if (U.uIce.value > .5 || U.uSea.value.y < .002) return; this.list.forEach((l, i) => this.ph[i >> 2].setComponent(i & 3, (l.w * tr - l.p) % (2 * PI))); gl.setRenderTarget(this.rt); gl.render(this.scene, this.cam); gl.setRenderTarget(null) }
}
export const ripGLSL = /* glsl */`
uniform sampler2D tRip;uniform vec4 uSea;uniform float uBlow;
// Gusts: patches of ripples that run over the water with the wind.
float gust(vec2 b){vec2 g=vec2(b.x-uBlow,b.y*1.6);float n=.68*texture2D(tNoise,g*.0125).r+.32*texture2D(tNoise,g*.05+.37).g;return smoothstep(uSea.z-.12,uSea.z+.12,n);}
vec2 ripple(vec2 b){return .78*texture2D(tRip,b/${TILE.toFixed(1)}).xy+.62*(texture2D(tRip,mat2(.921,.389,-.389,.921)*b/${(TILE * 2.27).toFixed(3)}).xy*mat2(.921,.389,-.389,.921));}`
