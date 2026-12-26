import * as T from 'three'
import { V, R, clamp, mix, ss, wrap, ease, solid, solidBody, pick, floorY, rippleAt } from './actors.js'
const { sin, cos, PI, hypot, max, min, exp, abs, sqrt, atan2, asin } = Math
const o3 = new T.Object3D(), t1 = V(), t2 = V(), t3 = V()

// One swimming fish. Behaviours set `dir`, `go` (body lengths per second) and the poses.
export class Fish {
  constructor(o) {
    Object.assign(this, { L: .3, pos: V(), yaw: 0, pitch: 0, roll: 0, v: 0, w: 0, phase: R(9), amp: .1, bend: 0, lag: 0, jaw: 0, gill: 0, pecP: R(9), pecA: .6, pecW: .6, fin: .8, tone: R(), seed: R(),
      dir: V(1, 0, 0), go: 0, turn: 1.6, tau: .22, accel: .5, stride: .62, breath: 1.0, nose: 0, burst: 0, coast: 0, drift: V(), jawT: 0, gillT: 0, finT: .8, push: V(), alarm: 0, away: V(), top: .05, hidden: false, glide: false, age: R(20), rowing: 0 }, o)
    this.r = this.r || this.L * .16; this.home = this.pos.clone(); this.t = 0; this.wait = 0
  }
  heading(out = t1) { return out.set(cos(this.yaw) * cos(this.pitch), sin(this.pitch), -sin(this.yaw) * cos(this.pitch)) }
  toward(p) { this.dir.copy(p).sub(this.pos); const d = this.dir.length(); if (d > 1e-5) this.dir.divideScalar(d); return d }
  flee(from, power = 1) { // C-start away from a threat
    if (this.alarm > .35) return
    this.alarm = power * R(.7, 1.1); this.away.copy(this.pos).sub(from); this.away.y *= .5; this.away.x += R(-.1, .1); if (this.pos.z > -1.1 && this.away.z > 0) { this.away.x = (this.away.x < 0 ? -1 : 1) * max(abs(this.away.x), this.away.z); this.away.z = 0 } this.away.normalize(); this.burst = R(.10, .22); this.lag = 0
  }
  step(dt) {
    this.age += dt; this.t += dt
    let go = this.go, turn = this.turn, tau = this.tau, dir = this.dir
    if (this.alarm > 0) { this.alarm -= dt; dir = this.away; go = max(go, 5.5 * min(2.4, sqrt(.2 / this.L)) * ss(this.alarm, 0, .5) + 1); turn = 14; tau = .05; this.finT = .1 }
    if (this.burst > 0) { this.burst -= dt; go = max(go, 7 * min(2.2, max(1, sqrt(.2 / this.L)))) }
    // It swims aside when another animal comes too near. A bass that strikes sees only its prey.
    const q = this.heed, k = q && this.m !== 'strike' && this.m !== 'coil' && this.m !== 'hooked' ? q.length() : 0; if (k > .06) go = max(go, min(1.7, .25 + 1.5 * k) * min(1.6, sqrt(.4 / this.L)))
    // Look ahead and steer round obstacles.
    const h = this.heading(t2); this.L > .12 ? solidBody(this.pos, h, -.38 * this.L, .38 * this.L, this.r, this.push, this.top) : solid(this.pos, this.r, this.push, this.top)
    t3.copy(this.pos).addScaledVector(h, this.L * (.5 + this.v / this.L * .35)); const ahead = solid(t3, this.r * 1.3, V(), this.top)
    const d = t1.copy(dir).addScaledVector(ahead, 9 / max(this.L, .12)).addScaledVector(this.push, 6 / max(this.L, .12)); if (k > .06) d.addScaledVector(q, 2.6); d.normalize()
    const yawW = atan2(-d.z, d.x), pitW = clamp(asin(clamp(d.y, -1, 1)), -.95, .8) * min(1, .25 + this.v / this.L) + this.nose
    let e = wrap(yawW - this.yaw); const still = this.v / this.L < .15
    const lim = turn * (still ? .55 : 1); const wT = clamp(e * (turn > 8 ? 12 : 2.6), -lim, lim)
    const dw = (wT - this.w) * ease(dt, tau); this.w += dw; this.yaw += this.w * dt
    this.pitch += (pitW - this.pitch) * ease(dt, turn > 8 ? .08 : .45)
    this.roll += (clamp(-this.w * .16 * min(1.5, this.v / this.L), -.5, .5) + (this.list || 0) - this.roll) * ease(dt, .25)
    // Speed. Small fish swim in bursts and glide between them.
    let want = go; if (this.glide && this.alarm <= 0) { this.coast -= dt; if (this.coast < -this.on) { this.coast = R(.4, 1.3); this.on = R(.35, .9) } want *= this.coast > 0 ? .62 : 1.45 } this.on ??= .6
    want *= max(.35, 1 - abs(e) * .35)
    const vT = want * this.L, up = vT > this.v; const rate = up ? (go > 4 ? .06 : this.accel) : (go < .05 ? .55 : .9); const v0 = this.v; this.v += (vT - this.v) * ease(dt, rate)
    this.pos.addScaledVector(this.heading(t2), this.v * dt).addScaledVector(this.drift, dt).addScaledVector(this.push, min(1, dt * 7))
    // Tail: frequency follows speed, stroke size follows thrust.
    const bl = this.v / this.L, thrust = clamp((this.v - v0) / dt / this.L * .5, -.3, 1.6), gliding = this.glide && this.coast > 0 && this.alarm <= 0
    const f = bl / this.stride * (1 - this.rowing * .6) + .35 + (this.fan || 0) * 1.1, A = gliding ? .10 : (this.fan || 0) + clamp(.10 + bl * .55 + thrust * .8, .08, 1.5) * (1 - this.rowing * .75)
    this.phase += 2 * PI * min(f, 14) * dt; this.amp += (A - this.amp) * ease(dt, .10)
    this.bend += (clamp(-this.w * (turn > 8 ? .16 : .36), -1.15, 1.15) - this.bend) * ease(dt, .06); this.lag += (clamp(dw / dt * .035, -.9, .9) - this.lag) * ease(dt, .07)
    // Fins hold the fish in place when it hangs still, and fold for speed.
    const slow = 1 - ss(bl, .3, 1.3)
    this.pecP += dt * 2 * PI * mix(.7, 1.15 + this.rowing * 1.1, slow) * (1 + .3 * sin(this.age * .7)); this.pecA += (mix(.06, .72 + this.rowing * .35, slow) - this.pecA) * ease(dt, .3); this.pecW += (mix(.10, .72, slow) - this.pecW) * ease(dt, .3)
    this.fin += (this.finT - this.fin) * ease(dt, .18)
    const b = this.age * 2 * PI * this.breath * (1 + bl * .15), br = .5 + .5 * sin(b)
    this.jaw += (max(this.jawT, .045 + .06 * br) - this.jaw) * ease(dt, this.jawT > .3 ? .022 : .07); this.gill += (max(this.gillT, .25 * (.5 + .5 * sin(b - 1.3))) - this.gill) * ease(dt, .05)
  }
  write(shoal, i) {
    o3.position.copy(this.pos); o3.rotation.set(this.roll, this.yaw, this.pitch, 'YZX'); o3.scale.setScalar(this.hidden ? 0 : this.L); o3.updateMatrix()
    shoal.set(i, o3.matrix, [this.phase, this.amp, this.bend, this.lag], [this.jaw, this.gill, this.pecP, this.fin], [this.seed, this.pecA, this.pecW, this.tone])
  }
  mouth(out = V()) { return this.heading(out).multiplyScalar(this.L * .40).add(this.pos) }
}

// Hang in one place: small corrections, slow swings of the body.
export function hover(f, dt, at, face, k = 1) {
  f.go = 0; const s = f.seed * 40, a = f.age
  t1.copy(at).sub(f.pos); const d = t1.length()
  f.drift.lerp(t1.multiplyScalar(min(.5, .05 / max(d, .02))).add(t2.set(sin(a * .37 + s) * .010, sin(a * .52 + s * 2) * .008, cos(a * .31 + s) * .010).multiplyScalar(k)), ease(dt, .8))
  if (d > f.L * .8) { f.toward(at); f.go = .35 } else if (face !== undefined) f.dir.set(cos(face + .22 * sin(a * .21 + s)), .04 * sin(a * .3 + s), -sin(face + .22 * sin(a * .21 + s)))
}

/* Largemouth bass. An ambush hunter: it hangs in cover for a long time, moves to the next
   cover, stalks with folded fins and strikes with a wide mouth that sucks the prey in. */
const COVER = [[-1.35, -1.02, -2.35, -.15], [.95, -1.42, -2.55, 2.9], [-.55, -1.38, -2.75, .2], [2.0, -.72, -2.55, 2.75], [-2.25, -.75, -2.9, -.2], [.35, -1.55, -2.2, 3.3], [-.95, -.62, -1.75, -.35]]
// In cold water bass stop near the bottom beside the trunk and the rocks and hardly move.
const DEEP = [[.62, -1.78, -2.45, 2.9], [.15, -1.72, -2.75, .3], [-.75, -1.74, -2.55, -.1], [1.35, -1.66, -2.75, 2.7], [-1.45, -1.72, -2.9, .2]]
const spots = W => W.act < .4 ? DEEP : COVER
export class Bass extends Fish {
  constructor(L, i) { super({ L, pos: V(...COVER[i * 3 % 7]), turn: 1.5, breath: .75, tone: .35 + .3 * R(), r: L * .15 }); this.i = i; this.spot = COVER[i * 3 % 7]; this.mood('hold', R(6, 18)); this.hunger = R(.3, 1) }
  mood(m, T = 9) { this.m = m; this.T = T; this.t = 0; this.jawT = this.gillT = 0; this.nose = 0; this.finT = .85 }
  settle(W) { const c = spots(W); this.spot = c[(this.i * 2 + 1) % c.length]; this.pos.set(this.spot[0], this.spot[1], this.spot[2]); this.yaw = this.spot[3]; this.v = 0; this.hunger = R(.1, .6) * W.act; this.mood('hold', R(6, 18) / W.act) }
  think(dt, W) {
    this.hunger = min(1.3, this.hunger + dt / 650 * W.act ** 1.5 * (1 + .5 * W.gloom))
    const threat = W.bass.find(b => b !== this && !b.guards && b.L > this.L * 1.12 && b.pos.distanceTo(this.pos) < b.L * 1.05 && b.m !== 'strike')
    if (threat && this.m !== 'give') { this.away.copy(this.pos).sub(threat.pos); this.mood('give', R(1.4, 2.4)) } // the larger fish has right of way
    if (this.m !== 'hold') this.drift.multiplyScalar(exp(-dt * 3))
    switch (this.m) {
      case 'hold': {
        hover(this, dt, t3.set(this.spot[0], this.spot[1], this.spot[2]), this.spot[3], 1)
        this.finT = .8 + .2 * sin(this.age * .4)
        const p = this.hunger > .55 && W.dark < .8 && W.prey(this, this.L * 3.4); if (p && R() < dt * .6) { this.prey = p; this.mood('stalk', 8); break }
        if (this.t > this.T) { const r = R(); r < .16 ? this.mood('yawn', 1.9) : r < .30 && this.pos.z > -3 ? this.mood('look', W.close && W.act < .4 ? R(20, 30) : R(5, 9)) : this.move(W) }
        break
      }
      case 'yawn': { hover(this, dt, this.pos, undefined); const k = sin(PI * clamp(this.t / this.T, 0, 1)) ** 1.6; this.jawT = k * .95; this.gillT = k * .9; this.nose = .10 * k; this.finT = .6 + .4 * k; if (this.t > this.T) this.mood('hold', R(10, 25)); break }
      case 'look': { // bass come and inspect new things
        t3.set(.10 * sin(this.seed * 9), -1.12 + .1 * sin(this.age * .5), -.62 - this.L * .5); const d = this.toward(t3); this.go = d > .25 ? .55 : .02; if (d < .25) { this.dir.set(-this.pos.x, .02, .6 - this.pos.z).normalize(); hover(this, dt, t3) }
        if (this.t > this.T) this.move(W); break
      }
      case 'move': {
        const d = this.toward(this.way[0]); this.go = this.pace * (.85 + .15 * sin(this.age * .8)); this.finT = .45
        if (d < this.L * .7) { this.way.shift(); if (!this.way.length) this.mood('hold', R(14, 40) / W.act) }
        const p = this.hunger > .8 && W.dark < .8 && W.prey(this, this.L * 2.6); if (p && R() < dt * .8) { this.prey = p; this.mood('stalk', 7) }
        if (this.t > 40) this.mood('hold', 12); break
      }
      case 'stalk': { // slow, fins folded, almost no tail beat
        if (!this.prey || this.prey.hidden || this.t > this.T) { this.hunger -= .3; this.move(W); break }
        const d = this.toward(this.prey.pos); this.finT = .12; this.go = d > this.L * 1.5 ? .75 : .32; this.nose = 0
        if (d < this.L * (.95 + .25 * this.seed) && abs(wrap(atan2(-this.dir.z, this.dir.x) - this.yaw)) < .5) { this.mood('coil', .16); } break
      }
      case 'coil': { this.toward(this.prey.pos); this.go = 0; this.finT = 0; this.lag = mix(this.lag, this.seed > .5 ? 1.2 : -1.2, ease(dt, .05)); if (this.t > this.T) { this.aim = this.prey.pos.clone(); this.mood('strike', .42) } break }
      case 'strike': {
        this.finT = 0; if (this.t < .16) this.aim.lerp(this.prey.pos, .3); this.toward(this.aim); if (this.t < .2) this.burst = .05
        const m = this.mouth(), d = m.distanceTo(this.prey.pos); this.jawT = d < this.L * .55 && !this.bit || this.t > .1 && this.t < .24 ? 1 : 0; this.gillT = this.t > .16 && this.t < .36 ? 1 : 0
        if (!this.bit && this.prey.near) W.scare(this.pos, this.L * 2.2, this)
        if (!this.bit && d < this.L * .24) { this.bit = true; if (R() < .45) W.eat(this.prey, this); this.hunger = R(0, .3); if (m.y > -.09) { rippleAt(m.x, m.z, 1.6); W.fx.bubbles(m, 14, .05) } }
        if (this.t > this.T) { this.bit = false; this.mood('swallow', 2.2) } break
      }
      case 'swallow': { this.go = .25; this.dir.y *= .9; const k = this.t; this.jawT = k < 1.4 ? .32 * max(0, sin(k * 9)) : 0; this.gillT = this.jawT * 1.6; if (this.t > this.T) this.hunger > .5 ? this.mood('hold', 8) : this.move(W); break }
      case 'give': { this.dir.copy(this.away).normalize(); this.dir.y *= .3; this.go = 1.3 * (1 - this.t / this.T) + .3; this.finT = .2; if (this.t > this.T) this.move(W); break }
    }
  }
  move(W) {
    let free = spots(W).filter(c => c !== this.spot && !W.bass.some(b => b !== this && b.spot === c)); const big = W.room.who(this, ['loon', 'beaver'], 3), far = big && free.filter(c => hypot(c[0] - big.pos.x, c[2] - big.pos.z) > 1.3); if (far?.length) free = far; this.spot = pick(free); this.pace = R(.35, .75) * mix(.42, 1, W.act); const e = V(this.spot[0], this.spot[1], this.spot[2]), a = this.pos
    this.way = []; if (W.act < .4) { if (W.close && R() < .35) this.way.push(V(R(-.7, .7), R(-.75, -.5), R(-1.3, -1))); this.way.push(e); return this.mood('move') } if (R() < .5) this.way.push(V(R(-.9, .9), R(-1.3, -.8), R(-1.2, -1.9))); else if (R() < .4) { const s = R() < .5 ? -1 : 1; this.way.push(V(s * R(2.6, 3.4), R(-1.2, -.7), R(-1.8, -3))) } // leaves the view for a while
    if (a.x * e.x < 0) this.way.push(V((a.x + e.x) / 2, -1.0, -2.0 - .4 * R())); this.way.push(e); this.mood('move')
  }
}

/* A male largemouth bass with his young. He stays beside the ball of fry, circles it slowly,
   hangs still with his fins spread, and charges at any fish that comes near. He does not eat now. */
export class Father extends Bass {
  constructor(L, i, brood) { super(L, i); this.brood = brood; this.spot = null; this.pos.copy(brood.at).add(V(.4, -.05, .1)); this.ph = R(6); this.side = 1; this.rest = 6; this.mood('guard') }
  get guards() { return this.family }
  back(c) { this.mood('guard'); this.calm = R(7, 18); this.ph = atan2((this.pos.z - c.z) / .30, (this.pos.x - c.x) / .38) } // to the near side of the group, not through it
  settle(W) { if (!this.family) return super.settle(W); this.pos.copy(this.brood.at).add(V(.3, .02, .08)); this.v = 0; this.mood('guard') }
  think(dt, W) {
    this.fan = 0; if (!this.family) return super.think(dt, W)
    const nest = this.family === 'nest', c = this.brood.at; this.drift.multiplyScalar(exp(-dt * 2)); this.rest -= dt
    if (this.m !== 'charge') {
      this.calm = (this.calm ?? 5) - dt
      if (this.calm < 0) {
        const near = (f, r) => !f.hidden && f.pos.distanceTo(c) < r
        const foe = W.bass.find(b => b !== this && near(b, .72)) || W.perch.fish.find(f => near(f, .55)) || [W.sunfish, W.turtle].find(f => near(f, .55))
        if (foe) { this.foe = foe; this.mood('charge', 1.3) }
      }
    }
    if (this.m === 'charge') {
      const d = this.toward(this.foe.pos); this.go = 4.2; this.finT = 1; this.gillT = .75; this.jawT = d < this.L ? .35 : 0; this.brood.panic = max(this.brood.panic, .8)
      if (d < this.L * .75) { const f = this.foe; if (f instanceof Bass) { f.away.copy(f.pos).sub(this.pos); f.mood('give', 2.4) } f.flee?.(this.pos, .8); if (W.perch.fish.includes(f)) W.perch.scare(this.pos, .5); this.back(c) }
      else if (this.t > this.T || this.pos.distanceTo(c) > 1.15) this.back(c)
      return
    }
    if (this.rest < -R(6, 30)) this.rest = R(5, 14)
    if (R() < dt * .04) this.side *= -1
    if (this.rest < 0) this.ph += dt * .42 * this.side
    t3.set(c.x + .38 * cos(this.ph), c.y - .05 + .06 * sin(this.age * .3), c.z + .30 * sin(this.ph)); t3.y = max(t3.y, floorY(t3.x, t3.z) + this.L * .24)
    if (nest) { // he turns above the eggs and fans them with his tail
      t3.set(c.x + .13 * cos(this.ph), c.y + .06 + .02 * sin(this.age * .4), c.z + .11 * sin(this.ph)); this.finT = 1; this.nose = -.10; this.fan = this.rest > 0 ? .55 + .25 * sin(this.age * .6) : .1
    }
    const d = t3.distanceTo(this.pos); this.finT = .95
    if (this.rest > 0 && d < .3) hover(this, dt, t3, atan2(-(this.pos.z - c.z), this.pos.x - c.x) + 1.1 * this.side, .8) // still, and faces along the edge of the group
    else { this.toward(t3); this.go = clamp(d * 2.6, .18, 1.6) }
  }
}

/* White perch. A loose, restless school in open water that swims in bursts and glides,
   picks plankton on the way and closes up when something large comes. */
export class School {
  constructor(n, make, o) { Object.assign(this, { sep: 1.0, align: 1, hold: 1, speed: 1.1, feed: .02, spread: .5 }, o); this.fish = Array.from({ length: n }, (_, i) => make(i)); this.at = this.fish[0].pos.clone(); this.goal = this.at.clone(); this.t = 0; this.panic = 0; this.way = [] }
  step(dt, W) {
    if (this.off) return
    this.base ??= this.speed; this.speed = this.base * mix(.4, 1, W.act)
    this.t += dt; this.panic = max(0, this.panic - dt * .35)
    this.brain(dt, W, this)
    const F = this.fish, c = this.mid ??= V(), m = V(); c.set(0, 0, 0); let k = 0; for (const f of F) if (!f.hidden && f.pos.distanceTo(this.goal) < 2.2) { c.add(f.pos); k++ } if (!k) { c.copy(this.goal); k = 1 } c.divideScalar(k); this.at.copy(c)
    const near = W.room.around(this.at, this.spread * 2.2 + 1)
    F.forEach((f, i) => {
      if (f.hidden) { if (f.out) return; if ((f.gone -= dt) < 0) { const z = clamp(this.goal.z, -3.2, -1.8), k = (this.goal.x < 0 ? -1 : 1) * W.edge(z, .35); f.hidden = false; f.pos.set(k, this.goal.y, z); f.v = 0; f.busy = 0; f.yaw = k > 0 ? PI : 0 } return }
      const s = V(), al = V(); let nn = 0; const reach = f.L * 3.2
      for (const g of F) { if (g === f || g.hidden) continue; const dx = f.pos.x - g.pos.x, dy = f.pos.y - g.pos.y, dz = f.pos.z - g.pos.z, d = sqrt(dx * dx + dy * dy * 1.6 + dz * dz); if (d < reach) { const want = f.L * 1.15 * this.sep * (1 - .4 * this.panic); if (d < want) { const q = (want - d) / want / max(d, .01); s.x += dx * q; s.y += dy * q; s.z += dz * q } g.heading(t1); al.add(t1); nn++ } }
      const off = t3.set(sin(f.seed * 50 + this.t * .11), .45 * sin(f.seed * 90 + this.t * .13), cos(f.seed * 70 + this.t * .09)).multiplyScalar(this.spread * (1 - .55 * this.panic) * (.5 + f.seed * .5))
      m.copy(this.goal).add(off).sub(f.pos); const dist = m.length(); m.normalize()
      f.act?.(dt, W, this); if (f.busy > 0) { f.busy -= dt; f.step(dt); return }
      f.dir.copy(m).multiplyScalar(this.hold * min(1.2, dist / this.spread * .8)).addScaledVector(s, 2.2); if (nn) f.dir.addScaledVector(al, this.align * .9 / nn); f.dir.y *= .30; f.heading(t1); f.dir.addScaledVector(t1, .55); f.dir.normalize()
      f.go = this.speed * (1 + this.panic * 1.6) * clamp(.55 + dist / this.spread * .5, .5, 1.7) * (.88 + .24 * f.seed); f.finT = this.panic > .3 ? .15 : .45 + .3 * sin(f.age * .3 + f.seed * 9); f.jawT = 0; f.nose = 0
      if (near.length) { const h = W.room.part(f, near, dt); if (h > .04) { f.go *= 1 + h; f.snap = 0; if (h > .5) { f.finT = .15; this.panic = max(this.panic, .35 * h) } } }
      if (R() < dt * this.feed * W.act) f.snap = .01
      if (f.snap) { f.snap += dt; f.dir.y += f.up ??= R(-.5, .9); f.go *= 1.35; f.jawT = f.snap > .30 && f.snap < .40 ? .8 : 0; f.gillT = f.snap > .38 && f.snap < .5 ? .7 : 0; if (f.snap > .6) { f.snap = 0; f.up = undefined } }
      f.step(dt)
    })
  }
  scare(p, r) { if (this.off) return; let any = false; for (const f of this.fish) if (!f.hidden && f.pos.distanceTo(p) < r + f.L) { f.flee(p); any = true } if (any) this.panic = 1; return any }
}
export const roam = (points, near) => function (dt, W, s) { // long loops through open water, partly out of sight
  if (!s.way.length) { s.way = points().map(p => V(...p)); s.goal.copy(s.at) }
  const w = s.way[0], d = t1.copy(w).sub(s.goal).length(); s.goal.addScaledVector(t1.normalize(), min(d, s.speed * s.fish[0].L * (1 + s.panic * 1.5) * dt * (s.goal.distanceTo(s.at) > .9 ? .3 : 1.05))); if (d < (near || .25)) s.way.shift()
}

/* Pumpkinseed. Rare here. Rows with its side fins and picks snails from stems. */
export class Sunfish extends Fish {
  constructor(L) { super({ L, pos: V(7, -1, -3), turn: 2.2, breath: 1.1, rowing: 1, r: L * .24, away1: R(3600, 10800), m: 'out' }) }
  call() { if (this.m === 'out') this.away1 = 0 }
  think(dt, W) {
    if (this.m === 'out') { this.pos.set(7, -1, -3); this.go = 0; if (W.here.sunfish && (this.away1 -= dt) < 0) { const s = this.s = R() < .5 ? -1 : 1; this.pos.set(s * W.edge(-1.8, .3), -1.1, -1.8); this.yaw = s > 0 ? PI : 0; this.way = [V(s * .85, -1.15, -1.7), V(-.2 * s, -1.0, -1.25), V(-.55, -1.25, -1.6), V(.45, -1.35, -1.5), V(-.75, -.8, -1.6), V(-s * W.edge(-2, .5), -1.0, -2)]; this.m = 'go' } return }
    this.finT = .95
    if (this.m === 'go') { const d = this.toward(this.way[0]); this.go = 1.0; if (d < .1) { this.way.shift(); this.t = 0; if (!this.way.length) { this.m = 'out'; this.away1 = R(5400, 14400) } else { this.m = 'pick'; this.T = R(5, 11); this.at = this.pos.clone(); this.face = R(-PI, PI) } } }
    else { hover(this, dt, this.at, this.face, 1.2); const k = this.t % 3.4; if (k > 2.6) { this.go = .5; this.jawT = k > 2.95 && k < 3.08 ? .9 : 0; this.gillT = k > 3.05 && k < 3.2 ? .8 : 0 } else this.jawT = this.gillT = 0; if (this.t > this.T) this.m = 'go' }
  }
}
