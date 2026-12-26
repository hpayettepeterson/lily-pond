import * as T from 'three'
import { U, glsl, FLOOR, rippleAt, Paint } from './water.js'
import { floorY, LOG, ROCKS } from './ground.js'
const { sin, cos, PI, hypot, max, min, exp, abs, sqrt, atan2, asin } = Math
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
export const clamp = (x, a, b) => max(a, min(b, x)), mix = (a, b, t) => a + (b - a) * t, ss = T.MathUtils.smoothstep
export const wrap = a => a - 2 * PI * Math.round(a / (2 * PI)), ease = (dt, tau) => 1 - exp(-dt / tau)
let seed = 11; export const R = (a = 1, b) => { seed = seed * 16807 % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + (b - a) * r }
export const pick = a => a[Math.floor(R() * a.length)]

// Solid things push animals away. Returns the push at p for a body of radius r.
const ab = LOG.b.clone().sub(LOG.a), l2 = ab.lengthSq(), q = V(), c = V()
export function solid(p, r, out, top = .05) {
  out.set(0, 0, 0)
  const f = floorY(p.x, p.z) + r - p.y; if (f > 0) out.y += f
  const s = p.y + top + r * .5; if (s > 0) out.y -= s
  const t = clamp(q.copy(p).sub(LOG.a).dot(ab) / l2, 0, 1); c.copy(LOG.a).addScaledVector(ab, t); c.y += .10 * sin(t * PI)
  q.copy(p).sub(c); let d = q.length(), k = LOG.r + r - d; if (k > 0) out.addScaledVector(q, k / max(d, .01))
  for (const [x, z, R0, sq] of ROCKS) { q.set(p.x - x, (p.y - floorY(x, z)) / sq, p.z - z); d = q.length(); k = R0 + r - d; if (k > 0) out.addScaledVector(q, k / max(d, .01)) }
  q.set(p.x, p.y + 1.12, p.z); d = q.length(); k = .42 + r - d; if (k > 0) out.addScaledVector(q, k / max(d, .01)) // the glass
  return out
}

// The same for a long body: head and tail stay out of solid things too. "back" and "front" are measured along the heading h.
const e1 = V(), e2 = V()
export function solidBody(p, h, back, front, r, out, top) {
  solid(p, r, out, top); for (const k of [front, back]) if (solid(e1.copy(p).addScaledVector(h, k), r * .7, e2, -9).lengthSq() > out.lengthSq()) out.copy(e2); return out
}

// A soft tube along moving points: necks, legs, eels.
export class Tube extends T.Mesh {
  constructor(n, seg, ring, rad, material, flat = 1) {
    const g = new T.BufferGeometry(), N = (seg + 1) * (ring + 1), idx = [], uv = new Float32Array(N * 2)
    for (const k of ['position', 'normal']) g.setAttribute(k, new T.BufferAttribute(new Float32Array(N * 3), 3).setUsage(T.DynamicDrawUsage))
    for (let i = 0; i <= seg; i++) for (let j = 0; j <= ring; j++) { uv.set([j / ring, i / seg], (i * (ring + 1) + j) * 2); if (i < seg && j < ring) { const a = i * (ring + 1) + j, b = a + ring + 1; idx.push(a, a + 1, b, b, a + 1, b + 1) } }
    g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(idx)
    super(g, material); Object.assign(this, { pts: Array.from({ length: n }, () => V()), seg, ring, rad, flat, up: V(0, 1, 0), frustumCulled: false }); this.curve = new T.CatmullRomCurve3(this.pts, false, 'centripetal')
  }
  update() {
    const P = this.geometry.attributes.position, N = this.geometry.attributes.normal, { seg, ring, rad, flat } = this
    for (let i = 0; i <= seg; i++) {
      const t = i / seg; this.curve.getPoint(t, q); const tan = this.curve.getTangent(t, c), S = this.side, on = S ? S.dot(tan) : 0, sx = S ? S.x - tan.x * on : tan.y * this.up.z - tan.z * this.up.y, sy = S ? S.y - tan.y * on : tan.z * this.up.x - tan.x * this.up.z, sz = S ? S.z - tan.z * on : tan.x * this.up.y - tan.y * this.up.x, l = hypot(sx, sy, sz) || 1
      const s = [sx / l, sy / l, sz / l], u = [s[1] * tan.z - s[2] * tan.y, s[2] * tan.x - s[0] * tan.z, s[0] * tan.y - s[1] * tan.x], r = rad(t), k = i * (ring + 1), F = typeof flat === 'function' ? flat(t) : flat
      for (let j = 0; j <= ring; j++) { const a = j / ring * 2 * PI, y = cos(a), x = sin(a); P.setXYZ(k + j, q.x + r * (s[0] * x * F + u[0] * y), q.y + r * (s[1] * x * F + u[1] * y), q.z + r * (s[2] * x * F + u[2] * y)); N.setXYZ(k + j, s[0] * x / F + u[0] * y, s[1] * x / F + u[1] * y, s[2] * x / F + u[2] * y) }
    }
    P.needsUpdate = N.needsUpdate = true
  }
}

// Bubbles and clouds of silt.
export class Puffs extends T.Mesh {
  constructor(n = 260) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n
    const a = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(T.DynamicDrawUsage), b = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2).setUsage(T.DynamicDrawUsage)
    g.setAttribute('pa', a); g.setAttribute('pb', b)
    super(g, new Paint({ top: 12,
      uniforms: U, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: glsl + `attribute vec4 pa;attribute vec2 pb;varying vec2 q;varying vec3 vW;varying vec2 k;void main(){q=position.xy;k=pb;vW=pa.xyz;gl_Position=projectionMatrix*(viewMatrix*vec4(pa.xyz,1.)+vec4(position.xy*pa.w*vec2(1.,pb.x<.5?.84:1.),0.,0.));}`,
      fragmentShader: glsl + `varying vec2 q;varying vec3 vW;varying vec2 k;void main(){
        float r=length(q);if(r>1.||k.y<=0.)discard;vec3 V=normalize(cameraPosition-vW);
        if(k.x<.5){ // bubble: a bright rim that mirrors the light from above
          vec3 N=normalize(vec3(q,sqrt(1.-r*r)));vec3 w=(vec4(N,0.)*viewMatrix).xyz;
          vec3 c=around(vW,reflect(-V,w));float f=.10+.9*pow(r,3.5);c=c*f*2.2+sunAt(vW)*pow(max(dot(w,uSun),0.),40.)*1.6;
          float a=(.12+.62*pow(r,4.))*k.y*smoothstep(1.,.93,r);gl_FragColor=vec4(fog(c,vW)*a,a);
        }else{ float n=fbm(vec3(q*2.+k.x*7.,k.x*3.));float a=smoothstep(1.,.1,r+.7*(n-.5))*k.y*.5;
          vec3 c=vec3(.21,.155,.085)*(sunAt(vW)*.45+uSkyCol*down(vW.y)*.9);gl_FragColor=vec4(fog(c,vW)*a,a);}
      }` }))
    Object.assign(this, { a, b, n, k: 0, frustumCulled: false, renderOrder: 12, P: Array.from({ length: n }, () => ({ life: 0 })) })
  }
  add(p, v, size, life, kind) { const o = this.P[this.k++ % this.n]; Object.assign(o, { x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, size, life, age: 0, kind, s: R() }) }
  bubbles(p, n, spread = .03, size = .004) { for (let i = 0; i < n; i++) this.add(V(p.x + R(-1, 1) * spread, p.y + R(-1, 1) * spread, p.z + R(-1, 1) * spread), V(R(-.04, .04), .1, R(-.04, .04)), size * R(.4, 1.5), 12, 0) }
  silt(p, n, size = .05) { for (let i = 0; i < n; i++) this.add(V(p.x + R(-1, 1) * size * .6, p.y + R(0, .5) * size, p.z + R(-1, 1) * size * .6), V(R(-.03, .03), R(.005, .03), R(-.03, .03)), size * R(.6, 1.2), R(3, 6), 1 + R()) }
  step(dt) {
    this.P.forEach((o, i) => {
      if (o.life > 0) {
        o.age += dt; o.life -= dt
        if (o.kind < 1) { const vt = min(.34, .12 + o.size * 26); o.vy += (vt - o.vy) * ease(dt, .12); o.x += (o.vx + .03 * sin(o.age * 15 + o.s * 9)) * dt; o.z += (o.vz + .03 * cos(o.age * 13 + o.s * 7)) * dt; o.y += o.vy * dt; if (o.y > -.004) o.life = 0; this.a.setXYZW(i, o.x, o.y, o.z, o.size); this.b.setXY(i, 0, 1) }
        else { const d = exp(-dt * 1.3); o.vx *= d; o.vy *= d; o.vz *= d; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; this.a.setXYZW(i, o.x, o.y, o.z, o.size * (1 + o.age * .5)); this.b.setXY(i, o.kind, min(1, o.age * 5) * min(1, o.life / 2) / (1 + o.age * .45)) }
      }
      if (o.life <= 0) this.b.setXY(i, 0, 0)
    })
    this.a.needsUpdate = this.b.needsUpdate = true
  }
}
export { rippleAt, floorY, LOG, ROCKS, FLOOR }
