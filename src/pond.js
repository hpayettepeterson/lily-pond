import * as T from 'three'
import { rng } from './water.js'
import { waveGLSL } from './waves.js'
import { floorY, n2, LOG, ROCKS } from './ground.js'
import { makeWood } from './wood.js'
import { paintFloor, TILE } from './litter.js'
import { mat, bumpGLSL, instanced, attr, onLayers, join } from './mat.js'
const { sin, cos, PI, hypot, max, min, exp, atan2, sqrt, abs, floor } = Math
const mix = (a, b, t) => a + (b - a) * t, ss = T.MathUtils.smoothstep

function makeFloor(gl) {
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
    uniforms: { tLit: { value: paintFloor(gl) } }, vd: 'attribute float ao;', v: 'vX.x=ao;', fd: bumpGLSL + 'uniform sampler2D tLit;', f: `
      vec2 q=vW.xz;float dist=length(cameraPosition-vW);
      float big=texture2D(tNoise,q*.21).r,mid=texture2D(tNoise,q*.83).g,small=texture2D(tNoise,q*3.1).b;
      // Two copies of the painted bottom, turned against each other, so that no pattern repeats.
      vec2 a=q/${TILE.toFixed(1)},b=vec2(q.x*.819-q.y*.574,q.x*.574+q.y*.819)/${TILE.toFixed(1)}*1.13+.37;
      float mx=smoothstep(.44,.56,big*.7+small*.3);vec4 la=texture2D(tLit,a),lb=texture2D(tLit,b),l=mix(la,lb,mx);
      float e=.0016+.0009*dist;vec2 A=vec2(e,0.)/${TILE.toFixed(1)},B=A.yx;
      float hx=mix(texture2D(tLit,a+A).a,texture2D(tLit,b+vec2(A.x*.819,A.x*.574)*1.13).a,mx),hz=mix(texture2D(tLit,a+B).a,texture2D(tLit,b+vec2(-A.x*.574,A.x*.819)*1.13).a,mx);
      vec3 mud=l.rgb*l.rgb*mix(.72,1.22,smoothstep(.32,.68,mid*.55+big*.45));
      mud=mix(mud,vec3(.040,.041,.017)*(.6+l.a),smoothstep(.54,.72,big*.6+small*.4)*.45); // thin green film
      float rough=.0042;
      if(uNest.z>.01){vec2 o=q-uNest.xy;float rr=length(o)+.035*(mid-.5)+.02*(small-.5),in1=smoothstep(.31,.24,rr)*uNest.z,rim=smoothstep(.06,.0,abs(rr-.33))*uNest.z;
        float peb=texture2D(tNoise,q*7.3).r,gr=fbm(vec3(q*58.,3.));vec3 sand=mix(vec3(.105,.082,.050),vec3(.215,.175,.112),smoothstep(.35,.65,peb*.5+gr*.5));sand=mix(sand,vec3(.055,.043,.028),smoothstep(.56,.68,gr)*.75);
        vec2 eg=q*230.;float egg=smoothstep(.36,.20,length(fract(eg)-.5))*step(hash(floor(eg)+2.),.62*smoothstep(.17,.04,rr));sand=mix(sand,vec3(.36,.28,.12),egg*.7);
        mud=mix(mud,sand,in1);mud*=1.-.25*rim;rough*=1.-.7*in1;N=bump(N,vW,.018*gr*in1,.5);}
      N=normalize(N+vec3(l.a-hx,0.,l.a-hz)*rough/e*exp(-dist*.10));
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.62,1.08,smoothstep(.22,.62,l.a));` }))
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
      const c = r(), d = .45 + .6 * r(); tint.push(mix(.13, .21, c) * d, mix(.075, .112, c) * d, mix(.034, .042, c) * d)
    }
    const geo = leafGeo(k); attr(geo, 'tint', 3, tint); attr(geo, 'ls', 1, ls); g.add(instanced(geo, m, list))
  }
  return g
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
  return onLayers(new T.Mesh(join(parts), mat({ bulk: true, fd: bumpGLSL, f: `
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.070,.064,.054),vec3(.165,.150,.128),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.050,.042,.020),vec3(.108,.086,.048),s),silt*.92);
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
function flowerGeo() {
  const pos = [], uv = [], ext = [], idx = []
  const leaf = (an, L, W, y, id) => { const b = pos.length / 3, n = 9; for (let i = 0; i <= n; i++) for (const s of [-1, -.5, 0, .5, 1]) { const t = i / n, w = W * sin(PI * (.05 + .95 * t) ** .72) ** .8, R = .003 + L * t; pos.push(R * cos(an) - s * w * sin(an), y + .0012 * (1 - s * s) * -1 + .0010 * t, R * sin(an) + s * w * cos(an)); uv.push(s, t); ext.push(id, an) } for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const a = b + i * 5 + k; idx.push(a, a + 1, a + 5, a + 1, a + 6, a + 5) } }
  for (let k = 0; k < 8; k++) leaf((k + .5) * PI / 4, .041, .0092, -.0030, 2)
  for (let k = 0; k < 8; k++) leaf(k * PI / 4 + .1, .052, .0100, -.0045, 1)
  for (let k = 0; k < 4; k++) leaf(k * PI / 2 + .45, .050, .0120, -.0062, 0)
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('ext', new T.Float32BufferAttribute(ext, 2)); g.setIndex(idx); g.computeVertexNormals(); return g
}
export const PADS = [], BLOOMS = []
function makeLilies(r) {
  const g = new T.Group(), beds = [[-2.15, -2.35, 1.35, 1.25, 44], [-3.7, -4.6, 1.6, 1.6, 24], [2.95, -3.9, 1.3, 1.3, 26], [.3, .75, 2.3, .85, 26], [-.75, -5.9, 1.3, .8, 12], [1.55, -1.15, .5, .45, 4], ...(/line|days/.test(document.documentElement.dataset.idea) || /idea=(line|days)/.test(location.search) ? [[-.62, -1.12, .46, .26, 6], [.62, -1.75, .42, .3, 5]] : [])]
  const roots = []
  for (const [cx, cz, rx, rz, n] of beds) { const crowns = Array.from({ length: Math.ceil(n / 6) }, () => { const a = r() * 6.28, q = sqrt(r()) * .85; return [cx + cos(a) * q * rx, cz + sin(a) * q * rz, .8 + .4 * r()] }); roots.push(...crowns); for (let i = 0, t = 0; i < n && t < 900; t++) {
    const a = r() * 6.28, q = sqrt(r()), x = cx + cos(a) * q * rx, z = cz + sin(a) * q * rz, R = .068 + .068 * r()
    if (PADS.some(p => hypot(p.x - x, p.z - z) < (p.R + R) * .82)) continue
    if (hypot(x, z + 2.5) < .75) continue
    const c = crowns.reduce((m, q) => hypot(q[0] - x, q[1] - z) * q[2] < hypot(m[0] - x, m[1] - z) * m[2] ? q : m); PADS.push({ x, z, R, yaw: r() * 6.28, kind: r() < .3 ? 1 : 0, s: r(), young: r() < .12, bx: c[0] + (r() - .5) * .12, bz: c[1] + (r() - .5) * .12 }); i++
  } }
  const m = mat({
    fd: '', vd: waveGLSL + 'attribute vec4 sd;', v: `
      vec2 c=M[3].xz;vec3 w=wave(c);
      c=vec2(.012*sin(uTime*.31+sd.x*40.),.012*cos(uTime*.27+sd.y*40.));P.xz+=c;
      vec3 wp=wave(P.xz);P.y+=mix(w.x,wp.x,.7)-.0015+(uMir>3.5?.0055+.009*uv.y*uv.y*uv.y*step(.62,sd.y)*sin(uv.x*3.+sd.x*20.):0.);N=normalize(N-vec3(wp.y,0.,wp.z)*.7);vX=sd;
      float gs=smoothstep(0.,.16,uPads*1.16-sd.x);vec3 o=vec3(M[3].x+c.x,P.y,M[3].z+c.y);P=o+(P-o)*gs*mix(1.,.72,clamp(-uPadAge,0.,1.))+vec3(0.,-.55*(1.-gs),0.);`,
    f: `
      if(uMir==2.){gl_FragColor=vec4(.94);return;}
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
      if(vX.w>.5)under1=vec3(.105,.036,.024);
      alb=mix(under1,under1*1.7,vein);
      alb=mix(alb,vec3(.16,.10,.04),old);
      tr=mix(vec3(.32,.46,.045),vec3(.48,.42,.05),vX.y*.6)*(1.-.62*vein)*mix(.72,1.05,net);
      if(vX.w>.5)tr=mix(vec3(.23,.085,.024),vec3(.26,.17,.030),vX.x)*(1.-.5*vein)*mix(.7,1.05,net);
      tr=mix(tr,vec3(.42,.15,.035)*(1.-.5*vein),spr*.85);under1=mix(under1,vec3(.22,.06,.04),spr);
      tr=mix(tr,mix(vec3(.62,.44,.035),vec3(.36,.17,.025),vX.y)*(1.-.45*vein),aut*.9);alb=mix(alb,vec3(.17,.11,.045),aut*.7);
      tr=mix(tr,vec3(.23,.11,.02),old);
      if(old>.5&&fbm(vec3(vL.xz*13.,vX.x*50.))>.63)discard;
      gl=.35;ao=.9;N=vec3(N.x,-abs(N.y),N.z);tr*=uPadLight;
      if(uMir>3.5){ // the green, waxy upper side
        N=vec3(N.x,abs(N.y),N.z);alb=mix(vec3(.052,.112,.022),vec3(.090,.150,.030),vX.y)*mix(.80,1.12,net);alb=mix(alb,alb*1.7,vein*.55);alb=mix(alb,vec3(.16,.055,.030),.7*smoothstep(.90,1.,q)*step(vX.z,.5));
        if(vX.w>.5)alb=vec3(.085,.038,.022);alb=mix(alb,vec3(.26,.17,.05),old);alb=mix(alb,mix(vec3(.21,.145,.030),vec3(.115,.055,.024),vX.y)*(.7+.6*net),aut*.88);alb=mix(alb,vec3(.18,.06,.03),spr*.8);tr=vec3(0.);gl=mix(.55,.16,max(aut,old));ao=1.;}` })
  for (const kind of [0, 1]) {
    const L = PADS.filter(p => p.kind === kind), geo = padGeo(kind)
    attr(geo, 'sd', 4, L.flatMap(p => [p.s, (p.s * 7.13) % 1, kind, p.young ? 1 : 0]))
    g.add(instanced(geo, m, L.map(p => ({ p: [p.x, 0, p.z], r: [0, p.yaw, 0], s: p.R })), [0, 2]))
  }
  // Flowers of the fragrant water lily, from below: four green sepals, white petals between them. They open in the morning and close in the afternoon.
  const FLOWERS = [[-.95, -2.05], [-2.25, -2.95], [2.35, -3.15], [-1.7, -1.8], [-3.2, -4.3], [-.5, -5.4], ...(beds.length > 6 ? [[-.40, -1.0], [.60, -1.70], [-1.35, -1.75]] : [])].map(([x0, z0], i) => { for (let k = 0; ; k++) { const x = x0 + cos(k * 2.4) * .011 * k, z = z0 + sin(k * 2.4) * .011 * k; if (k > 300 || PADS.every(p => hypot(p.x - x, p.z - z) > p.R + .05)) { const c = roots.reduce((m, q) => hypot(q[0] - x, q[1] - z) < hypot(m[0] - x, m[1] - z) ? q : m); return { x, z, R: .85 + .25 * r(), yaw: r() * 6.28, kind: 0, s: .90 + .02 * i % .08, bx: c[0], bz: c[1] } } } })
  BLOOMS.push(...FLOWERS)
  g.add(instanced(flowerGeo(), mat({ vd: waveGLSL + 'uniform float uBloom;attribute vec2 ext;', v: `
      float gs=smoothstep(0.,.16,uPads*1.16-.93),cl=mix(.26,1.,uBloom)*gs;vec2 c=M[3].xz;vec3 w=wave(c),o=vec3(M[3].x,w.x,M[3].z);c=vec2(.012*sin(uTime*.31+M[3].x*4.),.012*cos(uTime*.27+M[3].z*4.));o.xz+=c;
      P=o+(P-vec3(M[3].x,0.,M[3].z))*vec3(cl,1.,cl);if(gs<.01)P=vec3(0.,9.,0.);vX=vec4(ext,uBloom,0.);`,
    f: `if(uMir==2.){gl_FragColor=vec4(.8);return;}
      float line=abs(fract(vUv.x*4.+.5)-.5),vein=smoothstep(.16,.02,line)*.5,t=vUv.y;
      if(vX.x<.5){alb=mix(vec3(.052,.066,.022),vec3(.090,.045,.024),smoothstep(.55,1.,abs(vUv.x)));tr=mix(vec3(.090,.115,.022),vec3(.12,.060,.020),smoothstep(.5,1.,abs(vUv.x)))*(1.-.4*vein);}
      else{alb=vec3(.42,.42,.37)*(1.-.12*vein);tr=vec3(.56,.57,.47)*mix(.62,1.,t)*(1.-.18*vein)*mix(.8,1.,step(1.5,vX.x));}
      gl=.2;ao=.95;N=vec3(N.x,-abs(N.y),N.z);` }), FLOWERS.map(p => ({ p: [p.x, 0, p.z], r: [0, p.yaw, 0], s: p.R })), [0, 2]))
  // Stems: slack, round, longer than the water is deep.
  const st = new T.CylinderGeometry(1, 1, 1, 7, 26, true); st.translate(0, .5, 0)
  const A = [], B = [], S = []
  for (const p of [...PADS, ...FLOWERS]) { A.push(p.bx, floorY(p.bx, p.bz) - .02, p.bz); B.push(p.x, -.004, p.z); S.push(p.s, .0021 + .0013 * p.s + p.kind * .0012, (p.s * 3.7) % 1, p.kind) }
  attr(st, 'sa', 3, A); attr(st, 'sb', 3, B); attr(st, 'sd', 4, S)
  g.add(instanced(st, mat({
    vd: 'attribute vec3 sa,sb;attribute vec4 sd;uniform float uPx;varying float vA;', fd: 'varying float vA;', v: `
      float h=uv.y;vec3 a=sa,b=sb;
      float gs=smoothstep(0.,.16,uPads*1.16-sd.x);b.y-=.55*(1.-gs);
      vec3 side=vec3(sin(sd.x*40.),0.,cos(sd.z*40.))*(.20+.42*sd.z),flat1=vec3(b.x-a.x,0.,b.z-a.z);
      vec3 c1=a+vec3(0.,.34+.5*sd.z,0.)+side*.9+flat1*.65,c2=b+vec3(0.,-.36-.4*sd.x,0.)-side*.75-flat1*.25;
      float g=1.-h;
      vec3 q=g*g*g*a+3.*g*g*h*c1+3.*g*h*h*c2+h*h*h*b;
      vec3 dq=3.*(g*g*(c1-a)+2.*g*h*(c2-c1)+h*h*(b-c2));
      float w=h*g*4.;q.x+=w*.022*sin(uTime*.33+sd.x*20.);q.z+=w*.018*cos(uTime*.29+sd.z*20.);q+=push(q)*w;
      vec3 t=normalize(dq),u=normalize(cross(t,vec3(.31,.1,.95))),k=cross(u,t);
      vec3 n=u*normal.x+k*normal.z;float need=uPx*.70*distance(q,cameraPosition),R=sd.y*mix(.6,1.,gs);vA=clamp(R/need*1.2,.12,1.);P=gs>.002?q+n*max(R,need):a;N=n;vX=vec4(sd.x,h,sd.zw);`,
    f: `float gg=fbm(vec3(vX.x*90.,vX.y*60.,vUv.x*4.));alb=mix(vec3(.098,.060,.026),vec3(.105,.036,.024),step(.45,vX.z));alb=mix(alb,vec3(.072,.078,.028),vX.w*.8);
      alb=mix(alb,vec3(.070,.056,.032),smoothstep(.38,.66,gg)*smoothstep(1.,.15,vX.y));tr=alb*.35;gl=.22;cov=vA;` }), [...PADS, ...FLOWERS].map(() => ({ p: [0, 0, 0] }))))
  return g
}

// Water plants. Every leaf is a thin ribbon that bends under its own weight.
function weedGeo(r, H, kind) {
  const pos = [], uv = [], ext = [], off = [], idx = [], UP = new T.Vector3(0, 1, 0), R1 = (k = 1) => (r() - .5) * 2 * k
  // o: heading, el elevation at the base, arch how far it bends down, L length, W half width, id kind, y height share, age 0..1
  const strip = (base, o) => {
    const { n, L, W, id } = o, c = base.clone(), b0 = pos.length / 3, S = o.across || [-1, 0, 1], seed = r(); let hd = o.hd
    for (let i = 0; i <= n; i++) {
      const t = i / n, el = o.el - o.arch * t ** (o.pow || 1.3), h = new T.Vector3(cos(hd), 0, sin(hd)), d = h.clone().multiplyScalar(cos(el)).addScaledVector(UP, sin(el)), sd = new T.Vector3(-sin(hd), 0, cos(hd)), tw = (o.twist || 0) * t
      const nn = d.clone().cross(sd).negate(); sd.multiplyScalar(cos(tw)).addScaledVector(nn, sin(tw)); nn.crossVectors(sd, d)
      const w = W * o.shape(t)
      for (const s of S) {
        const e = sd.clone().multiplyScalar(s * w).addScaledVector(nn, abs(s) * w * (o.fold || 0) + (o.wavy || 0) * W * s * s * sin(t * L * 190 + s * 2 + seed * 9))
        pos.push(c.x + e.x, c.y + e.y, c.z + e.z); off.push(e.x, e.y, e.z, w); uv.push(s, t); ext.push(o.y, id, o.age, seed)
      }
      c.addScaledVector(d, L / n); hd += (o.curl || 0) / n
      if (i < n) for (let k = 0; k < S.length - 1; k++) { const a = b0 + i * S.length + k, b = a + S.length; idx.push(a, b, a + 1, a + 1, b, b + 1) }
    }
  }
  if (kind === 0) { // Large-leaved pondweed, Potamogeton amplifolius: broad, folded, bent back, olive to red-brown
    const ph = r() * 9, st = y => new T.Vector3(.05 * H * sin(y / H * 3 + ph) - .05 * H * sin(ph), y, .05 * H * cos(y / H * 2.6 + ph) - .05 * H * cos(ph))
    let a = r() * 6.28
    for (let y = .09 * H + .03; y < H; y += mix(.050, .026, y / H) * mix(.8, 1.25, r())) {
      a += PI + R1(.75); const q = y / H, top = ss(q, .86, 1), L = (.055 + .080 * sin(PI * min(1, .12 + .86 * q)) ** .8) * mix(.8, 1.15, r()) * (1 - .35 * top)
      strip(st(y), { hd: a, el: mix(.55, 1.25, top) + R1(.25), arch: mix(1.7, .8, top) * mix(.7, 1.25, r()), pow: 1.2, L, W: L * mix(.135, .19, r()), n: 11, id: 0, y: q, age: T.MathUtils.clamp(1 - q * 1.25 + R1(.3), 0, 1), across: [-1, -.55, 0, .55, 1], fold: mix(.25, .8, r()), wavy: .13, curl: R1(.5), twist: R1(.5), shape: t => t < .07 ? .10 : sin(PI * ((t - .07) / .93) ** .82) ** .78 + .02 })
    }
    for (let k = 0; k < 20; k++) for (const h of [0, PI / 2]) { const A = st(H * k / 20), B = st(H * (k + 1) / 20).sub(A); strip(A, { hd: atan2(B.z, B.x), el: atan2(B.y, hypot(B.x, B.z)), arch: 0, twist: 0, L: B.length(), W: mix(.0021, .0012, k / 20), n: 1, id: 2, y: k / 20, age: .5, shape: () => 1 }); if (h) break }
  } else if (kind === 1) { // Tape grass: a loose tuft of long, limp ribbons
    for (let k = 0; k < 11; k++) { const a = r() * 6.28, L = H * mix(.38, 1.05, r()); strip(new T.Vector3(.014 * cos(a), 0, .014 * sin(a)), { hd: a + R1(.5), el: 1.50 - .35 * r(), arch: mix(.15, 2.0, r() ** 1.6), pow: 1.9, L, W: mix(.0021, .0036, r()), n: 18, id: 1, y: .5, age: r() ** 2, fold: .12, twist: R1(1.6), curl: R1(1.1), shape: t => (1 - t ** 6 * .9) * (.75 + .25 * min(1, t * 8)) }) }
  } else if (kind === 3) { // Short stiff rosette on the bottom: pipewort
    for (let k = 0; k < 15; k++) { const a = k / 15 * 6.28 + R1(.2), L = H * mix(.6, 1.1, r()); strip(new T.Vector3(.004 * cos(a), 0, .004 * sin(a)), { hd: a, el: mix(.5, 1.25, r()), arch: mix(.5, 1.3, r()), L, W: .0026, n: 7, id: 1, y: .5, age: .25 + .6 * r(), fold: .3, shape: t => 1 - t ** 1.6 * .95 }) }
  } else { // Common bladderwort: fine forked threads around a floating stem
    const c = t => new T.Vector3(H * (t - .5), .05 * sin(t * 5), .07 * sin(t * 6.5))
    for (let i = 0; i < 84; i++) { const t = i / 84, p = c(t), L = (.020 * sin(PI * min(1, .10 + t * .9)) ** .5 + .004) * mix(.8, 1.2, r()); for (let k = 0; k < 4; k++) {
      const hd = PI / 2 * (k % 2 ? 1 : -1) + R1(.9), el = R1(1.4), o = { across: [-1, 1], hd, el, arch: .5 * r(), L, W: .00032, n: 2, id: 3, y: t, age: r(), curl: R1(.8), shape: q => 1 - .6 * q }; strip(p, o)
      const m = p.clone().add(new T.Vector3(cos(hd) * cos(el), sin(el), sin(hd) * cos(el)).multiplyScalar(L * .45)); strip(m, { ...o, hd: hd + .7, L: L * .6, n: 1 }); strip(m, { ...o, el: el + .7, L: L * .55, n: 1 })
      if (r() < .3) strip(m, { hd: r() * 6.28, el: -1.2, arch: 0, L: .0026, W: .0010, n: 3, id: 4, y: t, age: r(), shape: q => sin(PI * (.1 + .85 * q)) }) } }
    for (let i = 0; i < 28; i++) { const A = c(i / 28), B = c((i + 1) / 28).sub(A); strip(A, { hd: atan2(B.z, B.x), el: atan2(B.y, hypot(B.x, B.z)), arch: 0, L: B.length(), W: .0010, n: 1, id: 2, y: i / 28, age: .3, shape: () => 1 }) }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('ext', new T.Float32BufferAttribute(ext, 4)); g.setAttribute('off', new T.Float32BufferAttribute(off, 4)); g.setIndex(idx); g.computeVertexNormals(); return g
}
function makeWeeds(r) {
  const g = new T.Group()
  // The threads of the bladderwort lie over each other: many threads are dense, few threads let the water through.
  const [m, soft] = [false, true].map(soft => mat({ transparent: soft, depthWrite: !soft, vd: 'attribute vec4 ext,sd;attribute vec4 off;uniform float uPx;varying vec2 vA;', v: `
      // Threads thinner than a pixel are drawn one pixel wide and fainter, so that they do not break up into dots.
      vec3 O=mat3(M)*off.xyz;float wd=max(1e-6,off.w*length(M[0].xyz)),need=uPx*.70*distance(P,cameraPosition),k=ext.y<.5?1.:max(1.,need/wd);P+=O*(k-1.);vA=vec2(ext.y<.5?1.:clamp(wd/need*1.7,${soft ? '.04' : '.16'},1.),ext.z);
      float h=max(0.,P.y-M[3].y),b=sd.w;
      vec2 sw=vec2(sin(uTime*.42+sd.x*30.+h*1.6),cos(uTime*.35+sd.y*30.+h*1.4));
      P.xz+=(sw*.045+vec2(.05*sin(uTime*.09),.03))*h*h*(1.-b)+sw*.02*b;
      P.y+=b*.02*sin(uTime*.2+sd.x*9.);
      P.xz+=(ext.y<.5?.006:ext.y<1.5?.010:0.)*uv.y*uv.y*vec2(sin(uTime*.9+ext.w*40.+uv.y*2.),cos(uTime*.75+ext.w*70.+uv.y*2.))*(1.-b);
      P+=push(P)*vec3(1.,.4,1.)*min(1.,h*2.+b);
      if(sd.z<1.5){float gw=clamp(uWeed*(1.25+.5*sd.x)-.32*sd.y,.0,1.);gw=b>.5?smoothstep(.25,.7,uWeed)*step(sd.x,uWeed*1.3):gw;P=M[3].xyz+(P-M[3].xyz)*(gw<.03?0.:gw);}
      if(uNest.z>.5&&b<.5&&distance(M[3].xz,uNest.xy)<.34)P=M[3].xyz;vX=vec4(ext.w,ext.x,ext.y,sd.x);`,
    fd: 'varying vec2 vA;', f: `
      float s=vUv.x,t=vUv.y,kd=vX.z,sd=vX.x,age=clamp(vA.y+uWeedAge*.8*smoothstep(-.1,.5,uWeedAge*1.2-vX.w*.7),0.,1.),up=N.y;
      float mott=fbm(vec3(s*2.2+sd*31.,t*7.,sd*17.)),dirt=fbm(vW*46.);
      if(kd<.5){
        float ed=abs(s)+.42*(vn(vec3(t*13.,sd*50.,s>0.?1.:5.))-.45)*age*age;if(ed>1.)discard; // old margins are eaten away
        if(age>.55&&vn(vec3(s*3.2+sd*20.,t*17.,sd*9.))>.90-.10*age)discard;
        float lines=abs(fract(s*5.5+.5)-.5),fw=fwidth(s*5.5),vein=(1.-smoothstep(.05,.16+fw,lines))*(1.-smoothstep(.25,.8,fw)),mid=smoothstep(.11,.03,abs(s));
        vec3 fresh=mix(vec3(.050,.066,.017),vec3(.072,.060,.018),sd*sd),old=mix(vec3(.072,.046,.018),vec3(.046,.028,.013),mott);
        alb=mix(fresh,old,smoothstep(.15,.85,age+.35*(mott-.5)));
        tr=mix(mix(vec3(.088,.108,.016),vec3(.115,.090,.016),sd),mix(vec3(.105,.052,.011),vec3(.050,.026,.009),mott),smoothstep(.2,.9,age+.4*(mott-.5)))*(1.-.35*vein)*(1.-.55*mid);
        alb*=1.-.22*vein;alb=mix(alb,vec3(.095,.080,.036),mid*.6);
        float film=smoothstep(.30,.75,dirt*.55+mott*.35+.30*age+.10*abs(up));alb=mix(alb,vec3(.092,.074,.045)*mix(.7,1.2,dirt),film*.72);tr*=1.-.62*film;gl=.30*(1.-film);
      }else if(kd<1.5){float mid=smoothstep(.35,.10,abs(s));alb=mix(vec3(.040,.060,.018),vec3(.070,.052,.022),age)*mix(.8,1.2,mott);tr=mix(vec3(.070,.105,.018),vec3(.085,.058,.014),age)*(1.-.3*mid);
        float film=smoothstep(.35,.8,dirt*.6+age*.5+.15*t);alb=mix(alb,vec3(.085,.070,.042),film*.65);tr*=1.-.55*film;gl=.25;}
      else if(kd<2.5){alb=mix(vec3(.060,.050,.020),vec3(.075,.036,.020),sd);tr=alb*.3;}
      else if(kd<3.5){float young=smoothstep(.45,1.,vX.y);alb=mix(mix(vec3(.050,.050,.019),vec3(.064,.040,.018),age),vec3(.046,.080,.016),young*.8)*mix(.55,1.45,sd);tr=alb*mix(1.2,1.9,young);}
      else{alb=vec3(.060,.052,.026);tr=vec3(.075,.050,.020);}
      ${soft ? 'alpha=min(1.,vA.x*(kd>2.5&&kd<3.5?mix(3.4,1.25,t)*mix(.55,1.15,vX.y)*mix(.6,1.3,fract(sd*7.)):1.5));if(kd<2.5)alb*=.55;' : 'cov=vA.x;ao=mix(.55,1.,smoothstep(0.,.35,vX.y))*mix(.8,1.,.5+.5*up);'}` }))
  const add = (kind, H, spots, seeds = 1) => { for (let k = 0; k < seeds; k++) { const L = spots.filter((_, i) => i % seeds === k); if (!L.length) continue; const geo = weedGeo(r, H * mix(.9, 1.1, r()), kind); attr(geo, 'sd', 4, L.flatMap(() => [r(), r(), kind === 3 ? 2 : r(), kind === 2 ? 1 : 0])); g.add(instanced(geo, kind === 2 ? soft : m, L)) } }
  const patch = (cx, cz, R, n, y = 0) => Array.from({ length: n }, () => { const a = r() * 6.28, q = sqrt(r()) * R, x = cx + cos(a) * q, z = cz + sin(a) * q; return { p: [x, floorY(x, z) - .01 + y, z], r: [0, r() * 6.28, 0], s: .75 + .45 * r() } })
  add(0, 1.15, [...patch(-1.75, -2.25, .46, 8), ...patch(2.5, -4.1, .7, 6)], 4)
  add(0, .8, [...patch(-1.30, -1.85, .26, 4), ...patch(-2.7, -2.9, .6, 9), ...patch(1.9, -3.7, .5, 6), ...patch(-.2, -5.6, .9, 7)], 4)
  add(0, .5, [...patch(1.62, -1.52, .16, 3), ...patch(-1.0, -2.6, .3, 5)], 2)
  add(1, .75, [...patch(.35, -3.0, .5, 12), ...patch(-1.05, -3.3, .5, 11), ...patch(1.55, -2.6, .35, 9)], 4)
  add(1, .42, [...patch(-.55, -1.85, .3, 7), ...patch(.75, -1.7, .22, 5), ...patch(.1, -2.4, .4, 7)], 3)
  add(2, .42, [{ p: [-1.12, -.16, -2.3], r: [0, .5, .06] }, { p: [-1.85, -.12, -2.75], r: [.1, 1.6, -.05] }, { p: [2.05, -.20, -2.9], r: [0, -.4, -.10], s: 1.1 }, { p: [-.62, -.10, -2.75], r: [0, .9, .04] }, { p: [-2.6, -.24, -3.3], r: [0, .2, .10], s: 1.2 }], 2)
  { const ros = []; for (let i = 0; i < 64; i++) { const x = R3(r) * 1.7, z = -1.2 - 1.9 * r(); ros.push({ p: [x, floorY(x, z) - .003, z], r: [0, r() * 6, 0], s: mix(.7, 1.25, r()) }) } add(3, .058, ros, 3) }
  return g
}
const R3 = r => (r() - .5) * 2

// Eastern elliptio mussels, half buried, with the open end up.
function makeMussels(r) {
  const s = new T.SphereGeometry(1, 28, 18), p = s.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * .050 * (1 + .16 * y), y * .028 + .006 * x, z * .0165 * (1 - .25 * x) * (1 - .35 * max(0, y))) }
  s.computeVertexNormals()
  const spots = [[-.38, -1.62], [-.28, -1.75], [.52, -2.05], [.18, -1.98], [-.78, -2.2], [.95, -2.35], [-.1, -2.7], [.42, -2.62]].map(([x, z]) => ({ p: [x, floorY(x, z) + .012, z], r: [(r() - .5) * .4, r() * 6.28, .75 + .3 * r()], s: .8 + .4 * r() }))
  return onLayers(instanced(s, mat({ bulk: true, fd: bumpGLSL, f: `float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*980.+5.*fbm(vL*70.)),band=fbm(vec3(d*90.,2.,1.));alb=mix(vec3(.020,.016,.010),vec3(.050,.036,.018),band)*(1.+.10*ring);alb=mix(alb,vec3(.078,.060,.036),smoothstep(.42,.72,fbm(vW*46.)+.25*N.y)*.8);N=bump(N,vW,.00022*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));` }), spots), 0, 1)
}

// October: leaves from the shore float on the film and sink one by one.
function makeFloating(r) {
  const g = new T.Group()
  const m = mat({ solid: false, vd: waveGLSL + 'attribute vec4 sd;varying vec3 vT;', fd: 'varying vec3 vT;', v: `
      float on=step(sd.x,uFloat);vec3 o=M[3].xyz;vec3 l=P-o;
      if(sd.w<.5){ // afloat, pushed by the wind
        o.xz=mod(o.xz+uDrift*.16*(.7+.6*sd.y)+vec2(7.,6.4),vec2(14.,7.2))-vec2(7.,6.4);l*=smoothstep(.0,.5,min(o.z+6.4,.8-o.z));o.xz+=.03*vec2(sin(uTime*.23+sd.y*40.),cos(uTime*.19+sd.z*40.));vec3 w=wave(o.xz);
        P=o+l*vec3(1.,.35,1.)+vec3(0.,w.x-.004,0.);N=normalize(vec3(-w.y,1.,-w.z)+(N-vec3(0.,1.,0.))*.4);
      }else{ // sinking: it slides from side to side and turns
        float k=fract(uTime*.011+sd.y),a=uTime*(.8+.5*sd.z)+sd.x*30.,ca=cos(.75*sin(a)),sa=sin(.75*sin(a)),y=a*.35,cy=cos(y),sy=sin(y);
        l=vec3(l.x*cy-l.z*sy,l.y,l.x*sy+l.z*cy);l=vec3(l.x*ca-l.y*sa,l.x*sa+l.y*ca,l.z);N=vec3(-sa,ca,0.);
        o.y=-2.1*k;o.x+=.16*sin(a)+.25*k;P=o+l;on*=step(k,.93);
      }
      if(on<.5)P=vec3(0.,9.,0.);
      vT=sd.z<.34?vec3(.62,.10,.02):sd.z<.62?vec3(.72,.34,.03):sd.z<.84?vec3(.74,.55,.05):vec3(.30,.17,.05);vX=sd;`,
    f: `if(uMir==2.){gl_FragColor=vec4(.9);return;}
      float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9),sp=fbm(vec3(vL.xz*11.,vX.y*40.));
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;` })
  for (let k = 0; k < 3; k++) {
    const list = [], S = []
    for (let i = 0; i < 40; i++) { const sink = i > 33; list.push({ p: sink ? [(r() - .5) * 2.6, 0, -1.2 - 1.6 * r()] : [(r() - .5) * 14, 0, .4 - 6.4 * r()], r: [0, r() * 6.28, 0], s: .07 + .055 * r() }); S.push(sink ? .3 + .1 * r() : r() * .98 + .01, r(), r(), sink ? 1 : 0) }
    const geo = leafGeo(k); attr(geo, 'sd', 4, S); const a = instanced(geo, m, list, [0, 1, 2]); a.frustumCulled = false; g.add(a)
  }
  return g
}

export function makePond(gl) {
  const r = rng(20260724), g = new T.Group()
  g.add(makeFloor(gl), makeLeaves(r), makeWood(r), makeRocks(r), makeLilies(r), makeWeeds(r), makeMussels(r), makeFloating(r))
  return g
}
