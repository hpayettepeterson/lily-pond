import * as T from 'three'
import { U } from './water.js'
import { buildFish } from './fishgeo.js'
import { fishMaterials } from './fishskin.js'
import { V, R, clamp, ss, pick, Puffs, floorY, rippleAt } from './actors.js'
import { Fish, Bass, Father, School, Sunfish, roam } from './fish.js'
import { makeCreatures } from './creatures.js'
import { makeRoom } from './room.js'
const { sin, cos, PI, hypot, max, min, tan, abs } = Math

export class Shoal { // instanced fish of one species
  constructor(gl, sp, n, detail = 1, look = sp, L = .3) {
    const f = buildFish(sp, detail), m = fishMaterials(gl, look, f); m.body.uniforms.uLen.value = L
    this.n = n; this.A = [4, 4, 4].map(k => new T.InstancedBufferAttribute(new Float32Array(n * k), k).setUsage(T.DynamicDrawUsage))
    this.group = new T.Group(); this.meshes = [f.body, f.fins].map((g, i) => {
      ['iA', 'iB', 'iC'].forEach((k, j) => g.setAttribute(k, this.A[j]))
      const q = new T.InstancedMesh(g, i ? m.fins : m.body, n); q.frustumCulled = false; q.renderOrder = i ? 5 : 0; q.layers.enable(1); if (i) q.instanceMatrix = this.im; else this.im = q.instanceMatrix; this.group.add(q); return q
    })
    this.im.setUsage(T.DynamicDrawUsage); this.mats = m
  }
  set(i, m, a, b, c) { this.meshes[0].setMatrixAt(i, m); this.A[0].setXYZW(i, ...a); this.A[1].setXYZW(i, ...b); this.A[2].setXYZW(i, ...c) }
  flush() { this.im.needsUpdate = true; for (const a of this.A) a.needsUpdate = true }
}

function modelView(scene, gl, q, sp) {
  const s = new Shoal(gl, sp === 'fry' ? 'bass' : sp, 1, 1, sp), o = new T.Object3D(), L = +(q.get('len') || .5); s.mats.body.uniforms.uLen.value = L; scene.add(s.group)
  return { season() { }, weather() { }, names: [], here: () => true, call() { }, step(dt, t) {
    o.position.set(+(q.get('x') || 0), +(q.get('y') || -1.0), +(q.get('z') || -.62)); o.rotation.set(0, +(q.get('yaw') || 0), 0); o.scale.setScalar(L); o.updateMatrix()
    s.set(0, o.matrix, [t * 4, +(q.get('amp') || .3), +(q.get('bend') || 0), 0], [+(q.get('jaw') || 0), +(q.get('gill') || 0), t * 6, +(q.get('fin') || 1)], [.3, .8, +(q.get('pec') || .7), .5]); s.flush()
  } }
}

export function makeLife(scene, cam, q, gl) {
  if (q.get('model') && !q.get('model').startsWith('_')) return modelView(scene, gl, q, q.get('model'))
  const fx = new Puffs(); scene.add(fx)
  const bass = [new Bass(.47, 0), null, new Bass(.23, 2)]
  const W = { bass, fx, dark: 0, act: 1, gloom: 0, iced: false, here: {}, t: 0, edge: (z, m = .5) => abs(z) * tan(cam.fov * PI / 360) * cam.aspect + m }

  // White perch in the middle of the pond. They stay active all winter. Behind the glass of the Waterline view (W.close) they then pass nearer, where one can see them.
  W.perch = new School(16, i => new Fish({ L: R(.165, .235), pos: V(-4.5 + R(-.4, .4), -1.1 + R(-.2, .2), -3.2 + R(-.4, .4)), glide: true, turn: 2.4, tau: .18, breath: 1.4, stride: .68, tone: .3 + .5 * R() }), {
    sep: 1.05, spread: .55, speed: 1.35, feed: .035, align: 1.1,
    brain: roam(() => { const s = R() < .5 ? 1 : -1, near = R() < .45 ? -1.9 : -2.7, dy = W.perch.depth || 0; if (W.close && W.act < .4 && R() < .7) return [[s * -W.edge(-2.7, .5), -1.2, -2.7], [s * -.8, R(-1, -.75), -1.8], [s * .4, R(-.8, -.5), R(-1.5, -1.2)], [s * W.edge(-2.2, .9), -1, -2.2], [s * W.edge(-4, .8), -1.4, -4.4]]; return [[s * -W.edge(-3.4, .4), -1.0, -3.4], [s * -.9, R(-1.35, -.8), near - .3], [s * .6, R(-1.3, -.7), near], ...(R() < .4 ? [[s * 1.1, -1.1, -3.4], [s * -.5, -1.3, -3.2], [s * .8, -.9, -2.6]] : []), [s * W.edge(-3, .9), -1.1, -3.2], ...(R() < .35 ? [[s * W.edge(-4.2, .8), -1.4, -4.6]] : [])].map(([x, y, z]) => [x, y + dy, z]) })
  })
  // This summer's young bass. Three loose groups stay close to the lilies, the weed and the sunken trunk.
  const HOMES = [[[-1.0, -.50, -1.95], [-1.45, -.38, -2.3], [-.65, -.62, -1.7], [-1.9, -.6, -2.6], [-.3, -.45, -2.1]], [[1.5, -.55, -2.9], [1.05, -.75, -2.3], [.4, -.45, -2.4], [1.9, -.5, -2.6]], [[-.45, -1.25, -1.6], [-1.05, -1.15, -2.1], [.30, -1.38, -1.7], [-3.1, -1.25, -2.7], [-.2, -1.05, -2.3]]]
  const COLD = [[[-.35, -1.74, -2.5], [-.6, -1.76, -2.3]], [[.95, -1.70, -2.55], [1.15, -1.66, -2.7]]]
  const young = HOMES.map((H, k) => new School([42, 36, 90][k], () => Object.assign(new Fish({ L: k < 2 ? R(.030, .046) : R(.022, .030), pos: V(...H[0]).add(V(R(-.2, .2), R(-.1, .1), R(-.2, .2))), turn: 5, tau: .09, breath: 2.4, stride: .7, accel: .15, glide: true, top: .03 }), { near: true }), {
    sep: k < 2 ? 1.0 : .85, spread: k < 2 ? .24 : .17, speed: k < 2 ? 1.6 : 2.6, feed: .12, align: k < 2 ? .8 : .3, brain(dt, W, s) {
      if (!s.next || s.t > s.next) { s.next = s.t + (k < 2 ? R(12, 34) : R(28, 60)); s.to = V(...pick(s.deep && k < 2 ? COLD[k] : H)) }
      s.goal.lerp(t0.copy(s.to).add(V(.12 * sin(s.t * .4), .05 * sin(s.t * .3), .1 * cos(s.t * .35))), 1 - Math.exp(-dt * (s.panic > .3 ? 2 : k < 2 ? .22 : .10)))
    }
  }))
  const brood = W.brood = young[2]; W.young = young; bass[1] = W.father = new Father(.36, 1, brood)
  W.fry = { fish: young.flatMap(s => s.fish), scare: (p, r) => young.forEach(s => s.scare(p, r)), step: (dt, W) => young.forEach(s => s.step(dt, W)) }
  const t0 = V()
  W.sunfish = new Sunfish(.155)

  const sets = [[new Shoal(gl, 'bass', 3, 1, 'bass', .4), bass], [new Shoal(gl, 'wperch', 16, .75, 'wperch', .2), W.perch.fish], [new Shoal(gl, 'bass', 168, .32, 'fry', .04), W.fry.fish], [new Shoal(gl, 'sunfish', 1, 1, 'sunfish', .16), [W.sunfish]]]
  sets.forEach(([s]) => scene.add(s.group))

  W.prey = (f, reach, maxL = f.L * .34) => { let best, bd = reach; const h = f.heading(V()); for (const g of [...W.fry.fish, ...W.perch.fish, ...(W.extra || [])]) { if (g.hidden || g.L > maxL) continue; const d = g.pos.distanceTo(f.pos); if (d < bd && t0.copy(g.pos).sub(f.pos).dot(h) > d * .1) { bd = d; best = g } } return best }
  W.eat = g => { g.hidden = true; g.gone = R(60, 140); g.eaten?.() }
  W.scare = (p, r, src) => { W.fry.scare(p, r); if (!src || src.L > .3) W.perch.scare(p, r); if (!src) for (const b of [...bass, W.sunfish]) if (b.pos.distanceTo(p) < r * .75) b.flee(p, .7) }
  W.room = makeRoom()
  const C = makeCreatures(scene, W, q)
  for (const b of bass) W.room.add(b, 'bass')
  W.room.add(W.sunfish, 'sunfish'); for (const k of ['loon', 'beaver', 'turtle', 'frog', 'eel']) W.room.add(W[k], k)

  const big = [...bass]
  const all = () => sets.flatMap(s => s[1])
  // The pointer works like a hand in the water: a quick move startles, a still hand is ignored.
  const ray = new T.Raycaster(), pt = new T.Vector2(9, 9), last = { x: 0, y: 0, t: 0, v: 0 }
  addEventListener('pointermove', e => { const t = performance.now(), d = hypot(e.clientX - last.x, e.clientY - last.y) / max(8, t - last.t); last.v = last.v * .6 + d * .4; Object.assign(last, { x: e.clientX, y: e.clientY, t }); pt.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2) })
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') Object.assign(last, { x: e.clientX, y: e.clientY, t: performance.now(), v: 0 }) }) // a finger that comes down at another place did not move there
  const touch = () => { if (W.noTouch) return; if (last.v < .9 || performance.now() - last.t > 120) { last.v *= .9; return } ray.setFromCamera(pt, cam); const p = V(); for (const f of all()) { if (f.hidden) continue; ray.ray.closestPointToPoint(f.pos, p); const d = p.distanceTo(f.pos), z = p.distanceTo(cam.position); if (d < .10 + f.L * .55 && z < 3.6) f.flee(p, .55) } if (!W.beaver.hidden) { ray.ray.closestPointToPoint(W.beaver.pos, p); if (p.distanceTo(W.beaver.pos) < .3) W.beaver.startle() } }

  const calls = {
    'Largemouth bass': () => { const b = bass[0]; b.way = [V(-.7, -1.0, -1.7), V(.5, -1.15, -1.45)]; b.pace = .7; b.spot = b.spot; b.mood('move'); b.way.push(V(b.spot[0], b.spot[1], b.spot[2])) },
    'White perch': () => { const s = W.perch, k = s.at.x < 0 ? -1 : 1; if (hypot(s.at.x, s.at.z) > 3.6) { const e = V(k * W.edge(-3, .5), -1.1, -3); s.fish.forEach(f => f.pos.add(t0.copy(e).sub(s.at))); s.goal.copy(e); s.at.copy(e) } s.way = [V(k * .9, -1.05, -2.3), V(-k * .5, -.95, -1.95), V(-k * W.edge(-3, 1.2), -1.1, -3.2)] },
    'Pumpkinseed': () => { if (W.here.sunfish) W.sunfish.call() }, 'Father bass': () => { if (W.here.nest) { const f = W.father; if (f.pos.distanceTo(brood.at) > 2.5) f.settle(W); f.rest = -1; f.calm = 0; return } if (!W.here.brood) return; const s = brood, x = s.at.x < 0 ? -1 : 1, e = W.edge(-2, .15); if (abs(s.at.x) > e) { const d = V(x * e, -1.2, -2.1).sub(s.at); s.fish.forEach(f => f.pos.add(d)); s.at.add(d); s.goal.copy(s.at); W.father.pos.add(d) } s.to = V(-.25, -1.15, -1.45); s.next = s.t + 45 }, 'Bass hunts': () => { if (!W.here.hunt) return; const b = bass[0]; b.hunger = 1.3; const p = W.fry.fish.filter(f => !f.hidden).sort((a, c) => a.pos.distanceTo(b.pos) - c.pos.distanceTo(b.pos))[0]; if (p) { b.prey = p; b.mood('stalk', 14) } }, ...C.calls
  }
  // Who is here on this day of the year.
  const who = e => {
    const d = e.doy, on = (a, b) => d >= a && d <= b, act = clamp((e.water - 2) / 16, .16, 1), h = {}
    h.loon = on(102, 305) && !e.iced; h.turtle = on(92, 296) && e.water > 8; h.frog = on(116, 288) && e.water > 9.5; h.striders = on(110, 300) && !e.iced; h.sunfish = e.water > 14; h.eel = e.water > 7
    h.nest = on(136, 164); h.brood = on(165, 197); h.father = h.nest || h.brood; h.hunt = act > .3; h.eagle = !e.iced || e.snow < .7
    return { d, on, act, h, key: JSON.stringify([h, e.iced, act < .4, on(165, 262), on(263, 318)]) }
  }
  const KEY = { 'Pumpkinseed': 'sunfish', 'Father bass': 'father', 'Bass hunts': 'hunt', 'Loon': 'loon', 'Painted turtle': 'turtle', 'Bullfrog': 'frog', 'Eagle': 'eagle', 'Eel (night)': 'eel' }
  const occ = U.uOcc.value
  return {
    W, calls, names: Object.keys(calls), call: n => calls[n]?.(), here: n => W.here[KEY[n]] !== false,
    weather(e) { W.dark = e.dark; W.gloom = clamp(e.cloud * .6 + e.rain * .6, 0, 1) * (1 - W.dark); W.rain = e.rain },
    jumps: e => who(e).key !== W.key,
    // A new day: who is here, and how fast the cold makes them.
    season(e, soft) {
      const { d, on, act, h: now, key } = who(e), h = Object.assign(W.here, now)
      W.iced = e.iced; W.autumn = on(258, 334); W.leafy = on(135, 300); W.act = act
      if (soft && key === W.key) return; W.key = key // the same season: nobody jumps
      const nest = [-.42, -2.62]; U.uNest.value.set(...nest, h.nest ? 1 : 0)
      W.father.family = h.nest ? 'nest' : h.brood ? 'brood' : null
      brood.off = !h.brood; if (h.nest) brood.at.set(nest[0], floorY(...nest) + .13, nest[1]); else if (h.brood) { brood.goal.set(-.45, -1.25, -1.6); brood.at.copy(brood.goal); brood.next = 0 }
      const nestAt = brood.at.clone()
      // Young bass grow, and few of them are left after their first summer.
      const left = on(165, 262) ? 1 : on(263, 318) ? .5 : d > 318 || d < 100 ? .22 : .14, deep = W.act < .4
      young.forEach((s, k) => { s.off = k === 2 && !h.brood; s.deep = deep; s.next = 0; s.fish.forEach((f, i) => {
        f.L0 ??= f.L; f.L = f.L0 * (k < 2 ? e.growth : 1); f.r = f.L * .16; f.out = s.off || k < 2 && i >= Math.ceil(s.fish.length * left); f.hidden = f.out; f.gone = 0; f.alarm = 0
        const H = k < 2 && deep ? COLD[k][0] : HOMES[k][0]; f.pos.set(H[0] + R(-.2, .2), H[1] + R(-.08, .08), H[2] + R(-.2, .2)) }); const H = k < 2 && deep ? COLD[k][0] : HOMES[k][0]; if (k < 2) { s.goal.set(...H); s.at.copy(s.goal) } })
      brood.at.copy(nestAt); brood.goal.copy(nestAt)
      W.perch.depth = deep ? -.42 : 0; W.perch.way = []
      for (const b of bass) b.settle(W)
      C.season(e)
    },
    freeCam(c) {
      if (q.has('follow')) { const o = { ...W, bass: bass[0], perch: W.perch.fish[0], fry: W.fry.fish[0] }[q.get('follow')], d = +(q.get('d') || .8), a = +(q.get('a') || 1.57) + (q.has('rel') ? o.yaw : 0), e = +(q.get('e') || -.2); c.position.set(o.pos.x + d * cos(a) * cos(e), o.pos.y + d * sin(e), o.pos.z + d * sin(a) * cos(e)); c.lookAt(o.pos); c.updateMatrixWorld(); return }
      const [x, y, z, a, b] = q.get('free').split(',').map(Number); c.position.set(x, y, z); c.rotation.set(b || 0, a || 0, 0, 'YXZ'); c.updateMatrixWorld() },
    step(dt, t) {
      W.t = t; touch(); W.room.step(dt)
      for (const f of big) { f.think(dt, W); f.step(dt) } W.sunfish.think(dt, W); W.sunfish.step(dt)
      if (W.rain > .25 && !W.iced && R() < W.rain * dt * 45) { const z = -.7 - 2.6 * R(), x = R(-1, 1) * W.edge(z, 0); fx.add(V(x, -.02 - .03 * R(), z), V(0, -.16, 0), R(.0006, .0019), 5, 0) }
      W.perch.step(dt, W); W.fry.step(dt, W)
      C.step(dt, t); fx.step(dt)
      for (const b of bass) if (!b.brood && b.v / b.L > 1.6) W.fry.scare(b.pos, b.L * .9)
      for (const [s, F] of sets) { F.forEach((f, i) => f.write(s, i)); s.flush() }
      const L = [...big, ...C.bodies()]; for (let i = 0; i < 10; i++) { const b = L[i]; b && !b.hidden ? occ[i].set(b.pos.x, b.pos.y, b.pos.z, b.L * .30) : occ[i].set(0, 50, 0, .1) }
    }
  }
}
