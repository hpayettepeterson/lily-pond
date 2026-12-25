import * as T from 'three'
import { mat, bumpGLSL, instanced, attr, onLayers, join } from './mat.js'
import { floorY, n2, LOG, ROCKS } from './ground.js'
const { sin, cos, PI, hypot, max, min, exp, sqrt, abs } = Math
const mix = (a, b, t) => a + (b - a) * t, ss = T.MathUtils.smoothstep, V = (...a) => new T.Vector3(...a), UP = V(0, 1, 0)

// A round body along a line. shape(t, a) gives the radius in metres; the ends are closed, a broken end is ragged.
function limb(pts, shape, seg, ring, { stiff = .5, torn = 0, ph = 0 } = {}) {
  const c = new T.CatmullRomCurve3(pts, false, 'catmullrom', stiff), f = c.computeFrenetFrames(seg), pos = [], uv = [], ext = [], idx = [], L = c.getLength()
  // The frames of the curve turn along with it. Take one that keeps "up" up, so that the upper side stays the upper side.
  const P = V(), n = V(), u = V(), s = V(), row = []
  for (let i = -2; i <= seg + 2; i++) {
    const k = min(seg, max(0, i)), t = k / seg, tan = f.tangents[k]; c.getPointAt(t, P); s.crossVectors(tan, abs(tan.y) > .95 ? V(1, 0, 0) : UP).normalize(); u.crossVectors(s, tan).normalize(); row.push(pos.length / 3)
    for (let j = 0; j <= ring; j++) {
      const a = j / ring * 2 * PI, [R, dent] = shape(t, a), cap = i < 0 ? (i === -2 ? .02 : .72) : i > seg ? (i === seg + 2 ? .02 : .72) : 1
      n.copy(u).multiplyScalar(cos(a)).addScaledVector(s, sin(a)); const end = i < 1 ? -1 : i > seg - 1 ? 1 : 0, tear = end > 0 ? torn * R * (2.6 * n2(a * 2.3 + ph, 3.1 + cap * 2) + (cap < 1 ? -1.1 : 0)) : 0
      pos.push(P.x + n.x * R * cap + tan.x * tear, P.y + n.y * R * cap + tan.y * tear, P.z + n.z * R * cap + tan.z * tear); uv.push(j / ring, t * L); ext.push(dent, R)
    }
    if (row.length > 1) for (let j = 0; j < ring; j++) { const a = row.at(-2) + j, b = row.at(-1) + j; idx.push(a, a + 1, b, a + 1, b + 1, b) }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('ext', new T.Float32BufferAttribute(ext, 2)); g.setIndex(idx); g.computeVertexNormals()
  const N = g.attributes.normal // close the seam
  for (const r of row) { const a = V().fromBufferAttribute(N, r).add(V().fromBufferAttribute(N, r + ring)).normalize(); N.setXYZ(r, a.x, a.y, a.z); N.setXYZ(r + ring, a.x, a.y, a.z) }
  return g
}

export function makeWood(r) {
  const g = new T.Group(), { a, b } = LOG, axis = b.clone().sub(a).normalize(), side = axis.clone().cross(UP).normalize(), top = side.clone().cross(axis).normalize(), R1 = (p = 1) => (r() - .5) * 2 * p
  const line = t => { const p = a.clone().lerp(b, t); p.y += .10 * sin(t * PI) - .02 + .018 * sin(t * 11); p.z += .06 * sin(t * 5) + .015 * sin(t * 13 + 1); return p }
  // A white pine carries its branches in rings, one ring for each year. Most of them broke off long ago.
  const rings = [.16, .33, .485, .625, .755, .875], knots = [], dead = []
  rings.forEach((t0, k) => { const n = 4 + (k % 2), off = r() * 6.28; for (let i = 0; i < n; i++) {
    const t = t0 + R1(.012), an = off + i / n * 2 * PI + R1(.3), out = top.clone().multiplyScalar(cos(an)).addScaledVector(side, sin(an)), d = out.clone().addScaledVector(axis, .28 + R1(.12)).normalize(), p = line(t)
    const under = out.y < -.25, near = p.z + d.z > -2.0; let l = r() < .42 && !under ? mix(.42, .95, r()) * mix(1.1, .75, t) : mix(.05, .24, r() ** 1.6); if (near) l = min(l, max(.08, (-2.05 - p.z) / max(.05, d.z)))
    const R = mix(.013, .027, r()) * mix(1.15, .8, t) * (l > .4 ? 1.1 : 1); knots.push([t, an, R]); dead.push([p.addScaledVector(out, LOG.r * mix(1, .6, t) * .55), d, l, R]) } })
  const trunk = (t, an) => { // cracks along the grain, worn waves, collars where branches grew, plates of bark that are left
    const c = cos(an), s = sin(an), big = n2(c * 1.6 + 5, s * 1.6 + t * 5) - .5, crack = abs(n2(c * 4.2 + s * 3.1 + 9, t * 3.2 + s * 2.3) - .5) * 2, plate = ss(n2(c * 1.5 + 21, s * 1.5 + t * 9) + .12 * (n2(c * 5, s * 5 + t * 24) - .5), .54, .70)
    let R = LOG.r * mix(1.12, .70, min(1, t)) * (1 + .5 * exp(-t * 24) + .15 * big - .075 * exp(-((crack / .30) ** 2)) + .055 * plate), k = 0
    for (const [kt, ka, kr] of knots) { let da = abs(an - ka) % (2 * PI); da = min(da, 2 * PI - da); const q = hypot((t - kt) * 4.3, da * LOG.r) / (kr * 1.9); if (q < 2.4) { R += kr * .55 * exp(-q * q); k = max(k, exp(-q * q)) } }
    return [R, plate - .55 * exp(-((crack / .22) ** 2)) + (k > .4 ? .0 : 0)]
  }
  const body = limb(Array.from({ length: 15 }, (_, i) => line(i / 14 * 1.12)), (t, an) => trunk(t * 1.12, an), 300, 88, { stiff: .5 })
  const parts = []
  const grow = (p, d, l, R, level) => {
    const n = level ? 4 : 6, pts = [p.clone()], dirs = [], v = d.clone(), ph = r() * 40, broken = l < .3 || r() < (level ? .3 : .55), tip = l < .3 ? .72 : broken ? .42 : .12; let q = p.clone()
    for (let i = 0; i < n; i++) { v.add(V(R1(), R1() + .10, R1()).multiplyScalar(l < .3 ? .10 : .24 + .10 * level)).normalize(); q = q.clone().addScaledVector(v, l / n * (.75 + .5 * r())); pts.push(q); dirs.push(v.clone()) }
    const rad = k => R * mix(1, tip, k ** .85) * (1 + (level ? .25 : .7) * exp(-k * l * 34)) * (1 + .10 * sin(k * l * 60 + ph))
    parts.push(limb(pts, (k, an) => { const w = n2(cos(an) * 1.7 + ph, sin(an) * 1.7 + k * l * 14) - .5; return [rad(k) * (1 + .30 * w), w > .16 ? .5 : -.2 * (w < -.2)] }, [30, 14, 8][level], [14, 8, 6][level], { stiff: .22, torn: broken ? 1.3 : 0, ph }))
    if (level < 2 && l > .3) for (let i = 1; i < n; i++) if (r() < (level ? .5 : .8)) { const x = V(R1(), R1(), R1()).cross(dirs[i]).normalize(), w = mix(.6, 1.05, r()); grow(pts[i], dirs[i].clone().multiplyScalar(cos(w)).addScaledVector(x, sin(w)).normalize(), l * mix(.22, .52, r()) * (1.1 - i / (n + 2)), rad(i / n) * mix(.40, .62, r()), level + 1) }
  }
  for (const [p, d, l, R] of dead) grow(p, d, l, R, 0)
  for (let i = 0; i < 34; i++) { // sticks and twigs on the mud
    const z = -1.15 - 3.6 * r(), x = R1(.5) * (2.6 - z), an = r() * 6.28, l = mix(.07, .34, r() ** 2), n = 5, R = mix(.0018, .0052, r()) * (l > .2 ? 1.25 : 1), ph = r() * 30, q = []
    for (let k = 0; k <= n; k++) { const X = x + cos(an) * l * k / n + R1(.008), Z = z + sin(an) * l * k / n + R1(.008); q.push(V(X, floorY(X, Z) + R * .7 + .010 * r(), Z)) }
    parts.push(limb(q, k => [R * mix(1.15, .5, k), 0], 12, 6, { stiff: .3, ph })); if (l > .16) { const s = q[2], X = s.x + cos(an + .7) * l * .4, Z = s.z + sin(an + .7) * l * .4; parts.push(limb([s, V((s.x + X) / 2, floorY(X, Z) + .012, (s.z + Z) / 2 + .006), V(X, floorY(X, Z) + .006, Z)], k => [R * mix(.6, .22, k), 0], 8, 5, { ph })) }
  }
  // Wood without bark: grey, with long fine cracks. Bark: dark plates. Silt and algae settle on every upper side.
  const wood = (thin) => mat({ bulk: true, vd: 'attribute vec2 ext;', v: 'vX=vec4(ext,0.,0.);', fd: bumpGLSL, f: `
    float R=vX.y,ar=vUv.x*6.2832*R,al=vUv.y,bark=smoothstep(.25,.75,vX.x),hole=smoothstep(-.15,-.85,vX.x);
    vec2 g=vec2(cos(vUv.x*6.2832),sin(vUv.x*6.2832))*R;
    float fw=max(length(fwidth(g)),1e-5),k1=1.-smoothstep(.15,.5,fw*${thin ? '420.' : '190.'}),k2=1.-smoothstep(.15,.5,fw*${thin ? '900.' : '520.'}),k3=1.-smoothstep(.10,.38,fw*${thin ? '160.' : '62.'}),k4=1.-smoothstep(.3,.8,length(fwidth(vW))*150.);
    float grain=mix(.5,vn(vec3(g*${thin ? '420.' : '190.'},al*7.)),k1),fine=mix(.5,vn(vec3(g*${thin ? '900.' : '520.'},al*21.)),k2),sw=max(.16,fw*${thin ? '160.' : '62.'}*1.9),split=k3*min(1.,.20/sw)*smoothstep(sw,.0,abs(vn(vec3(g*${thin ? '160.' : '62.'},al*3.1+7.))-.5)),big=fbm(vW*3.1),spot=fbm(vW*17.);
    vec3 wd=mix(vec3(.082,.062,.043),vec3(.165,.134,.098),grain*.6+fine*.4);wd=mix(wd,vec3(.074,.050,.031),smoothstep(.45,.7,big)*.6);wd*=1.-.72*split;
    float pl=fbm(vec3(g*70.,al*13.)),fv=max(.11,fw*48.*1.9),fis=min(1.,.14/fv)*smoothstep(fv,.0,abs(vn(vec3(g*48.,al*11.))-.5));vec3 bk=mix(vec3(.050,.034,.023),vec3(.115,.076,.050),pl)*(1.-.75*fis);
    alb=mix(wd,bk,bark*${thin ? '.55' : '1.'})*(1.-.7*hole);
    float up=smoothstep(-.25,.85,N.y+.35*(spot-.5)),fuzz=mix(.5,vn(vW*150.)*.6+vn(vW*330.)*.4,k4),film=up*smoothstep(.30,.58,big*.45+spot*.55+.10);
    alb=mix(alb,mix(vec3(.044,.039,.020),vec3(.110,.092,.050),fuzz)*mix(.8,1.15,spot),film*.88);
    float hh=mix(.0022*grain+.0010*fine-.0050*split,.0060*pl-.0085*fis,bark)*${thin ? '.35' : '1.'}+.0030*fuzz*film*k4;
    N=bump(N,vW,hh,1.);gl=.10*(1.-film);ao=mix(.42,1.,smoothstep(-.9,.35,N.y))*(1.-.55*hole)*mix(.6,1.,under(vW));` })
  g.add(new T.Mesh(body, wood(false)), new T.Mesh(join(parts), wood(true)))

  // Soft algae: thin layers over the upper side of the trunk, each with fewer threads than the one below.
  const LAY = 10, ring = 30, seg = 190, pos = [], nor = [], uv = [], idx = [], P = V(), Q = V()
  for (let i = 0; i <= seg; i++) for (let j = 0; j <= ring; j++) {
    const t = i / seg * .985 + .004, an = (j / ring - .5) * 3.5, e = .004, at = (tt, aa) => { const p = line(tt), tan = line(tt + .002).sub(line(tt - .002)).normalize(), s = V().crossVectors(tan, UP).normalize(), u = V().crossVectors(s, tan), R = trunk(tt, (aa + 2 * PI) % (2 * PI))[0]; return p.addScaledVector(u, cos(aa) * R).addScaledVector(s, sin(aa) * R) }
    const p = at(t, an), n = V().crossVectors(P.copy(at(t, an + .05)).sub(p), Q.copy(at(t + e, an)).sub(p)).normalize(); pos.push(...p); nor.push(...n); uv.push(an * LOG.r, t * 4.2)
    if (i < seg && j < ring) { const k = i * (ring + 1) + j, m = k + ring + 1; idx.push(k, k + 1, m, k + 1, m + 1, m) }
  }
  const sh = new T.BufferGeometry(); sh.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); sh.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); sh.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); sh.setIndex(idx)
  attr(sh, 'sh', 1, Array.from({ length: LAY }, (_, i) => (i + 1) / LAY))
  g.add(instanced(sh, mat({ a2c: true, vd: 'attribute float sh;', v: `
      float m=smoothstep(.40,.66,fbm(P*3.1)*.45+fbm(P*17.)*.55+.06),ln=mix(.004,.026,m*m)*smoothstep(-.35,.45,N.y);
      vec3 wv=vec3(sin(uTime*.7+P.x*5.+P.z*3.),0.,cos(uTime*.55+P.x*4.));P+=N*ln*sh+(wv*.35+vec3(0.,-.25,0.))*ln*sh*sh;vX=vec4(sh,m,ln,0.);`,
    f: `float s=vX.x,fw=length(fwidth(vUv))*1.;
      float a1=vn(vec3(vUv*210.,1.)),a2=vn(vec3(vUv*520.,4.)),far1=smoothstep(.002,.006,fw),d=mix(a1*.55+a2*.45,.5+.22*(vn(vec3(vUv*90.,2.))-.5),far1);
      float dens=mix(.20,.92,s)-.26*vX.y+.10;alpha=smoothstep(dens-.10,dens+.10,d)*smoothstep(.02,.35,vX.y)*mix(1.,.5,far1*s);if(alpha<.04)discard;
      alb=mix(vec3(.030,.027,.014),mix(vec3(.082,.075,.030),vec3(.118,.092,.050),fbm(vW*9.)),s)*mix(.75,1.2,d);tr=alb*.5;gl=0.;N=normalize(mix(N,vec3(0.,1.,0.),.35));ao=mix(.45,1.,s)*under(vW);` }), Array.from({ length: LAY }, () => ({ p: [0, 0, 0] }))))

  // The same threads on the rocks
  const blade = new T.PlaneGeometry(1, 1, 1, 3); blade.translate(0, .5, 0)
  const list = [], X = []
  for (const [x, z, R] of ROCKS) for (let i = 0; i < 620 * R / .4; i++) {
    const an = r() * 6.28, q = sqrt(r()) * .84, h = sqrt(max(0, 1 - q * q))
    list.push({ p: [x + cos(an) * q * R, floorY(x, z) - .06 * R + h * R * .74, z + sin(an) * q * R], r: [R1(.8), r() * 6.28, R1(.8)], s: [.0022, .008 + .022 * r() ** 2, 1] }); X.push(r(), r())
  }
  attr(blade, 'sd', 2, X)
  g.add(instanced(blade, mat({
    vd: 'attribute vec2 sd;', v: `float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);`,
    f: `alb=mix(vec3(.036,.033,.015),vec3(.090,.076,.036),vX.x)*mix(.5,1.1,vX.z);tr=alb*.6;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));` }), list))
  return onLayers(g, 0, 1)
}
