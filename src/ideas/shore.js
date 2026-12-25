import * as T from 'three'
import { rng } from '../water.js'
const { sin, cos, PI, max, min, abs, sqrt, floor, ceil, hypot } = Math

// The far shore, painted once: pines, spruces, hemlocks, maples and birches behind a line of rocks and bushes.
// Red: brightness. Green: 1 for leaves that fall in autumn, .5 for bark and twigs, 0 for needles and rock. Blue: a tone for each tree. Alpha: cover.
// Two pictures come out of it: "full" with all leaves and "bare" with the same trees in winter.
export function paintShore(W = 4096, H = 512, seed = 5) {
  const r = rng(seed), A = new Float32Array(W * H * 4), B = new Float32Array(W * H * 4), R = (a, b) => a + (b - a) * r()
  for (let i = 0; i < A.length; i += 4) { A[i] = B[i] = .26; A[i + 2] = B[i + 2] = .5 }
  const G = H - 34 // the water line of the shore
  const over = (D, i, a, l, k, t) => { const o = a + D[i + 3] * (1 - a), q = a / o; D[i] += (l - D[i]) * q; D[i + 1] += (k - D[i + 1]) * q; D[i + 2] += (t - D[i + 2]) * q; D[i + 3] = o }
  const put = (x, y, a, l, k, t) => { if (y < 0 || y >= H) return; const i = ((H - 1 - y) * W + (x % W + W) % W) * 4; over(A, i, a, l, k, t); if (k !== 1) over(B, i, a, l, k, t) }
  const blob = (px, py, s, l, k, t, q = .75) => { // a small soft ellipse
    l = max(0, min(1, l)); const a = R(-.5, .5), ca = cos(a), sa = sin(a), sx = s * R(.8, 1.15), sy = max(.5, s * q * R(.8, 1.15)), m = s + 1
    for (let y = floor(py - m); y <= py + m; y++) for (let x = floor(px - m); x <= px + m; x++) { const dx = x + .5 - px, dy = y + .5 - py, u = (dx * ca + dy * sa) / sx, v = (dy * ca - dx * sa) / sy, d = (1 - sqrt(u * u + v * v)) * min(sx, sy) + .5; if (d > 0) put(x, y, min(1, d), l, k, t) }
  }
  const seg = (x0, y0, x1, y1, w, l, k, t) => { // a branch
    const dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1, h = w / 2, m = h + 1, a = min(1, w) // thin twigs are faint, not wide
    for (let y = floor(min(y0, y1) - m); y <= max(y0, y1) + m; y++) for (let x = floor(min(x0, x1) - m); x <= max(x0, x1) + m; x++) { const px = x + .5 - x0, py = y + .5 - y0, f = max(0, min(1, (px * dx + py * dy) / L)), d = max(h, .5) + .5 - hypot(px - dx * f, py - dy * f); if (d > 0) put(x, y, min(1, d) * a, l, k, t) }
  }
  function needles(cx, base, h, kind, t, dim) { // kind 0 spruce, 1 white pine, 2 hemlock
    const lean = R(-.025, .025), top = base - h, wide = h * [R(.13, .18), R(.20, .27), R(.20, .25)][kind], at = y => cx + lean * (base - y) + (kind === 1 ? sin((base - y) / h * 5 + t * 9) * h * .006 : 0)
    seg(cx, base, at(top + h * .5), top + h * .5, max(1.3, h * .017), .30 * dim, .5, t); seg(at(top + h * .5), top + h * .5, at(top), top + h * .03, max(.8, h * .008), .30 * dim, .5, t)
    const from = [.05, R(.24, .40), .08][kind]
    // White pine: open layers of level branches with soft plumes that turn up at the end. Spruce and hemlock: dense, with hanging tips.
    if (kind === 1) for (let y = base - h * from; y > top + h * .015;) {
      const q = (y - top) / (h * (1 - from)), px = at(y), p = min(1, .16 + 1.25 * q) * (q > .8 ? 1 - (q - .8) * 1.6 : 1)
      for (const s of [-1, 1]) { if (r() < .13 * q + .03) continue
        const L = wide * p * R(.55, 1.18), up = R(.02, .20) + .30 * (1 - q), n = max(5, floor(L / .85))
        for (let j = 0; j < n; j++) { const f = r() ** .8, bx = px + s * L * f, by = y - L * up * f * f - R(-.6, 1) * (1.2 + 3.4 * sin(f * PI * .85)), l = (.16 + .20 * f + .16 * (1 - q) + (s < 0 ? .10 : 0) + .12 * (r() - .35)) * dim; blob(bx, by, R(1.2, 2.7), l, 0, t, .62) }
        if (r() < .5) seg(px, y, px + s * L * .55, y - L * up * .3, .8, .20 * dim, .5, t)
      }
      y -= h * R(.026, .058) * (.55 + .6 * q)
    }
    else for (let y = base - h * from; y > top;) {
      const q = (y - top) / (h * (1 - from)), px = at(y), p = q ** .88 * R(.74, 1.10) + .02
      for (const s of [-1, 1]) { const L = max(1.4, wide * p * R(.72, 1.14)), drop = kind ? R(.08, .26) : R(.14, .36), n = max(3, floor(L / 1.25)); for (let j = 0; j < n; j++) { const f = r() ** .62, bx = px + s * L * f, by = y + L * f * drop + R(-1.6, 1.8), l = (.12 + .22 * f + .10 * (1 - q) + (s < 0 ? .09 : 0) + .15 * (r() - .4)) * dim; blob(bx, by, R(1.0, 2.1), l, 0, t, .7) } }
      y -= R(1.7, 3.4)
    }
    for (let k = 0; k < 5; k++) blob(at(top) + R(-.6, .6), top + k * 1.6, .8 + .22 * k, .36 * dim, 0, t, 1.5)
  }
  function broad(cx, base, h, t, dim, white) { // a maple or a birch: first the branches, then the crown over them
    const top = base - h, w = h * R(.24, .34), stem = base - h * R(.22, .34), l0 = white ? .82 * dim : .40 * dim
    const twig = (px, py, a, L, k) => { const ex = px + cos(a) * L, ey = py + sin(a) * L, mx = px + cos(a) * L * .5 + R(-1.4, 1.4), my = py + sin(a) * L * .5 + R(-.8, .8), l = (white ? k > 1.25 ? l0 : k > .8 ? .50 * dim : .33 * dim : l0 * (k < 1 ? .86 : 1)) * R(.85, 1.12); seg(px, py, mx, my, k, l, .5, t); seg(mx, my, ex, ey, k * .85, l, .5, t); if (L > 3.4) { const n = r() < .5 ? 3 : 2; for (let i = 0; i < n; i++) twig(ex, ey, a + R(-.62, .62), L * R(.58, .82), k * .64) } }
    const fx = cx + R(-2, 2); seg(cx, base, fx, stem, max(1.6, h * .022), l0, .5, t); for (let i = 0; i < 3; i++) twig(fx, stem + R(-3, 6), -PI / 2 + (i - 1) * .42 + R(-.15, .15), h * R(.145, .19), h * .013)
    const lobes = Array.from({ length: 19 }, () => { const a = R(0, 6.28), q = sqrt(r()); return [cx + cos(a) * q * w * .72, top + h * .36 + sin(a) * q * h * .30, w * R(.28, .46)] }).sort((a, b) => b[1] - a[1])
    for (const [lx, ly, lr] of lobes) for (let i = 0, n = floor(lr * lr * .26) + 12; i < n; i++) { const a = R(0, 6.28), q = sqrt(r()), dx = cos(a) * q, dy = sin(a) * q, l = (.30 - .34 * dy - .16 * dx + .10 * (1 - (ly - top) / h)) * dim * R(.62, 1.30); blob(lx + dx * lr, ly + dy * lr * .82, R(1.3, 2.5), max(.05, l), 1, t, .85) }
  }
  // three rows of trees: the one behind is higher and paler
  for (const [dim, n, lo, hi, up] of [[.74, 150, 170, 330, 14], [.92, 130, 130, 300, 6], [1.08, 105, 70, 215, 0]]) {
    const trees = Array.from({ length: n }, (_, i) => { const px = (i + R(0, .9)) / n * W, zone = sin(px / W * 2 * PI * 3 + 1) + .7 * sin(px / W * 2 * PI * 7 + 4) + R(-.9, .9); return { px, zone, h: R(lo, hi) * (.86 + .16 * sin(px / W * 2 * PI * 5 + 2)), t: R(.12, 1), k: r() } }).sort((a, b) => a.k - b.k)
    // the dark inside of the forest, higher where the trees are higher
    for (let x = 0; x < W; x++) for (let y = floor(G - lo * .24 - 3 * r()); y < G + 4; y++) put(x, y, 1, .10 * dim * R(.8, 1.2), 0, .5)
    for (const { px, zone, h } of trees) { const soft = zone > .45; for (let j = 0; j < 46; j++) { const q = r(), wide = h * (soft ? .22 : .17) * (1.05 - .75 * q); blob(px + R(-1, 1) * wide, G - up - h * (.05 + (soft ? .30 : .60) * q), h * R(.022, .040), R(.085, .15) * dim, 0, .5, .8) } }
    for (const { px, zone, h, t } of trees) zone > .75 ? broad(px, G - up, h * .78, t, dim, false) : zone > .45 ? broad(px, G - up, h * .72, t, dim, r() < .6) : needles(px, G - up, h * (zone < -.8 ? 1.12 : 1), zone < -.8 ? 1 : zone < -.1 ? 0 : 2, t, dim)
  }
  // bushes, then rocks at the water
  for (let i = 0; i < 520; i++) { const px = R(0, W), s = R(6, 17), t = R(.12, 1), k = r() < .7 ? 1 : 0; for (let j = 0; j < 26; j++) { const a = R(PI, 2 * PI), q = sqrt(r()); blob(px + cos(a) * q * s * 1.5, G + 3 + sin(a) * q * s, R(1.4, 2.8), (.20 - .34 * sin(a) * q) * R(.65, 1.3), k, t, .8) } }
  for (let i = 0; i < 260; i++) { const px = R(0, W), s = R(3, 13) * (r() < .12 ? 1.7 : 1), l = R(.40, .74), w = s * 1.35, h = s * .62; for (let y = floor(G + 5 - h); y < G + 5; y++) for (let x = floor(px - w); x <= px + w; x++) { const u = (x + .5 - px) / w, v = (y + .5 - G - 5) / h, d = (1 - sqrt(u * u + v * v)) * h + .5; if (d > 0) put(x, y, min(1, d), l * (v < -.55 - .25 * u ? 1 : .60) * R(.92, 1.08), 0, .02) } }
  // no sky between the trunks: dark forest under everything in the lower part of the trees
  for (const D of [A, B]) { const top = new Float32Array(W); for (let x = 0; x < W; x++) { let y = 0; while (y < G && D[((H - 1 - y) * W + x) * 4 + 3] < .55) y++; top[x] = G - y }
    for (let x = 0; x < W; x++) { let m = 0; for (let j = -14; j <= 14; j += 2) m += top[(x + j + W) % W] / 15; const h = m * (.56 + .16 * r()); for (let y = floor(G - h); y < G + 5; y++) { const i = ((H - 1 - y) * W + x) * 4, a = D[i + 3], e = (1 - a) * min(1, (y - G + h) / 5); if (e > .004) { const q = e / (a + e); D[i] += (.10 - D[i]) * q; D[i + 1] += (0 - D[i + 1]) * q; D[i + 2] += (.5 - D[i + 2]) * q; D[i + 3] = a + e } } } }
  const pack = D => { const u = new Uint8Array(W * H * 4); for (let i = 0; i < u.length; i++) u[i] = max(0, min(255, D[i] * 255 + .5)); const t = new T.DataTexture(u, W, H, T.RGBAFormat); t.wrapS = T.RepeatWrapping; t.wrapT = T.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 4; t.colorSpace = T.NoColorSpace; t.needsUpdate = true; return t }
  return { full: pack(A), bare: pack(B), line: 1 - (G + 5) / H, aspect: W / H }
}
