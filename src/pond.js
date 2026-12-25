import * as T from 'three'
import { FLOOR, MASK, rng, waveGLSL } from './water.js'
import { mat, bumpGLSL, instanced, attr, onLayers, join } from './mat.js'
const { sin, cos, PI, hypot, max, min, exp, atan2, sqrt, abs, floor } = Math
const mix = (a, b, t) => a + (b - a) * t, ss = T.MathUtils.smoothstep

const r0 = rng(99), grid = Float32Array.from({ length: 4096 }, () => r0())
const n2 = (x, y) => { const i = floor(x), j = floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const q = (a, b) => grid[((b & 63) << 6) + (a & 63)]; return mix(mix(q(i, j), q(i + 1, j), u), mix(q(i, j + 1), q(i + 1, j + 1), u), v) }
export const floorY = (x, z) => {
  const out = ss(-z, 2, 9)
  let y = FLOOR - .95 * out + .16 * ss(-x, 1.2, 4) + .10 * ss(x, 2.2, 5)
  y += .20 * (n2(x * .55 + 9, z * .55) - .5) + .085 * (n2(x * 1.9, z * 1.9 + 5) - .5) + .02 * (n2(x * 7, z * 7) - .5)
  return y
}

// The fallen trunk: from the mud on the left up to the surface on the right.
export const LOG = { a: new T.Vector3(.05, -2.02, -3.55), b: new T.Vector3(3.35, .12, -2.15), r: .125 }
export const ROCKS = [[-2.15, -3.55, .52, .8], [-1.42, -3.95, .30, .7], [1.05, -1.92, .15, .62], [-.62, -4.9, .36, .6]]

function makeFloor() {
  const g = new T.PlaneGeometry(20, 15, 260, 220); g.rotateX(-PI / 2); g.translate(0, 0, -5.4)
  const p = g.attributes.position, ao = new Float32Array(p.count), v = new T.Vector3(), ab = LOG.b.clone().sub(LOG.a), l2 = ab.lengthSq()
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = floorY(x, z); p.setY(i, y)
    v.set(x, y, z).sub(LOG.a); const t = T.MathUtils.clamp(v.dot(ab) / l2, 0, 1), d = v.addScaledVector(ab, -t).length()
    let o = 1 - .72 * exp(-(((d - .06) / .19) ** 2))
    for (const [a, b, r] of ROCKS) o *= 1 - .7 * exp(-((max(0, hypot(x - a, z - b) - r * .82) / (.3 * r)) ** 2))
    ao[i] = o
  }
  g.setAttribute('ao', new T.BufferAttribute(ao, 1)); g.computeVertexNormals()
  const m = new T.Mesh(g, mat({
    vd: 'attribute float ao;', v: 'vX.x=ao;', fd: bumpGLSL, f: `
      vec2 q=vW.xz;float dist=length(cameraPosition-vW);
      float big=texture2D(tNoise,q*.21).r,mid=texture2D(tNoise,q*.83).g,small=texture2D(tNoise,q*3.1).b,fine=texture2D(tNoise,q*9.7).a;
      float fluff=fbm(vec3(q*14.,1.));
      float crumbs=0.,speck=0.;if(uMir<.5&&dist<3.6){crumbs=smoothstep(.60,.72,fbm(vec3(q*46.,4.)));speck=smoothstep(.79,.83,fbm(vec3(q*70.,9.)));}
      vec3 mud=mix(vec3(.070,.047,.024),vec3(.165,.115,.058),smoothstep(.34,.7,mid*.6+big*.4));
      mud=mix(mud,vec3(.215,.165,.09),smoothstep(.48,.75,fluff)*.55);
      float alga=smoothstep(.52,.68,big*.55+small*.45);
      mud=mix(mud,vec3(.085,.098,.030),alga*.6);
      mud=mix(mud,vec3(.035,.022,.012),crumbs*.7);
      mud=mix(mud,vec3(.36,.29,.17),speck*.6);
      float hh=.045*fluff+.02*small+.012*crumbs+.02*fine;
      if(uNest.z>.01){vec2 o=q-uNest.xy;float rr=length(o)+.035*(mid-.5)+.02*(small-.5),in1=smoothstep(.31,.24,rr)*uNest.z,rim=smoothstep(.06,.0,abs(rr-.33))*uNest.z;
        float peb=texture2D(tNoise,q*7.3).r,gr=fbm(vec3(q*58.,3.));vec3 sand=mix(vec3(.105,.082,.050),vec3(.215,.175,.112),smoothstep(.35,.65,peb*.5+gr*.5));sand=mix(sand,vec3(.055,.043,.028),smoothstep(.56,.68,gr)*.75);
        vec2 eg=q*230.+vec2(hash(floor(q*230.)),hash(floor(q*230.)+5.))*.0;float egg=smoothstep(.36,.20,length(fract(eg)-.5))*step(hash(floor(eg)+2.),.62*smoothstep(.17,.04,rr));sand=mix(sand,vec3(.36,.28,.12),egg*.7);
        mud=mix(mud,sand,in1);mud*=1.-.25*rim;hh=mix(hh,.018*gr+.02*peb,in1);fluff=mix(fluff,.6,in1);}
      N=bump(N,vW,hh,.55*exp(-dist*.22));
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.55,1.05,smoothstep(.25,.65,fluff));` }))
  return onLayers(m, 0, 1)
}

// Leaves that sank last autumn: oak, maple and birch.
function leafGeo(kind) {
  const s = new T.Shape(), pts = []
  if (kind === 0) for (let i = 0; i <= 28; i++) { const t = i / 28, w = (.17 + .10 * sin(t * PI * 9 + 1)) * sin(PI * t ** .8) + .008; pts.push([w, t - .5]) }
  else if (kind === 2) for (let i = 0; i <= 20; i++) { const t = i / 20, w = .30 * sin(PI * t ** .62) * (1 - .25 * t) + .012 * (i % 2); pts.push([w, t * .9 - .45]) }
  if (kind === 1) {
    const tips = [[0, .55], [.10, .25], [.18, .28], [.17, .17], [.50, .28], [.38, .10], [.42, .02], [.22, -.06], [.36, -.24], [.12, -.22], [.02, -.26]]
    tips.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.lineTo(.012, -.5);[...tips].reverse().forEach(([x, y]) => s.lineTo(-x, y))
  } else { s.moveTo(pts[0][0], pts[0][1]); pts.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(.008, .64);[...pts].reverse().forEach(([x, y]) => s.lineTo(-x, y)) }
  const g = new T.ShapeGeometry(s); g.rotateX(-PI / 2)
  const src = g.toNonIndexed(), out = [], a = src.attributes.position.array
  // One subdivision so that the blade can curl.
  for (let i = 0; i < a.length; i += 9) {
    const P = [0, 3, 6].map(k => [a[i + k], 0, a[i + k + 2]]), M = [0, 1, 2].map(k => P[k].map((v, j) => (v + P[(k + 1) % 3][j]) / 2))
    for (const t of [[P[0], M[0], M[2]], [M[0], P[1], M[1]], [M[2], M[1], P[2]], [M[0], M[1], M[2]]]) t.forEach(q => out.push(...q))
  }
  for (let i = 0; i < out.length; i += 3) out[i + 1] = .5 * out[i] ** 2 + .22 * out[i + 2] ** 2 + .03 * sin(out[i + 2] * 14 + kind)
  const h = new T.BufferGeometry(); h.setAttribute('position', new T.BufferAttribute(new Float32Array(out), 3)); h.setAttribute('uv', new T.BufferAttribute(new Float32Array(out.length / 3 * 2), 2)); h.computeVertexNormals(); return h
}
function makeLeaves(r) {
  const g = new T.Group()
  const m = mat({ fd: bumpGLSL, vd: 'attribute vec3 tint;attribute float ls;varying vec3 vT;', v: `vT=tint;if(ls>uLitter||uNest.z>.5&&distance(M[3].xz,uNest.xy)<.33)P=M[3].xyz;float fresh=smoothstep(.35,.9,uLitter)*step(.30,ls);vT=mix(vT,vT.x*mix(vec3(1.25,.50,.10),vec3(1.35,.95,.14),fract(ls*17.)),fresh*.75);`, f: `
    float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9);
    float rot=fbm(vec3(vL.xz*9.,vT.x*40.));
    alb=vT*mix(.55,1.2,rot);alb=mix(alb,vec3(.10,.075,.04),smoothstep(.45,.75,texture2D(tNoise,vW.xz*2.3).g)*.55);alb*=1.-.25*vein;
    tr=alb*.25;gl=.08;ao=under(vW)*mix(.55,1.,smoothstep(-.02,.07,vL.y));` })
  m.fragmentShader = m.fragmentShader.replace(bumpGLSL, 'varying vec3 vT;' + bumpGLSL)
  for (let k = 0; k < 3; k++) {
    const list = [], tint = [], ls = []
    for (let i = 0; i < 230; i++) {
      ls.push(i < 95 ? .0 : (i - 95) / 135 * .78 + .21)
      const z = -.9 - 5 * r() ** 1.3, x = (r() - .5) * (3 - z * 1.6), y = floorY(x, z), s = .075 + .06 * r(), e = .05
      const nx = (floorY(x + e, z) - floorY(x - e, z)) / (2 * e), nz = (floorY(x, z + e) - floorY(x, z - e)) / (2 * e)
      const yaw = r() * 6.28; list.push({ p: [x, y + .003 + .006 * r(), z], s, r: [nz * .8 * cos(yaw) + (r() - .5) * .5, yaw, (r() - .5) * .5] })
      const c = r(), d = .45 + .6 * r(); tint.push(mix(.30, .44, c) * d, mix(.165, .235, c) * d, mix(.07, .085, c) * d)
    }
    const geo = leafGeo(k); attr(geo, 'tint', 3, tint); attr(geo, 'ls', 1, ls); g.add(instanced(geo, m, list))
  }
  return g
}

function tube(pts, rad, seg = 40, ring = 10, wob = 0, r = () => .5) {
  const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), f = c.computeFrenetFrames(seg), pos = [], nor = [], uv = [], idx = [], ph = r() * 9
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, P = c.getPointAt(t), R = typeof rad === 'function' ? rad(t) : rad
    for (let j = 0; j <= ring; j++) {
      const a = j / ring * 2 * PI, n = f.normals[i].clone().multiplyScalar(cos(a)).addScaledVector(f.binormals[i], sin(a))
      const rr = R * (1 + wob * (.5 * sin(a * 3 + ph + t * 5) + .3 * sin(a * 7 + t * 3) + .8 * (n2(cos(a) * 2 + t * 5 + ph, sin(a) * 2 + 7) - .5)))
      pos.push(P.x + n.x * rr, P.y + n.y * rr, P.z + n.z * rr); nor.push(n.x, n.y, n.z); uv.push(j / ring, t)
    }
    if (i < seg) for (let j = 0; j < ring; j++) { const a = i * (ring + 1) + j, b = a + ring + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx)
  return g
}

function makeWood(r) {
  const g = new T.Group(), { a, b } = LOG, at = t => a.clone().lerp(b, t)
  const bend = t => { const p = at(t); p.y += .10 * sin(t * PI) - .02; p.z += .06 * sin(t * 5); return p.toArray() }
  const parts = [tube([0, .15, .3, .45, .6, .75, .9, 1, 1.12].map(bend), t => LOG.r * mix(1.12, .72, t) * (1 + .5 * exp(-t * 26)), 130, 28, .10, r)]
  // Broken limbs
  for (const [t, dx, dy, dz, l, R] of [[.22, -.3, .55, .8, .62, .030], [.36, .1, .8, -.6, .5, .024], [.5, -.75, .35, .55, .85, .034], [.63, .3, -.7, .7, .55, .022], [.74, -.5, -.6, .3, .75, .026], [.44, .55, -.3, .8, .4, .018]]) {
    const p = new T.Vector3(...bend(t)), d = new T.Vector3(dx, dy, dz).normalize(), q = []
    for (let i = 0; i <= 5; i++) { const k = i / 5; q.push([p.x + d.x * l * k + .06 * (r() - .5) * min(1, k * 3), p.y + d.y * l * k + .07 * (r() - .5) * min(1, k * 3), p.z + d.z * l * k + .06 * (r() - .5) * min(1, k * 3)]) }
    parts.push(tube(q, k => R * mix(1.25, .62, k) * (1 + .55 * exp(-k * 14)) * (k > .985 ? .25 : 1), 22, 12, .09, r))
    if (l > .55) { const s = q[3]; parts.push(tube([s, [s[0] + .10, s[1] + .10, s[2] + .05], [s[0] + .15, s[1] + .23, s[2] + .12]], k => R * .45 * (1.1 - k), 12, 6, .1, r)) }
  }
  for (let i = 0; i < 26; i++) { // twigs on the mud
    const z = -1.1 - 3.8 * r(), x = (r() - .5) * (2.6 - z), an = r() * 6.28, l = .08 + .22 * r(), q = []
    for (let k = -1; k <= 2; k++) { const X = x + cos(an) * l * k / 2 + .02 * r(), Z = z + sin(an) * l * k / 2; q.push([X, floorY(X, Z) + .006 + .012 * r(), Z]) }
    parts.push(tube(q, k => (.0025 + .003 * (i % 3) / 2) * (1.2 - .7 * k), 10, 6, .1, r))
  }
  const bark = (gx, gy, k) => mat({ fd: bumpGLSL, f: `
    float grainy=fbm(vec3(vUv.x*${gx},vUv.y*${gy},1.)),fibre=fbm(vec3(vW.x*16.,vW.y*50.,vW.z*50.));
    float knots=fbm(vW*11.);
    alb=mix(vec3(.052,.036,.021),vec3(.175,.125,.073),smoothstep(.3,.72,grainy*.5+fibre*.5));
    float top=smoothstep(-.1,.75,N.y);
    float fuzz=fbm(vW*58.);
    alb=mix(alb,mix(vec3(.10,.095,.030),vec3(.20,.18,.07),fuzz),top*smoothstep(.32,.55,knots)*.85);
    N=bump(N,vW,(.018*grainy+.012*fibre+.010*fuzz*top)*${k},.8);gl=.05;ao=mix(.5,1.,smoothstep(.2,.55,grainy))*mix(.65,1.,under(vW));` })
  g.add(new T.Mesh(join(parts.slice(0, 1)), bark('22.', '5.', '1.')), new T.Mesh(join(parts.slice(1)), bark('6.', '4.', '.16')))
  // Fine algae on the upper side of the trunk
  const blade = new T.PlaneGeometry(1, 1, 1, 4); blade.translate(0, .5, 0)
  const list = [], X = []
  for (let i = 0; i < 1900; i++) {
    const t = r() * .93, p = new T.Vector3(...bend(t)), th = (r() - .5) * 2.5, d = b.clone().sub(a).normalize(), up = new T.Vector3(0, 1, 0).addScaledVector(d, -d.y).normalize(), sd = d.clone().cross(up)
    if (n2(t * 13, th * 1.6 + 3) < .40) continue
    const n = up.multiplyScalar(cos(th)).addScaledVector(sd, sin(th)); p.addScaledVector(n, LOG.r * mix(1.05, .7, t))
    list.push({ p: p.toArray(), r: [n.z * .8 + (r() - .5) * .8, r() * 6.28, -n.x * .8 + (r() - .5) * .8], s: [.0035 + .003 * r(), .016 + .034 * r() ** 2, 1] }); X.push(r(), r())
  }
  for (const [x, z, R] of ROCKS) for (let i = 0; i < 260 * R / .4; i++) {
    const a = r() * 6.28, q = sqrt(r()) * .8, h = sqrt(max(0, 1 - q * q))
    list.push({ p: [x + cos(a) * q * R, floorY(x, z) - .05 * R + h * R * .74, z + sin(a) * q * R], r: [(r() - .5) * 1.4, r() * 6.28, (r() - .5) * 1.4], s: [.004, .012 + .028 * r() ** 2, 1] }); X.push(r(), r())
  }
  attr(blade, 'sd', 2, X)
  g.add(instanced(blade, mat({
    vd: 'attribute vec2 sd;', v: `float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);`,
    f: `alb=mix(vec3(.10,.095,.028),vec3(.24,.21,.085),vX.x)*mix(.5,1.1,vX.z);tr=alb*.8;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));` }), list))
  return onLayers(g, 0, 1)
}

function makeRocks(r) {
  const parts = ROCKS.map(([x, z, R, sq], k) => {
    const g = new T.IcosahedronGeometry(1, 22), src = g.attributes.position, m = new Map(), pos = [], idx = []
    for (let i = 0; i < src.count; i++) {
      const v = new T.Vector3().fromBufferAttribute(src, i), key = v.toArray().map(q => q.toFixed(4)).join()
      if (!m.has(key)) {
        m.set(key, pos.length / 3)
        const n = (f, o) => n2(v.x * f + o + v.z * f * .7, v.y * f + o * 1.7 - v.z * f * .6) - .5
        const s = 1 + .42 * n(1.3, k * 7 + 3) + .16 * n(3.1, k + 11) + .05 * n(8, 5)
        pos.push(x + v.x * s * R, floorY(x, z) - .08 * R + v.y * s * R * sq, z + v.z * s * R * .9)
      }
      idx.push(m.get(key))
    }
    const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); h.setAttribute('uv', new T.Float32BufferAttribute(pos.length / 3 * 2, 2)); h.setIndex(idx); h.computeVertexNormals(); return h
  })
  return onLayers(new T.Mesh(join(parts), mat({ fd: bumpGLSL, f: `
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.10,.092,.078),vec3(.24,.22,.19),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.085,.075,.028),vec3(.17,.14,.065),s),silt*.92);
    N=bump(N,vW,.020*s+.006*g,.8);gl=.04;ao=mix(.38,1.,smoothstep(-.55,.45,N.y))*mix(.6,1.,s*1.4)*under(vW);` })), 0, 1)
}

// Water lilies. Fragrant lily (round pads) and yellow pond lily (heart-shaped pads).
function padGeo(kind) {
  const rings = 9, seg = 72, pos = [], uv = [], idx = [], cut = kind ? .40 : .10
  for (let i = 0; i <= rings; i++) for (let j = 0; j <= seg; j++) {
    const f = j / seg, a = cut + f * (2 * PI - 2 * cut), q = i / rings
    let R = q * (kind ? 1 + .13 * cos(a - PI) + .10 * exp(-((((f < .5 ? f : 1 - f) - .06) / .07) ** 2)) : 1 + .05 * exp(-(((f < .5 ? f : 1 - f) / .03) ** 2)))
    const x = cos(a) * R * (kind ? 1.12 : 1), z = sin(a) * R * (kind ? .88 : 1)
    pos.push(x, .012 * q * q * sin(a * 5 + kind) + .02 * q ** 6, z); uv.push(a, q)
    if (i < rings && j < seg) { const k = i * (seg + 1) + j, l = k + seg + 1; idx.push(k, k + 1, l, k + 1, l + 1, l) }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g
}
export const PADS = []
function makeLilies(r) {
  const g = new T.Group(), beds = [[-2.15, -2.35, 1.35, 1.25, 44], [-3.7, -4.6, 1.6, 1.6, 24], [2.95, -3.9, 1.3, 1.3, 26], [.3, .75, 2.3, .85, 26], [-.75, -5.9, 1.3, .8, 12], [1.55, -1.15, .5, .45, 4]]
  for (const [cx, cz, rx, rz, n] of beds) for (let i = 0, t = 0; i < n && t < 900; t++) {
    const a = r() * 6.28, q = sqrt(r()), x = cx + cos(a) * q * rx, z = cz + sin(a) * q * rz, R = .068 + .068 * r()
    if (PADS.some(p => hypot(p.x - x, p.z - z) < (p.R + R) * .82)) continue
    if (hypot(x, z + 2.5) < .75) continue
    PADS.push({ x, z, R, yaw: r() * 6.28, kind: r() < .3 ? 1 : 0, s: r(), young: r() < .12, bx: x + (r() - .5) * .9 + (cx - x) * .35, bz: z + (r() - .5) * .9 + (cz - z) * .35 }); i++
  }
  const m = mat({
    fd: '', vd: waveGLSL + 'attribute vec4 sd;', v: `
      vec2 c=M[3].xz;vec3 w=wave(c,uTime);
      c=vec2(.012*sin(uTime*.31+sd.x*40.),.012*cos(uTime*.27+sd.y*40.));P.xz+=c;
      vec3 wp=wave(P.xz,uTime);P.y+=mix(w.x,wp.x,.7)-.0015;N=normalize(N-vec3(wp.y,0.,wp.z)*.7);vX=sd;
      float gs=smoothstep(0.,.16,uPads*1.16-sd.x);vec3 o=vec3(M[3].x+c.x,P.y,M[3].z+c.y);P=o+(P-o)*gs*mix(1.,.72,clamp(-uPadAge,0.,1.))+vec3(0.,-.55*(1.-gs),0.);`,
    f: `
      if(uMir>1.5){gl_FragColor=vec4(.94);return;}
      float a=vUv.x,q=vUv.y;
      float k=vX.z>.5?11.:15.;
      float sp=abs(fract(a/6.2832*k+.5)-.5)/k*6.28*q;            // main veins
      float fork=smoothstep(.34,.62,q);
      float a2=abs(fract(a/6.2832*k*2.+.5)-.5)/k*3.14*q;
      float vein=smoothstep(.030,.004,sp)*(1.-.5*q)+.6*fork*smoothstep(.018,.003,a2);
      float net=smoothstep(.40,.62,fbm(vec3(vL.xz*24.,vX.x*9.)));
      float aut=clamp(uPadAge,0.,1.)*smoothstep(0.,.35,uPadAge+.45-vX.y*.6),spr=clamp(-uPadAge,0.,1.)*smoothstep(.95,.35,vX.y);
      float old=smoothstep(.62-.24*aut,.78-.20*aut,fbm(vec3(vL.xz*4.,vX.x*50.)))*step(.45-.45*aut,vX.y);
      vec3 under1=mix(vec3(.135,.055,.040),vec3(.16,.13,.045),smoothstep(.2,.9,vX.y+.3*net));  // red-purple underside
      if(vX.z>.5)under1=vec3(.13,.15,.045);
      if(vX.w>.5)under1=vec3(.20,.055,.035);
      alb=mix(under1,under1*1.7,vein);
      alb=mix(alb,vec3(.16,.10,.04),old);
      tr=mix(vec3(.42,.54,.045),vec3(.55,.45,.05),vX.y*.6)*(1.-.62*vein)*mix(.72,1.05,net);
      if(vX.w>.5)tr=vec3(.42,.13,.03)*(1.-.5*vein);
      tr=mix(tr,vec3(.42,.15,.035)*(1.-.5*vein),spr*.85);under1=mix(under1,vec3(.22,.06,.04),spr);
      tr=mix(tr,mix(vec3(.62,.44,.035),vec3(.36,.17,.025),vX.y)*(1.-.45*vein),aut*.9);alb=mix(alb,vec3(.17,.11,.045),aut*.7);
      tr=mix(tr,vec3(.23,.11,.02),old);
      if(old>.5&&fbm(vec3(vL.xz*13.,vX.x*50.))>.63)discard;
      gl=.35;ao=.9;N=vec3(N.x,-abs(N.y),N.z);` })
  for (const kind of [0, 1]) {
    const L = PADS.filter(p => p.kind === kind), geo = padGeo(kind)
    attr(geo, 'sd', 4, L.flatMap(p => [p.s, (p.s * 7.13) % 1, kind, p.young ? 1 : 0]))
    g.add(instanced(geo, m, L.map(p => ({ p: [p.x, 0, p.z], r: [0, p.yaw, 0], s: p.R })), [0, 2]))
  }
  // Stems: slack, round, longer than the water is deep.
  const st = new T.CylinderGeometry(1, 1, 1, 7, 26, true); st.translate(0, .5, 0)
  const A = [], B = [], S = []
  for (const p of PADS) { A.push(p.bx, floorY(p.bx, p.bz) - .02, p.bz); B.push(p.x, -.004, p.z); S.push(p.s, .0026 + .0016 * p.s + p.kind * .0014, (p.s * 3.7) % 1, p.kind) }
  attr(st, 'sa', 3, A); attr(st, 'sb', 3, B); attr(st, 'sd', 4, S)
  g.add(instanced(st, mat({
    vd: 'attribute vec3 sa,sb;attribute vec4 sd;', v: `
      float h=uv.y;vec3 a=sa,b=sb;
      float gs=smoothstep(0.,.16,uPads*1.16-sd.x);b.y-=.55*(1.-gs);
      vec3 side=vec3(sin(sd.x*40.),0.,cos(sd.z*40.))*(.16+.22*sd.z);
      vec3 c1=a+vec3(0.,.65,0.)+side*.4,c2=b+vec3(0.,-.42,0.)+side;
      float g=1.-h;
      vec3 q=g*g*g*a+3.*g*g*h*c1+3.*g*h*h*c2+h*h*h*b;
      vec3 dq=3.*(g*g*(c1-a)+2.*g*h*(c2-c1)+h*h*(b-c2));
      float w=h*g*4.;q.x+=w*.022*sin(uTime*.33+sd.x*20.);q.z+=w*.018*cos(uTime*.29+sd.z*20.);q+=push(q)*w;
      vec3 t=normalize(dq),u=normalize(cross(t,vec3(.31,.1,.95))),k=cross(u,t);
      vec3 n=u*normal.x+k*normal.z;P=gs>.002?q+n*sd.y*mix(.6,1.,gs):a;N=n;vX=vec4(sd.x,h,sd.zw);`,
    f: `float gg=fbm(vec3(vX.x*90.,vX.y*60.,vUv.x*4.));alb=mix(vec3(.16,.115,.045),vec3(.17,.07,.045),step(.5,vX.z));alb=mix(alb,vec3(.13,.15,.05),vX.w*.8);
      alb=mix(alb,vec3(.11,.095,.045),smoothstep(.4,.7,gg)*smoothstep(1.,.2,vX.y));tr=alb*.45;gl=.22;` }), PADS.map(() => ({ p: [0, 0, 0] }))))
  g.children[2].frustumCulled = false
  return g
}

// Broad-leaved pondweed: wavy, half-transparent leaves on a soft stem.
function weedGeo(r, H, kind) {
  const pos = [], nor = [], uv = [], ext = [], idx = []
  const strip = (base, dir, L, W, n, fold, kindId, droop) => {
    const d = dir.clone().normalize(), up = new T.Vector3(0, 1, 0), sd = d.clone().cross(up).normalize(), b0 = pos.length / 3
    for (let i = 0; i <= n; i++) {
      const t = i / n, w = W * (kindId === 1 ? 1 - .93 * t ** 5 : sin(PI * min(1, .02 + t * .98) ** .8) ** .85 + .03), c = base.clone().addScaledVector(d, L * t); c.y += -droop * L * t * t + .10 * L * sin(t * 3)
      for (const s of [-1, 0, 1]) {
        const e = c.clone().addScaledVector(sd, s * w); e.y += abs(s) * w * fold + (kindId === 1 ? 0 : s * W * .16 * sin(t * 13 + base.y * 40 + s))
        pos.push(e.x, e.y, e.z); const nn = up.clone().addScaledVector(d, .4 * (droop * t * 2 - .3)).addScaledVector(sd, -s * fold).normalize(); nor.push(nn.x, nn.y, nn.z); uv.push(s, t); ext.push(base.y / H, kindId)
      }
      if (i < n) for (const o of [0, 1]) { const k = b0 + i * 3 + o; idx.push(k, k + 3, k + 1, k + 1, k + 3, k + 4) }
    }
  }
  if (kind === 0) { // Potamogeton
    for (let y = .10, a = r() * 6; y < H; y += .026 + .022 * r()) { a += 2.4 + .5 * r(); const el = mix(.15, .9, y / H); strip(new T.Vector3(.02 * sin(y * 7), y, .02 * cos(y * 6)), new T.Vector3(cos(a), el, sin(a)), .085 + .05 * r(), .012 + .006 * r(), 14, .25, 0, .35 + .4 * r()) }
    strip(new T.Vector3(0, 0, 0), new T.Vector3(.0, 1, .001), H, .0018, 16, 0, 2, 0); strip(new T.Vector3(0, 0, 0), new T.Vector3(.001, 1, 0), H, .0018, 16, 0, 2, 0)
  } else if (kind === 1) { // Tape grass: a tuft of long ribbons
    for (let k = 0; k < 7; k++) { const a = r() * 6.28; strip(new T.Vector3(.016 * cos(a), 0, .016 * sin(a)), new T.Vector3(.30 * cos(a), 1, .30 * sin(a)), H * (.4 + .6 * r()), .0017 + .0010 * r(), 20, .1, 1, .55 * r() ** 2) }
  } else { // Bladderwort: free-floating feathery stems
    const c = t => new T.Vector3(H * (t - .5), .07 * sin(t * 4), .06 * sin(t * 6))
    for (let i = 0; i < 74; i++) { const t = i / 74, p = c(t), L = .034 * sin(PI * min(1, .06 + t)) ** .5 + .006; for (let k = 0; k < 8; k++) { const a = r() * 6.28; strip(p, new T.Vector3(.5 * (r() - .1), cos(a), sin(a)), L * (.6 + .6 * r()), .00055, 3, 0, 3, .2) } }
    for (let i = 0; i < 24; i++) strip(c(i / 24), c((i + 1) / 24).sub(c(i / 24)), c((i + 1) / 24).distanceTo(c(i / 24)), .0014, 1, 0, 2, 0)
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('ext', new T.Float32BufferAttribute(ext, 2)); g.setIndex(idx); return g
}
function makeWeeds(r) {
  const g = new T.Group()
  const m = mat({ vd: 'attribute vec2 ext;attribute vec4 sd;', v: `
      float h=max(0.,P.y-M[3].y),b=sd.w;
      vec2 sw=vec2(sin(uTime*.42+sd.x*30.+h*1.6),cos(uTime*.35+sd.y*30.+h*1.4));
      P.xz+=(sw*.045+vec2(.05*sin(uTime*.09),.03))*h*h*(1.-b)+sw*.02*b;
      P.y+=b*.02*sin(uTime*.2+sd.x*9.);
      P.xz+=.0022*uv.x*(1.-step(.5,ext.y))*vec2(sin(uTime*1.1+position.y*30.),cos(uTime*.9+position.y*25.))*(1.-b);
      P+=push(P)*vec3(1.,.4,1.)*min(1.,h*2.+b);
      if(sd.z<1.5){float gw=clamp(uWeed*(1.25+.5*sd.x)-.32*sd.y,.0,1.);gw=b>.5?smoothstep(.25,.7,uWeed)*step(sd.x,uWeed*1.3):gw;P=M[3].xyz+(P-M[3].xyz)*(gw<.03?0.:gw);}
      if(uNest.z>.5&&b<.5&&distance(M[3].xz,uNest.xy)<.34)P=M[3].xyz;vX=vec4(sd.x,ext.x,ext.y,uv.x);`,
    f: `float mid=smoothstep(.10,.0,abs(vX.w)),kd=vX.z;
      float gr=fbm(vW*38.);
      if(kd<.5){alb=mix(vec3(.115,.105,.030),vec3(.10,.135,.032),vX.y);tr=mix(vec3(.24,.17,.028),vec3(.20,.26,.030),vX.y)*(1.-.4*mid)*mix(.75,1.1,gr);
        alb=mix(alb,vec3(.15,.12,.06),smoothstep(.45,.75,gr)*.6*(1.-vX.y));gl=.25;}
      else if(kd<1.5){alb=vec3(.085,.135,.032)*mix(.8,1.2,vX.x);tr=vec3(.17,.27,.035);gl=.22;alb=mix(alb,vec3(.14,.11,.05),smoothstep(.5,.8,gr)*.5);}
      else if(kd<2.5){alb=vec3(.12,.095,.035);tr=alb*.3;}
      else{alb=vec3(.135,.155,.045);tr=vec3(.20,.24,.05);}
      float br=uWeedAge*smoothstep(-.1,.5,uWeedAge*1.2-vX.x*.7);alb=mix(alb,vec3(.105,.070,.030),br*.8);tr=mix(tr,vec3(.17,.085,.018),br*.85);` })
  const add = (kind, H, spots) => { const geo = weedGeo(r, H, kind); attr(geo, 'sd', 4, spots.flatMap(() => [r(), r(), r(), kind === 2 ? 1 : 0])); g.add(instanced(geo, m, spots)) }
  const patch = (cx, cz, R, n, y = 0) => Array.from({ length: n }, () => { const a = r() * 6.28, q = sqrt(r()) * R, x = cx + cos(a) * q, z = cz + sin(a) * q; return { p: [x, floorY(x, z) - .01 + y, z], r: [0, r() * 6.28, 0], s: .75 + .45 * r() } })
  add(0, 1.15, [...patch(-1.75, -2.2, .42, 7), ...patch(2.5, -4.1, .7, 6)])
  add(0, .8, [...patch(-1.25, -1.72, .22, 4), ...patch(-2.7, -2.9, .6, 9), ...patch(1.9, -3.7, .5, 6), ...patch(-.2, -5.6, .9, 7)])
  add(0, .5, [...patch(1.42, -1.42, .16, 4), ...patch(-1.0, -2.5, .3, 5)])
  add(1, .75, [...patch(.35, -3.0, .5, 13), ...patch(-1.05, -3.3, .5, 11), ...patch(1.55, -2.5, .35, 9)])
  add(1, .42, [...patch(-.55, -1.75, .3, 8), ...patch(.75, -1.5, .22, 6), ...patch(.1, -2.3, .4, 7)])
  add(2, .55, [{ p: [-1.05, -.72, -2.15], r: [0, .5, .25] }, { p: [-1.75, -.45, -2.7], r: [.2, 1.6, -.1] }, { p: [2.05, -.62, -2.75], r: [0, -.4, -.3], s: 1.1 }, { p: [-.35, -1.42, -3.1], r: [0, .9, .1] }, { p: [-2.6, -.8, -3.3], r: [0, .2, .3], s: 1.2 }])
  // Pipewort rosettes
  const ros = []; { const q = weedGeo(rng(5), .055, 1); attr(q, 'sd', 4, Array.from({ length: 60 }, () => [r(), r(), r() * 0 + 2, 0]).flat()); for (let i = 0; i < 60; i++) { const x = (r() - .5) * 2.6, z = -1.05 - 1.9 * r(); ros.push({ p: [x, floorY(x, z) - .004, z], r: [0, r() * 6, 0], s: [2.2, .9, 2.2] }) } g.add(instanced(q, m, ros)) }
  return g
}

// Eastern elliptio mussels, half buried, with the open end up.
function makeMussels(r) {
  const s = new T.SphereGeometry(1, 28, 18), p = s.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * .050 * (1 + .16 * y), y * .028 + .006 * x, z * .0165 * (1 - .25 * x) * (1 - .35 * max(0, y))) }
  s.computeVertexNormals()
  const spots = [[-.38, -1.62], [-.28, -1.75], [.52, -2.05], [.18, -1.98], [-.78, -2.2], [.95, -2.35], [-.1, -2.7], [.42, -2.62]].map(([x, z]) => ({ p: [x, floorY(x, z) + .012, z], r: [(r() - .5) * .4, r() * 6.28, .75 + .3 * r()], s: .8 + .4 * r() }))
  return onLayers(instanced(s, mat({ fd: bumpGLSL, f: `float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*620.+3.*fbm(vL*90.));alb=mix(vec3(.055,.045,.018),vec3(.125,.10,.040),smoothstep(-.6,1.,ring));alb=mix(alb,vec3(.13,.11,.045),smoothstep(.45,.7,fbm(vW*40.))*.7);N=bump(N,vW,.0006*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));` }), spots), 0, 1)
}

// October: leaves from the shore float on the film and sink one by one.
function makeFloating(r) {
  const g = new T.Group()
  const m = mat({ solid: false, vd: waveGLSL + 'attribute vec4 sd;varying vec3 vT;', v: `
      float on=step(sd.x,uFloat);vec3 o=M[3].xyz;vec3 l=P-o;
      if(sd.w<.5){ // afloat, pushed by the wind
        o.x=mod(o.x+uDrift*(.7+.6*sd.y)*40.+7.,14.)-7.;o.xz+=.03*vec2(sin(uTime*.23+sd.y*40.),cos(uTime*.19+sd.z*40.));vec3 w=wave(o.xz,uTime);
        P=o+l*vec3(1.,.35,1.)+vec3(0.,w.x-.004,0.);N=normalize(vec3(-w.y,1.,-w.z)+(N-vec3(0.,1.,0.))*.4);
      }else{ // sinking: it slides from side to side and turns
        float k=fract(uTime*.011+sd.y),a=uTime*(.8+.5*sd.z)+sd.x*30.,ca=cos(.75*sin(a)),sa=sin(.75*sin(a)),y=a*.35,cy=cos(y),sy=sin(y);
        l=vec3(l.x*cy-l.z*sy,l.y,l.x*sy+l.z*cy);l=vec3(l.x*ca-l.y*sa,l.x*sa+l.y*ca,l.z);N=vec3(-sa,ca,0.);
        o.y=-2.1*k;o.x+=.16*sin(a)+.25*k;P=o+l;on*=step(k,.93);
      }
      if(on<.5)P=vec3(0.,9.,0.);
      vT=sd.z<.34?vec3(.62,.10,.02):sd.z<.62?vec3(.72,.34,.03):sd.z<.84?vec3(.74,.55,.05):vec3(.30,.17,.05);vX=sd;`,
    f: `if(uMir>1.5){gl_FragColor=vec4(.9);return;}
      float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9),sp=fbm(vec3(vL.xz*11.,vX.y*40.));
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;` })
  m.fragmentShader = m.fragmentShader.replace('void main(){', 'varying vec3 vT;void main(){')
  for (let k = 0; k < 3; k++) {
    const list = [], S = []
    for (let i = 0; i < 40; i++) { const sink = i > 33; list.push({ p: sink ? [(r() - .5) * 2.6, 0, -1.2 - 1.6 * r()] : [(r() - .5) * 14, 0, .4 - 6.4 * r()], r: [0, r() * 6.28, 0], s: .07 + .055 * r() }); S.push(sink ? .3 + .1 * r() : r() * .98 + .01, r(), r(), sink ? 1 : 0) }
    const geo = leafGeo(k); attr(geo, 'sd', 4, S); const a = instanced(geo, m, list, [0, 1, 2]); a.frustumCulled = false; g.add(a)
  }
  return g
}

export function makePond() {
  const r = rng(20260724), g = new T.Group()
  g.add(makeFloor(), makeLeaves(r), makeWood(r), makeRocks(r), makeLilies(r), makeWeeds(r), makeMussels(r), makeFloating(r))
  return g
}
