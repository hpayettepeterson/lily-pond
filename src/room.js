import { V, clamp, ease, solid } from './actors.js'
const { sin, cos, max, min, hypot, sqrt } = Math

/* Room. Every animal sees the others and leaves them the room that fits both species. It turns
   away before it comes too near, and no animal swims through another one.
   For this, each body is a straight line from tail to head with a thickness. */
const T = 2.4 // so many seconds they look ahead
const SHAPE = { // rear end, front end, thickness in metres
  loon: o => o.under ? [-.30, .56, .085] : [-.30, .36, .10], beaver: () => [-.76, .37, .125], turtle: () => [-.08, .09, .06], frog: () => [-.12, .045, .034],
  bass: o => [-.42 * o.L, .42 * o.L, .115 * o.L], sunfish: o => [-.40 * o.L, .40 * o.L, .18 * o.L]
}
const RANK = { beaver: 9, loon: 6, bass: 4, turtle: 2.5, eel: 2.5, sunfish: 1.5, frog: 1 } // the lighter animal gives way
// The room in metres that the others leave to this animal
const LEAVE = { beaver: .60, loon: .95, turtle: .14, frog: .10, eel: .14, sunfish: .10 }
const respect = b => b.kind === 'bass' ? .05 + .55 * b.o.L : LEAVE[b.kind]
const want = (a, b) => a.kind === 'loon' ? (b.kind === 'beaver' ? 2.2 : .28) : a.kind === 'beaver' ? (b.kind === 'loon' ? 1.7 : .25) : respect(b)
// Young bass and white perch
const shoal = (f, b) => { const o = b.o, s = f.L < .10; if (b.kind === 'bass') { if (o.guards && f.near) return .06 + .12 * o.v; return ((s ? .09 : .13) + .26 * o.L + .32 * min(1.2, o.v)) * (o.m === 'stalk' ? .55 : 1) } return { loon: s ? .55 : .95, beaver: s ? .42 : .60, turtle: .13 + .12 * o.v, frog: .11 + .14 * o.v, eel: .12, sunfish: .10 }[b.kind] }

// The nearest points of two lines, the second one moved by w. "out" goes from the second to the first.
function closest(p, q, r, s, w, k, out) {
  const ax = q.x - p.x, ay = q.y - p.y, az = q.z - p.z, bx = s.x - r.x, by = s.y - r.y, bz = s.z - r.z, x = p.x - r.x - w.x * k, y = p.y - r.y - w.y * k, z = p.z - r.z - w.z * k
  const a = ax * ax + ay * ay + az * az, e = bx * bx + by * by + bz * bz, f = bx * x + by * y + bz * z, c = ax * x + ay * y + az * z, b = ax * bx + ay * by + az * bz, den = a * e - b * b
  let u = den > 1e-9 ? clamp((b * f - c * e) / den, 0, 1) : .5, v = (b * u + f) / e; if (v < 0) { v = 0; u = clamp(-c / a, 0, 1) } else if (v > 1) { v = 1; u = clamp((b - c) / a, 0, 1) }
  out.set(x + ax * u - bx * v, y + ay * u - by * v, z + az * u - bz * v); return out.length()
}

export function makeRoom() {
  const all = [], n = V(), m = V(), s = V(), w = V(), G = []
  const add = (o, kind) => { const parts = kind === 'eel' ? 3 : 1; o.heed = V(); all.push(o.body = { o, kind, i: all.length, here: false, ends: Array.from({ length: parts + 1 }, () => V()), r: .02, h: V(1, 0, 0), vel: V(), sum: V() }); G.push([]) }
  const measure = (a, b, k, out) => { // the free space between two bodies, now or k seconds later
    let best = 99; for (let i = 1; i < a.ends.length; i++) for (let j = 1; j < b.ends.length; j++) { const d = closest(a.ends[i - 1], a.ends[i], b.ends[j - 1], b.ends[j], w, k, m); if (d < best) { best = d; out.copy(m) } }
    return best - a.r - b.r
  }
  const floats = b => b.o.pos.y > -.10
  function avoid(a, b, way, gap, when, sign) {
    const o = a.o, room = want(a, b); if (gap >= room || o.prey === b.o || o.foe === b.o && o.m === 'charge') return
    if (o.dir && a.kind !== 'eel' && b.o.v > .5 && gap < .15 && when < .7 && !(o.alarm > 0) && RANK[b.kind] > RANK[a.kind]) o.flee(b.o.pos, .6) // too late for a calm turn
    s.copy(way).multiplyScalar(sign); const u = clamp(1 - gap / room, 0, 1.2) * (1 - .5 * when / T)
    if (o.v > .04) { const on = s.dot(a.h); if (on < 0) s.addScaledVector(a.h, -.8 * on); if (s.length() < .3) s.add(m.set(-a.h.z, 0, a.h.x).multiplyScalar(.5)) } // it turns to the side and does not stop; when two meet head on, both turn right
    if (floats(a)) s.y = 0; const l = s.length(); if (l > 1e-4) a.sum.addScaledVector(s, u / l)
  }
  const R = {
    all, add,
    gap: (o, p) => o.body.here && p.body.here ? G[min(o.body.i, p.body.i)][max(o.body.i, p.body.i)] ?? 99 : 99,
    // No other animal is near this place
    free: (x, y, z, r, but) => all.every(b => !b.here || b.o === but || hypot(b.o.pos.x - x, b.o.pos.y - y, b.o.pos.z - z) > r),
    // The nearest of these animals
    who(o, kinds, reach) { let best = null, d = reach; for (const b of all) if (b.here && b.o !== o && kinds.includes(b.kind)) { const g = R.gap(o, b.o); if (g < d) { d = g; best = b.o } } return best },
    // The way to go, bent so that it leads past the others and past the trunk and the rocks
    steer(o, yaw, pit, k = 1.9, ahead = 0) { const q = m.copy(o.heed).multiplyScalar(k); if (ahead) q.addScaledVector(solid(s.copy(o.pos).addScaledVector(o.body.h, ahead), .20, n, -9), 5); if (q.lengthSq() < .01) return [yaw, pit]; const x = cos(yaw) * cos(pit) + q.x, y = sin(pit) + q.y, z = -sin(yaw) * cos(pit) + q.z; return [Math.atan2(-z, x), floats(o.body) ? pit : clamp(Math.atan2(y, hypot(x, z)), -1.1, .9)] },
    step(dt) {
      for (const b of all) {
        const o = b.o; b.here = !o.hidden && o.m !== 'away' && o.m !== 'out'; b.sum.set(0, 0, 0); if (!b.here) { o.heed.set(0, 0, 0); continue }
        b.h.set(cos(o.yaw) * cos(o.pitch), sin(o.pitch), -sin(o.yaw) * cos(o.pitch)); b.vel.copy(b.h).multiplyScalar(o.v || 0)
        if (b.kind === 'eel') { for (let i = 0; i < 4; i++) b.ends[i].copy(o.trail[i * 38] || o.pos); b.r = .02 } else { const [back, front, r] = SHAPE[b.kind](o); b.ends[0].copy(o.pos).addScaledVector(b.h, back); b.ends[1].copy(o.pos).addScaledVector(b.h, front); b.r = r }
      }
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j]; G[i][j] = 99; if (!a.here || !b.here) continue
        const x = b.o.pos.x - a.o.pos.x, y = b.o.pos.y - a.o.pos.y, z = b.o.pos.z - a.o.pos.z; if (x * x + y * y + z * z > 25) continue
        w.copy(b.vel).sub(a.vel); const q = w.lengthSq(), when = q > 1e-4 ? clamp(-(x * w.x + y * w.y + z * w.z) / q, 0, T) : 0, now = G[i][j] = measure(a, b, 0, n)
        if (now < 0) { // they touch: the lighter one is moved aside
          const l = n.length() || 1, ra = a.o.still ? 99 : RANK[a.kind], rb = b.o.still ? 99 : RANK[b.kind], k = -now * min(1, dt * 9) / l; if (a.o.m !== 'hooked') a.o.pos.addScaledVector(n, k * rb / (ra + rb)); if (b.o.m !== 'hooked') b.o.pos.addScaledVector(n, -k * ra / (ra + rb))
        }
        const then = when > .05 ? measure(a, b, when, n) : now; n.normalize(); avoid(a, b, n, then, when, 1); avoid(b, a, n, then, when, -1)
      }
      for (const b of all) if (b.here) b.o.heed.lerp(b.sum.clampLength(0, 1.4), ease(dt, .14))
    },
    // Large animals near a group of small fish
    around: (p, r) => all.filter(b => b.here && b.o.pos.distanceTo(p) < r + (b.kind === 'beaver' || b.kind === 'loon' ? .8 : .3)),
    // The group opens in front of a large animal and closes behind it.
    part(f, near, dt) {
      let hurry = 0
      for (const b of near) {
        const o = b.o; if (o.prey === f && o.m !== 'stalk') continue
        let d = 99; for (let i = 1; i < b.ends.length; i++) { const p = b.ends[i - 1], q = b.ends[i], x = q.x - p.x, y = q.y - p.y, z = q.z - p.z, k = clamp(((f.pos.x - p.x) * x + (f.pos.y - p.y) * y + (f.pos.z - p.z) * z) / (x * x + y * y + z * z), 0, 1); m.set(f.pos.x - p.x - x * k, f.pos.y - p.y - y * k, f.pos.z - p.z - z * k); const e = m.length(); if (e < d) { d = e; n.copy(m) } }
        n.divideScalar(max(d, .001)); const gap = d - b.r - f.L * .13, room = shoal(f, b); if (gap > room) continue
        if (gap < 0) f.pos.addScaledVector(n, min(1.6 * dt, -gap * min(1, dt * 24)))
        const u = 1 - max(0, gap) / room, on = n.dot(b.h); if (on > 0) { n.addScaledVector(b.h, -.7 * on).normalize() } // to the side of its way
        f.dir.addScaledVector(n, 2.8 * u); hurry = max(hurry, u * (.5 + min(1.4, o.v) * 1.6))
        if (o.v > .8 && gap < room * .75 && !(f.alarm > 0)) f.flee(m.copy(f.pos).sub(n), .6)
      }
      return hurry
    }
  }
  return R
}
