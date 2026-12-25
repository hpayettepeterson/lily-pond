import * as T from 'three'
const { sin, cos, PI, abs, sign, max, min, pow, sqrt } = Math

// Outlines per species as a share of total length, from the snout (0) to the tip of the tail (1).
// Values follow published proportions and side views of each species.
const P = s => s.trim().split(/\s+/).map(q => q.split(':').map(Number))
export const SPEC = {
  bass: { // Micropterus nigricans, northern largemouth
    top: P('0:0 .03:.022 .07:.041 .12:.060 .18:.083 .25:.106 .32:.122 .4:.128 .5:.121 .6:.099 .7:.069 .78:.052 .83:.049 .88:.054'),
    bot: P('0:-.022 .03:-.054 .07:-.074 .12:-.089 .18:-.103 .25:-.115 .35:-.126 .45:-.121 .55:-.104 .65:-.078 .75:-.054 .81:-.047 .88:-.052'),
    wid: P('0:.020 .03:.040 .07:.053 .12:.062 .18:.071 .25:.077 .35:.076 .5:.064 .6:.049 .7:.032 .8:.017 .88:.0025'),
    eye: [.098, .021, .0155], mouth: [.132, -.046, -.006], op: .272,
    fins: [['d1', .33, .52, [.030, .054, .058, .054, .046, .034, .022], 10], ['d2', .525, .715, [.056, .083, .086, .078, .060, .036], 0], ['an', .585, .715, [.036, .066, .074, .066, .040], 0]],
    tail: [.845, .118, .022, .05], pel: [.305, -.112, .024, .100, .046], pec: [.292, -.018, .062, .112, .062]
  },
  wperch: { // Morone americana
    top: P('0:0 .03:.021 .08:.047 .14:.078 .2:.109 .27:.137 .34:.149 .42:.145 .52:.121 .62:.091 .7:.063 .76:.049 .81:.046 .87:.052'),
    bot: P('0:-.014 .03:-.034 .08:-.058 .14:-.080 .2:-.098 .28:-.115 .36:-.122 .46:-.118 .55:-.100 .63:-.075 .7:-.055 .76:-.046 .81:-.044 .87:-.050'),
    wid: P('0:.009 .03:.023 .08:.038 .15:.050 .25:.058 .38:.057 .5:.047 .62:.033 .72:.020 .8:.012 .87:.002'),
    eye: [.076, .020, .0165], mouth: [.064, -.025, -.005], op: .238,
    fins: [['d1', .272, .468, [.045, .092, .115, .108, .090, .062, .030], 9], ['d2', .478, .668, [.088, .094, .080, .062, .046, .036], 0], ['an', .565, .69, [.050, .088, .080, .058, .040], 0]],
    tail: [.835, .125, .058, .03], pel: [.278, -.110, .020, .118, .040], pec: [.250, -.034, .048, .140, .046]
  },
  sunfish: { // Lepomis gibbosus, pumpkinseed
    top: P('0:0 .03:.034 .07:.068 .12:.106 .18:.147 .26:.187 .35:.205 .45:.199 .55:.167 .64:.120 .72:.075 .78:.058 .82:.058 .88:.064'),
    bot: P('0:-.016 .03:-.046 .07:-.078 .12:-.110 .18:-.140 .27:-.170 .37:-.182 .48:-.172 .57:-.140 .65:-.100 .72:-.066 .78:-.054 .82:-.054 .88:-.060'),
    wid: P('0:.010 .03:.027 .08:.044 .15:.056 .28:.064 .42:.057 .55:.041 .68:.024 .78:.013 .88:.002'),
    eye: [.096, .026, .0205], mouth: [.056, -.020, -.005], op: .262,
    fins: [['d1', .29, .495, [.052, .078, .086, .088, .086, .084, .084], 10], ['d2', .497, .685, [.092, .118, .126, .112, .078, .044], 0], ['an', .545, .69, [.066, .104, .116, .100, .056], 0]],
    tail: [.845, .124, .028, .05], pel: [.312, -.172, .022, .146, .048], pec: [.288, -.036, .058, .200, .056]
  }
}

// Monotone cubic interpolation, so that outlines stay smooth without overshoot.
export function curve(pts) {
  const n = pts.length, d = [], m = []
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]))
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]))
  return x => {
    if (x <= pts[0][0]) return pts[0][1]; if (x >= pts[n - 1][0]) return pts[n - 1][1]
    let i = 0; while (x > pts[i + 1][0]) i++
    const h = pts[i + 1][0] - pts[i][0], t = (x - pts[i][0]) / h, u = t * t, w = u * t
    return (2 * w - 3 * u + 1) * pts[i][1] + (w - 2 * u + t) * h * m[i] + (3 * u - 2 * w) * pts[i + 1][1] + (w - u) * h * m[i + 1]
  }
}
const lin = (a, t) => { const x = max(0, min(1, t)) * (a.length - 1), i = min(a.length - 2, x | 0); return a[i] + (a[i + 1] - a[i]) * (x - i) }
export const PIVOT = .40 // local x = PIVOT - s, so the fish turns about its centre of mass

export function buildFish(sp, detail = 1) {
  const S = SPEC[sp], top = curve(S.top), bot = curve(S.bot), wid = curve(S.wid), [hs, hy, my] = S.mouth
  const end = S.top.at(-1)[0], mouthY = s => my + (hy - my) * pow(min(1, s / hs), 1.15)
  const mk = () => ({ p: [], n: [], uv: [], d: [], h: [], i: [] })
  // d = part, s, ray or radius, across. h = hinge x y z.
  const put = (g, x, y, z, u, v, part, ray, ac, hx = 0, hyy = 0, hz = 0) => { g.p.push(PIVOT - x, y, z); g.uv.push(u, v); g.d.push(part, x, ray, ac); g.h.push(PIVOT - hx, hyy, hz) }
  const body = mk(), fins = mk()
  const ringN = max(16, Math.round(40 * detail)), sect = (g, S0, tp, bt, w, part, yc, hollow = 0) => {
    for (let j = 0; j < ringN; j++) {
      const a = j / ringN * 2 * PI, c = cos(a), sn = sin(a), e = .92
      const y = c > 0 ? yc + (tp - yc) * pow(c, e) : yc - (yc - bt) * pow(-c, e)
      let z = w * sign(sn) * pow(abs(sn), e), yy = y
      if (hollow && c * hollow > 0) yy = yc + (y - yc) * .25 - hollow * .55 * (tp - bt) * (1 - (z / w) ** 2) * (abs(c)) // concave mouth
      put(g, S0, yy, z, S0, 1 - abs(a / PI - 1), hollow && c * hollow > .25 ? 3 : part, 0, 0, hs, hy, 0)
    }
  }
  const skinRings = (g, start, n) => { for (let i = 0; i < n - 1; i++) for (let j = 0; j < ringN; j++) { const a = start + i * ringN + j, b = start + i * ringN + (j + 1) % ringN; g.i.push(a, a + ringN, b, b, a + ringN, b + ringN) } }
  // Trunk and upper head. In front of the jaw hinge the lower edge follows the mouth.
  const N = Math.round(104 * detail), st = []
  for (let i = 0; i <= N; i++) { const t = i / N; st.push(end * (t * .55 + .45 * t * t)) }
  st[0] = .0005
  const start = 0
  for (const s of st) {
    const k = max(0, min(1, (s - hs) / .02)), front = s < hs, tp = top(s), full = bot(s), bt = front ? mouthY(s) - .002 : mouthY(hs) + (full - mouthY(hs)) * sqrt(k)
    const nose = sqrt(min(1, s / .018 + .02)), w = wid(s) * (front ? 1 : 1) * (.35 + .65 * nose), mid = front ? bt + (tp - bt) * .22 : (tp + bt) / 2 * (.35 + .65 * k) + (bt + (tp - bt) * .22) * .65 * (1 - k)
    // The gill cover stands a little proud of the shoulder.
    const lift = 1 + .045 * max(0, 1 - abs((s - S.op + .035) / .06))
    sect(body, s, front ? bt + (tp - bt) * (.55 + .45 * nose) : tp, bt, w * lift, 0, mid)
  }
  skinRings(body, start, st.length)
  body.p.push(PIVOT + .0006, (top(0) + my) / 2, 0); body.uv.push(0, .4); body.d.push(0, 0, 0, 0); body.h.push(PIVOT - hs, hy, 0)
  { const c = body.p.length / 3 - 1; for (let j = 0; j < ringN; j++) body.i.push(c, j, (j + 1) % ringN) }
  // Lower jaw, hinged at the corner of the mouth.
  const J = Math.round(20 * detail), js = body.p.length / 3, chin = -.006
  for (let i = 0; i <= J; i++) {
    const t = i / J, s = chin + (hs + .035 - chin) * t, u = max(0, s), nose = sqrt(min(1, t * 5 + .03)), tp = mouthY(u) - .001 - .010 * max(0, t - .72), bt = bot(u) * (1 - .04 * t), yy = tp + (bt - tp) * (.35 + .65 * nose)
    sect(body, s, tp, yy, wid(max(.006, u)) * .97 * (.3 + .7 * nose) * (1 - .12 * t), 1, tp - (tp - yy) * .18, 1)
  }
  skinRings(body, js, J + 1)
  { const c = body.p.length / 3; put(body, chin - .001, my - .008, 0, 0, .9, 1, 0, 0, hs, hy, 0); for (let j = 0; j < ringN; j++) body.i.push(c, js + j, js + (j + 1) % ringN) }
  // Eyes
  const [es, ey, er] = S.eye, tpE = top(es), btE = es < hs ? mouthY(es) : bot(es), mid = es < hs ? btE + (tpE - btE) * .22 : (tpE + btE) / 2, cy = pow(max(0, (ey - mid) / (tpE - mid)), 1 / .92), ez = wid(es) * pow(sqrt(max(0, 1 - cy * cy)), .92)
  for (const sd of [-1, 1]) {
    const b = body.p.length / 3, A = Math.round(20 * detail), R = 7
    for (let i = 0; i <= R; i++) for (let j = 0; j <= A; j++) { const f = i / R * 1.45, a = j / A * 2 * PI, q = sin(f) * er; put(body, es + cos(a) * q, ey + sin(a) * q, sd * (ez - er * .42 + cos(f) * er * .72), 0, 0, 2, i / R, a) }
    for (let i = 0; i < R; i++) for (let j = 0; j < A; j++) { const a = b + i * (A + 1) + j, c = a + A + 1; sd < 0 ? body.i.push(a, a + 1, c, a + 1, c + 1, c) : body.i.push(a, c, a + 1, a + 1, c, c + 1) }
  }
  // Fins. Base sits inside the body so that no gap opens when it bends.
  const fin = (part, na, nr, f, hinge) => {
    const b = fins.p.length / 3
    for (let i = 0; i <= na; i++) for (let j = 0; j <= nr; j++) { const a = i / na, r = j / nr, [x, y, z] = f(a, r), h = hinge ? hinge(a) : [f(a, 0)[0], f(a, 0)[1], 0]; put(fins, x, y, z, a, r, part, r, a, ...h) }
    for (let i = 0; i < na; i++) for (let j = 0; j < nr; j++) { const a = b + i * (nr + 1) + j, c = a + nr + 1; fins.i.push(a, c, a + 1, a + 1, c, c + 1) }
  }
  const dn = detail > .7 ? 1 : .5
  for (const [name, s0, s1, H, spines] of S.fins) {
    const low = name === 'an', edge = low ? bot : top, sg = low ? -1 : 1, sweep = low ? .55 : spines ? .28 : .55
    fin({ d1: 4, d2: 5, an: 7 }[name], spines ? spines * 6 : Math.round(26 * dn), Math.round(8 * dn), (a, r) => {
      const s = s0 + (s1 - s0) * a; let h = lin(H, a)
      if (spines) { const k = abs(a * spines - Math.round(a * spines)) * 2; h *= 1 - .20 * pow(k, 1.4) }
      else h *= pow(max(0, 1 - pow(abs(a * 2 - 1), 9)), .5) * .5 + .5
      const base = edge(s) - sg * .010
      return [s + r * h * sweep * (.6 + .55 * a), base + sg * r * (h + .010), 0]
    })
  }
  { // Tail: rays fan out from the peduncle
    const [s0, span, fork, round] = S.tail, hT = top(s0), hB = bot(s0)
    fin(6, Math.round(36 * dn), Math.round(12 * dn), (a, r) => {
      const k = a * 2 - 1, y0 = (hT + hB) / 2 + (hT - hB) / 2 * k * .92
      const s1 = 1 - fork * (1 - pow(abs(k), 1.5)) - round * pow(abs(k), 7), y1 = span * sign(k) * pow(abs(k), .92)
      const f = pow(r, .85); return [s0 - .012 + (s1 - s0 + .012) * r, y0 + (y1 - y0) * (f * .75 + .25 * r * r), 0]
    }, a => [s0, 0, 0])
  }
  for (const sd of [-1, 1]) {
    const [ps, py, pz, pl, pw] = S.pel, [qs, qy, qz, ql, qw] = S.pec
    fin(8, Math.round(12 * dn), Math.round(8 * dn), (a, r) => { const L = pl * (1 - .45 * pow(a, 1.6)); return [ps + L * r, py + pw * (.10 + .55 * r) * -(a) * 1.0 + .002, sd * (pz + .010 * r)] }, () => [ps, py, sd * pz])
    fin(9, Math.round(14 * dn), Math.round(9 * dn), (a, r) => { const L = ql * (1 - .55 * pow(abs(a - .32) / .68, 2)), w = qw * (.24 + .76 * sin(min(1, r * .78 + .06) * PI * .62)); return [qs + L * r, qy + w * (.5 - a), sd * (qz + .002)] }, () => [qs, qy, sd * (qz - .004)])
  }
  const fini = g => { const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(g.p, 3)); b.setAttribute('uv', new T.Float32BufferAttribute(g.uv, 2)); b.setAttribute('aD', new T.Float32BufferAttribute(g.d, 4)); b.setAttribute('aH', new T.Float32BufferAttribute(g.h, 3)); b.setIndex(g.i); b.computeVertexNormals(); return b }
  // Profile for the skin painter: top, bottom, width, mouth line
  const prof = new Float32Array(512 * 4); for (let i = 0; i < 512; i++) { const s = i / 511 * end; prof.set([top(s), bot(s), wid(s), s < hs ? mouthY(s) : 9], i * 4) }
  const tex = new T.DataTexture(prof, 512, 1, T.RGBAFormat, T.FloatType); tex.needsUpdate = true
  return { body: fini(body), fins: fini(fins), prof: tex, end, spec: S }
}
