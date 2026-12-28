import * as T from 'three'
import { U, glsl, FLOOR } from './water.js'
import { waveHeight } from './waves.js'
import { mat, bumpGLSL, onLayers, attr, join } from './mat.js'
import { V, R, clamp, mix, ss, wrap, ease, pick, solid, solidBody, Tube, floorY, LOG, rippleAt } from './actors.js'
import { Fish, School } from './fish.js'
import { PADS } from './pond.js'
import { makeBeaver } from './beaver.js'
const { sin, cos, PI, hypot, max, min, exp, abs, sqrt, atan2, pow, sign } = Math
const t1 = V(), t2 = V(), t3 = V()

// Loft of elliptical rings along x. st = [x, y, half height up, half height down, half width]
export function loft(st, ring = 36, sub = 6, pw = 1) {
  const pos = [], uv = [], idx = [], rows = []; const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
  for (let i = 0; i < st.length - 1; i++) for (let k = 0; k < sub; k++) rows.push(st[0].map((_, j) => cr(st[max(0, i - 1)][j], st[i][j], st[i + 1][j], st[min(st.length - 1, i + 2)][j], k / sub)))
  rows.push(st.at(-1))
  rows.forEach(([x, y, u, d, w], i) => { for (let j = 0; j < ring; j++) { const a = j / ring * 2 * PI, c = cos(a), s = sin(a); pos.push(x, y + (c > 0 ? u * pow(c, pw) : -d * pow(-c, pw)), max(w, 0) * sign(s) * pow(abs(s), pw)); uv.push(i / (rows.length - 1), 1 - abs(a / PI - 1)) } if (i) for (let j = 0; j < ring; j++) { const a = (i - 1) * ring + j, b = (i - 1) * ring + (j + 1) % ring; idx.push(a, b, a + ring, b, b + ring, a + ring) } })
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g
}
// A webbed foot: toes fanned from the ankle, membrane between them. Points along +x.
export function web(toes, len, spread, cup = .15, hollow = .22) {
  const pos = [], uv = [], idx = [], n = (toes - 1) * 8, m = 6
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const a = i / n * 2 - 1, r = j / m, k = abs(((i / 8) % 1) - .5) * 2, L = len * (1 - .12 * a * a) * (1 - hollow * (1 - k * k)), an = a * spread; pos.push(cos(an) * L * r, -cup * len * r * r, sin(an) * L * r); uv.push(i / 8, r) }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g
}
export const webF = (skin, toe, tr) => `float k=abs(fract(vUv.x+.5)-.5);float t=1.-smoothstep(.07,.17,k);alb=mix(${skin},${toe},t);tr=${tr}*(1.-t);gl=.3;`
export const place = (o, p, yaw, pitch, roll = 0) => { o.position.copy(p); o.rotation.set(roll, yaw, pitch, 'YZX') }
// An animal at the surface goes up and down with the waves and tilts with them. Deeper down, the water moves less. "back" and "front": the ends of the body, "side": half its width.
export const ride = (o, back, front, side) => {
  const p = o.pos, c = cos(o.yaw), s = sin(o.yaw), on = U.uIce.value > .5 || p.y < -.8 ? 0 : exp(5 * min(0, p.y + .08)), h = (d, w) => on && waveHeight(p.x + c * d + s * w, p.z - s * d + c * w), a = h(back, 0), b = h(front, 0), l = h(0, -side), r = h(0, side)
  o.tilt = on * atan2(b - a, front - back); o.heel = -on * atan2(r - l, 2 * side); return (o.seat ||= V()).set(p.x, p.y + on * (a + b + l + r) / 4, p.z)
}
export const dirOf = (yaw, pitch, out) => out.set(cos(yaw) * cos(pitch), sin(pitch), -sin(yaw) * cos(pitch))
export const eyeMat = (iris, pupil) => mat({ bulk: 2, f: `float r=length(vL.xy)/.5;float h=${pupil};vec3 i=${iris};alb=mix(vec3(.003),i,smoothstep(.0,.08,h));alb=mix(alb,vec3(.01),smoothstep(.86,.95,r));gl=.9;sil=0.;` })
export const eyeball = (r, m) => { const e = new T.Mesh(new T.SphereGeometry(.5, 20, 14), m); e.scale.setScalar(r * 2); return e }

/* Common loon in summer plumage. Paddles at the surface, puts its face in the water to look
   for fish, then dives and rows with both feet at about 1.8 strokes a second (Clifton & Biewener 2018). */
function makeLoon(W) {
  const stripe = 'float stripe(float x,float fw){float w=max(.06,fw);return mix(smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.),.5,smoothstep(.45,1.1,w));}'
  const g = new T.Group(), body = new T.Group(), feather = `
    float fine=fbm(vec3(vL.x*190.,vL.y*60.,vL.z*60.));`
  const bodyMat = mat({ solid: true, bulk: 2, fd: bumpGLSL + stripe, f: feather + `
    float up=vUv.y; // 0 back, 1 belly
    float belly=smoothstep(.60,.67,up+.02*sin(vL.x*60.));
    vec3 black=vec3(.012,.013,.014),white=vec3(.70,.69,.63);ao=mix(.7,1.25,smoothstep(-.005,-.09,vW.y));
    alb=mix(black,white,belly);
    // White squares in rows on the back, fine dots on the flanks
    vec2 q=vec2(vL.x*46.,up*30.),qw=fwidth(q);q.x+=.5*mod(floor(q.y),2.);vec2 sqc=abs(fract(q)-.5);float qm=max(qw.x,qw.y),qa=clamp(.5*qm,.04,.17),qf=smoothstep(.65,1.5,qm);
    float zone=smoothstep(-.17,-.10,vL.x)*smoothstep(.20,.12,vL.x)*smoothstep(.40,.34,up);
    float sq=mix(smoothstep(.32+qa,.32-qa,max(sqc.x*1.15,sqc.y)),.24,qf)*zone;
    vec2 d=vec2(vL.x*85.,up*52.),dw=fwidth(d);d.x+=.5*mod(floor(d.y),2.);float dm=max(dw.x,dw.y),da=clamp(.5*dm,.04,.13),dot1=mix(smoothstep(.16+da,.16-da,length(fract(d)-.5)),.085,smoothstep(.6,1.3,dm))*(1.-zone)*(1.-smoothstep(.46,.56,up))*smoothstep(-.24,-.18,vL.x)*smoothstep(.24,.18,vL.x);
    alb=mix(alb,white,max(sq,dot1*.8));
    float ch=smoothstep(.17,.22,vL.x)*smoothstep(.42,.60,up)*(1.-smoothstep(.72,.8,up));alb=mix(alb,mix(white,black,stripe(up*26.,fwidth(up*26.))),ch);
    alb*=.8+.35*fine;N=bump(N,vW,.0011*fine,.8);gl=.45;sil=.10*belly;` })
  body.add(new T.Mesh(loft([[-.33, .012, .004, .004, .018], [-.29, .008, .014, .016, .050], [-.22, .0, .052, .044, .078], [-.12, 0, .078, .072, .102], [0, 0, .086, .088, .112], [.11, 0, .080, .084, .102], [.19, .006, .064, .064, .078], [.245, .016, .044, .044, .050], [.27, .022, .030, .030, .034]], 44, 7), bodyMat))
  for (const s of [-1, 1]) { const w = new T.Mesh(loft([[-.26, .040, .006, .006, .010], [-.16, .036, .034, .030, .016], [0, .026, .048, .044, .018], [.12, .022, .042, .038, .016], [.18, .020, .016, .016, .008]], 24, 6), bodyMat); w.position.z = s * .088; w.rotation.x = -s * .30; body.add(w) }
  const neckMat = mat({ bulk: 2, fd: bumpGLSL + stripe, f: feather.replace(/vL/g, 'vW') + `
    vec3 black=vec3(.010,.016,.014),white=vec3(.74,.73,.68);alb=black;
    float a=vUv.x,t=vUv.y;float ring=stripe(a*34.,min(fwidth(a*34.),.5));
    float col=smoothstep(.40,.43,t)*smoothstep(.62,.59,t)*smoothstep(.06,.12,abs(a-.0))*smoothstep(.06,.12,1.-a);alb=mix(alb,mix(black,white,ring),col);
    float thr=smoothstep(.76,.78,t)*smoothstep(.84,.82,t)*smoothstep(.36,.40,a)*smoothstep(.64,.60,a);alb=mix(alb,mix(black,white,ring),thr);
    float base=smoothstep(.16,.0,t);alb=mix(alb,mix(black,white,stripe(a*40.,min(fwidth(a*40.),.5))),base*smoothstep(.2,.3,a)*smoothstep(.8,.7,a));
    gl=.6;sil=.05;` })
  const neck = new Tube(5, 30, 20, t => mix(.052, .030, ss(t, 0, .55)) + .004 * ss(t, .8, 1), neckMat)
  const head = new T.Group()
  head.add(new T.Mesh(loft([[-.050, 0, .012, .012, .012], [-.040, .002, .030, .026, .025], [-.012, .005, .036, .031, .029], [.018, .003, .031, .026, .024], [.040, -.002, .018, .017, .014], [.050, -.004, .012, .012, .009]], 28, 5), mat({ bulk: 2, f: `alb=vec3(.010,.017,.014);gl=.7;` })))
  head.add(new T.Mesh(loft([[.036, -.004, .015, .014, .010], [.065, -.005, .011, .010, .0072], [.095, -.006, .0066, .0070, .0045], [.118, -.007, .0026, .0034, .0020], [.126, -.0074, .0004, .0006, .0004]], 18, 4), mat({ bulk: 2, f: `alb=vec3(.016,.017,.018);alb=mix(alb,vec3(.002),smoothstep(.0012,.0,abs(vL.y+.006)));gl=.6;` })))
  const em = eyeMat('vec3(.42,.018,.010)', 'r-.42'); for (const s of [-1, 1]) { const e = eyeball(.0062, em); e.position.set(.018, .008, s * .0215); if (s < 0) e.rotation.y = PI; head.add(e) }
  // Legs far back on the body, flattened shanks, big webbed feet
  const footM = mat({ f: webF('vec3(.05,.05,.045)', 'vec3(.022,.024,.024)', 'vec3(.10,.085,.06)') }), legM = mat({ bulk: 2, f: 'alb=vec3(.03,.032,.03);gl=.3;' })
  const legs = [-1, 1].map(s => { const leg = new Tube(4, 14, 10, t => mix(.013, .0062, t), legM, .45), foot = new T.Mesh(web(3, .105, .52), footM); g.add(leg, foot); return { s, leg, foot } })
  g.add(body, neck, head); onLayers(g, 0, 1); body.children[0].layers.enable(2); g.visible = false
  const L = { L: .75, group: g, hidden: true, pos: V(9, 0, -3), yaw: 0, pitch: 0, roll: 0, v: 0, w: 0, m: 'away', t: 0, T: R(45, 90), stroke: 0, face: 0, look: 0, reach: 0, near: false, tall: 0, eye: 0 }
  const mode = (m, T = 9) => { L.m = m; L.T = T; L.t = 0 }
  L.call = () => { if (L.m === 'away') { L.T = 0; W.beaver.makeWay() } }
  L.flee = () => { if (L.m === 'swim' || L.m === 'peer') mode('dive', 1.1) } // a loon that is disturbed dives
  // A loon keeps away from a beaver. At the surface it first stretches its neck and looks, then it dives and leaves on the other side.
  L.makeWay = (x = L.pos.x + L.s) => { if (L.m === 'away' || L.flight) return; L.flight = 1; L.s = x < L.pos.x ? -1 : 1; if (L.m !== 'dive') L.under ? mode('leave', 9) : mode('alert', W.room.gap(L, W.beaver) < 1.6 ? .15 : R(1, 1.5)) }
  L.step = dt => {
    L.t += dt; let go = 0, yawT = L.yaw, pit = 0, freq = 0, face = 0, look = 0, y = .035, turn = 1.0
    const B = W.beaver
    if (L.m === 'away') {
      L.hidden = true; g.visible = false; if (!W.here.loon || L.t < L.T || W.dark > .75 || B.due) return
      const z = R(-1.55, -2.0), s = B.hidden ? R() < .5 ? -1 : 1 : B.s, x = s * W.edge(z, .6); if (!B.hidden && (B.m !== 'leave' || B.pos.x * s > -.2 || hypot(B.pos.x - x, B.pos.z - z) < 2.6) || !W.room.free(x, 0, z, .7)) return // it does not come while a beaver is here, and then it comes from the other side
      L.s = s; L.pos.set(x, .035, z); L.yaw = s > 0 ? PI : 0; L.pitch = 0; L.stop = s * R(.15, .7); L.peeks = 1 + (R() * 2 | 0); mode('swim', 40); g.visible = true; L.hidden = false; L.under = false; L.flight = 0; L.v = .3; L.w = 0 // no "return" here: the body must have its place before it is drawn
    }
    if (!L.flight && !B.hidden && W.room.gap(L, B) < (B.m === 'leave' ? 1.6 : L.under ? 2 : 2.8)) L.makeWay(B.pos.x)
    let tall = 0, eye = 0
    if (L.m === 'swim') { go = .34; freq = 1.0; yawT = L.s > 0 ? PI : 0; yawT += .12 * sin(L.t * .8); if ((L.pos.x - L.stop) * L.s < 0) mode('peer', R(3.5, 5.5)) }
    else if (L.m === 'peer') { go = .05; freq = .35; face = ss(L.t, 0, .5) * ss(L.T, L.t, L.t + .5 > L.T ? L.T - .5 : L.T); face = min(ss(L.t, 0, .5), 1 - ss(L.t, L.T - .5, L.T)); look = .9 * sin(L.t * 2.1); if (L.t > L.T) { if (--L.peeks > 0) { L.stop -= L.s * .35; mode('swim') } else mode('dive', 1.1) } }
    else if (L.m === 'alert') { const x = L.pos.x - B.pos.x, z = L.pos.z - B.pos.z; tall = 1; go = .26; freq = 1.1; turn = 1.7; yawT = B.hidden ? L.s > 0 ? 2.6 : .5 : atan2(-z, x); eye = clamp(B.hidden ? wrap((L.s > 0 ? 0 : PI) - L.yaw) : wrap(atan2(z, -x) - L.yaw), -1.5, 1.5); if (L.t > L.T) mode('dive', 1.1) }
    else if (L.m === 'dive') { go = mix(.3, 1.35, ss(L.t, .1, .9)); freq = 1.8; pit = -.95 * ss(L.t, 0, .35) * (1 - .55 * ss(L.t, .7, 1.1)); L.under = true; if (L.flight) { yawT = L.s > 0 ? 2.5 : .6; turn = 2.6 } if (!L.dove) { L.dove = 1; rippleAt(L.pos.x, L.pos.z, 2.2); W.fx.bubbles(L.pos.clone().setY(-.05), 26, .10, .005) } if (L.t > L.T) { L.dove = 0; L.way = 0; L.flight ? mode('leave', 9) : mode('hunt', R(9, 14)); W.scare(L.pos, 1.5, L) } }
    else if (L.m === 'hunt') { // underwater chase; turns with the bank away from the curve
      freq = 1.8; turn = 2.6
      const area = (f, more = 0) => !f.hidden && abs(f.pos.x) < 2.6 + more && f.pos.z < -.8 + more * .5 && f.pos.z > -4.4 - more // it does not follow a fish out of this area
      if (L.prey && !area(L.prey, .7)) { L.prey = null; L.miss = 0 }
      if (!L.prey) { const c = [...W.perch.fish].filter(f => area(f) && f.pos.distanceTo(L.pos) < 3.2); L.prey = c.sort((a, b) => a.pos.distanceTo(L.pos) - b.pos.distanceTo(L.pos))[0] }
      const to = L.prey && L.t > .8 ? t1.copy(L.prey.pos) : t1.set(-L.s * (.2 + .9 * sin(L.t * .7)), -1.15 - .35 * sin(L.t * .5), -2.0 - .5 * sin(L.t * .9)); to.z = min(to.z, -.85); to.sub(L.pos); const d = to.length(); yawT = atan2(-to.z, to.x); pit = clamp(Math.asin(to.y / max(d, .01)), -.8, .7); go = 1.35
      L.reach += ((d < .6 && L.prey ? 1 : 0) - L.reach) * ease(dt, .08)
      if (L.prey && d < .42) { if (!L.miss && R() < .45) { W.eat(L.prey); L.fed = 1 } else L.miss = 1; W.scare(L.pos, .9, L); if (d < .28) { L.prey = null; L.miss = 0 } }
      if (L.t > L.T || L.fed && L.t > 5) { L.fed = 0; L.prey = null; mode('leave', 9) }
    }
    else if (L.m === 'leave') { freq = 1.8; go = 1.25; const to = t1.set(-L.s * W.edge(-4, 1.5), -.7, -4).sub(L.pos); yawT = atan2(-to.z, to.x); pit = .06; turn = 2; if (abs(L.pos.x) > W.edge(L.pos.z, .8) || L.t > L.T) { mode('away', R(150, 330)); L.under = false } }
    ;[yawT, pit] = W.room.steer(L, yawT, pit, 1.9, L.under && L.m !== 'dive' ? .75 : 0)
    const e = wrap(yawT - L.yaw), wT = clamp(e * 2.4, -turn, turn); L.w += (wT - L.w) * ease(dt, .22); L.yaw += L.w * dt; L.pitch += (pit - L.pitch) * ease(dt, .28); L.roll += (clamp(-L.w * .28, -.8, .8) * (L.under ? 1 : 0) - L.roll) * ease(dt, .3)
    // Speed pulses with each stroke
    L.stroke += freq * dt; const ph = L.stroke % 1, power = ph < .38 ? sin(ph / .38 * PI) : 0
    L.v += (go * (.80 + .75 * power * (L.under ? 1 : .4)) - L.v) * ease(dt, .20)
    dirOf(L.yaw, L.pitch, t2); L.pos.addScaledVector(t2, L.v * dt)
    if (!L.under) L.pos.y += (y + .004 * sin(L.t * 2.2) - L.pos.y) * ease(dt, .25); else { solidBody(L.pos, t2, -.26, .46, .13, t3, -.05); L.pos.addScaledVector(t3, min(1, dt * 8)); if (R() < dt * (5 + 14 * power)) W.fx.add(t1.copy(L.pos).add(t3.set(R(-.15, .1), R(.02, .08), R(-.07, .07))), V(t2.x * .3, .1, t2.z * .3), R(.0012, .0042), 9, 0) }
    if (L.v > .9 && L.under) W.fry.scare(L.pos, .6)
    if (!L.under && freq && R() < dt * 1.4) rippleAt(L.pos.x - t2.x * .1, L.pos.z, .7)
    const seat = ride(L, -.28, .25, .09); place(body, seat, L.yaw, L.pitch + L.tilt, L.roll + L.heel * .7); body.updateMatrixWorld(); L.face += (face - L.face) * ease(dt, .10); L.look += (look - L.look) * ease(dt, .15); L.tall += (tall - L.tall) * ease(dt, .15); L.eye += (eye - L.eye) * ease(dt, .12)
    // Neck: upright on the surface, dipped to peer, stretched in a dive.
    const up = L.under ? 0 : 1, F = L.face, st = L.under ? 1 : 0, bob = .012 * sin(L.stroke * 2 * PI - .6) * st, set = (p, x, yy, z) => p.set(x, yy, z).applyMatrix4(body.matrixWorld)
    const h = [mix(mix(.27, .40, F), .50 + bob + .05 * L.reach, st), mix(mix(.235, -.055, F), .012, st)], m = [mix(mix(.29, .355, F), .385, st), mix(mix(.12, .085, F), .030, st)], lk = L.look * F, up2 = .035 * L.tall * (1 - st) * (1 - F); h[1] += up2; m[1] += up2 * .5
    set(neck.pts[0], .20, .012, 0); set(neck.pts[1], .275, mix(.036, .024, st), 0); set(neck.pts[2], m[0], m[1], .01 * lk); set(neck.pts[3], mix(h[0] - .01, h[0] - .045, max(st, 0)), h[1] + mix(-.028 + .075 * F, 0, st), .02 * lk); set(neck.pts[4], h[0], h[1], .03 * lk)
    ;(neck.side ||= V()).set(0, 0, 1).applyQuaternion(body.quaternion); neck.update() // the side stays the same when the neck stands upright
    head.position.copy(neck.pts[4]); head.rotation.set(L.roll, L.yaw - lk * .8 + L.eye * (1 - st), L.pitch * st + mix(0, -.55, F * (1 - st)), 'YZX')
    // Both feet sweep out and back together under water, one after the other on the surface.
    for (const { s, leg, foot } of legs) {
      const p = (L.stroke + (L.under || s > 0 ? 0 : .5)) % 1, pw = p < .38, k = pw ? p / .38 : 1 - (p - .38) / .62, q = .5 - .5 * cos(k * PI), out = L.under ? 1 : .45, open = pw ? 1 : .32
      const ax = mix(-.17, -.30, q), az = s * (.075 + out * .095 * sin(k * PI) + .02), ay = mix(-.085, -.02, L.under ? .8 : 0) - (L.under ? 0 : .05)
      set(leg.pts[0], -.20, -.02, s * .055); set(leg.pts[1], -.235, -.04, s * .085); set(leg.pts[2], mix(-.22, ax, .5), ay * .7 - .01, az * .9); set(leg.pts[3], ax, ay, az); leg.update()
      foot.position.copy(leg.pts[3]); foot.quaternion.copy(body.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(s * mix(.2, 1.25, out), -s * .45 * out, PI + mix(1.0, -.15, q) * (L.under ? .7 : 1) * -1, 'YXZ'))); foot.scale.set(1, 1, open)
    }
  }
  return L
}

/* Painted turtle. Swims with diagonal pairs of limbs, rests at the surface to breathe. */
function makeTurtle(W) {
  const g = new T.Group(), shell = new T.Group(), S = 1
  const top = mat({ solid: true, bulk: 2, fd: bumpGLSL, f: `
    vec2 q=vL.xz*vec2(1.,1.);float r=vUv.y;
    // Scutes: a row down the middle, a row on each side and small plates along the rim
    float x=q.x*34.,z=q.y;float lane=smoothstep(.0225,.0240,abs(z));
    float a=abs(fract(x+.5*lane)-.5)*2.;float seam=max(smoothstep(.90,.96,a),smoothstep(.0022,.0010,abs(abs(z)-.0232)));
    float rim=smoothstep(.40,.42,r);float an=atan(q.y,q.x)*12./3.1416;seam=mix(seam,max(smoothstep(.88,.95,abs(fract(an)-.5)*2.),smoothstep(.02,.008,abs(r-.415))),rim);
    alb=mix(vec3(.030,.034,.018),vec3(.055,.056,.026),fbm(vL*70.));alb=mix(alb,vec3(.20,.17,.055),seam*(1.-rim)*.55);
    float arc=smoothstep(.10,.05,abs(length(vec2(fract(an)-.5,(r-.50)*5.))-.30));alb=mix(alb,vec3(.23,.030,.013),rim*arc);alb=mix(alb,vec3(.22,.030,.013),smoothstep(.0016,.0006,abs(z))*(1.-rim)*.6);
    N=bump(N,vW,-.0012*seam,1.);gl=.5;` })
  const carap = loft([[-.076, .002, .003, .002, .018], [-.068, .002, .013, .004, .040], [-.045, .002, .027, .006, .055], [-.01, .002, .034, .008, .060], [.03, .002, .029, .008, .054], [.058, .002, .017, .006, .039], [.072, .002, .004, .003, .018]], 48, 6)
  const plast = loft([[-.066, 0, .003, .003, .022], [-.05, -.004, .004, .007, .038], [0, -.005, .005, .009, .042], [.045, -.004, .004, .007, .036], [.063, -.001, .003, .003, .020]], 30, 5)
  shell.add(new T.Mesh(carap, top)); const pl = new T.Mesh(plast, mat({ bulk: 2, f: `float s=max(smoothstep(.0012,.0004,abs(vL.z)),smoothstep(.93,.97,abs(fract(vL.x*30.)-.5)*2.));alb=mix(vec3(.55,.36,.055),vec3(.30,.10,.02),fbm(vL*30.)*.5);alb*=1.-.45*s;gl=.4;` })); pl.position.y = -.008; shell.add(pl)
  const skin = (st) => mat({ bulk: 2, f: `alb=vec3(.026,.030,.017)*(.8+.5*fbm(vW*120.));${st}gl=.35;` })
  const stripe = 'float k=abs(fract(vUv.x*7.)-.5);alb=mix(alb,vec3(.55,.42,.045),smoothstep(.13,.07,k)*.9);'
  const neck = new Tube(4, 18, 14, t => mix(.0135, .0105, t), skin(stripe)), head = new T.Group()
  head.add(new T.Mesh(loft([[-.012, 0, .009, .009, .0095], [.0, .001, .0112, .0095, .0112], [.012, .001, .0095, .0085, .0095], [.021, -.0005, .006, .0065, .0062], [.0255, -.001, .002, .003, .0025]], 22, 5), mat({ bulk: 2, f: `alb=vec3(.026,.030,.017);float s=smoothstep(.0016,.0008,abs(vL.y+.0008-.12*vL.x))+smoothstep(.0014,.0006,abs(vL.y+.0052));alb=mix(alb,vec3(.58,.44,.05),clamp(s,0.,1.)*step(vL.x,.013));vec2 q=(vL.xy-vec2(-.004,.0045))/vec2(.0055,.0025);alb=mix(alb,vec3(.62,.46,.05),smoothstep(1.1,.8,length(q)));gl=.5;` })))
  const em = eyeMat('vec3(.50,.40,.06)', 'max(r-.40,abs(vL.y)*2.-.9*step(.86,abs(vL.x)*2.))'); for (const s of [-1, 1]) { const e = eyeball(.0029, em); e.position.set(.0115, .0036, s * .0082); if (s < 0) e.rotation.y = PI; head.add(e) }
  const limb = skin('float k=smoothstep(.10,.05,abs(vUv.x-.25));alb=mix(alb,vec3(.24,.034,.014),k*.8);'), fm = mat({ f: webF('vec3(.045,.045,.024)', 'vec3(.028,.032,.018)', 'vec3(.10,.07,.03)') })
  const legs = [[.046, .036, 1, 0, .034], [.046, -.036, 1, .5, .034], [-.046, .034, 0, .5, .036], [-.046, -.034, 0, 0, .036]].map(([x, z, front, ph, len]) => { const t = new Tube(3, 10, 12, q => mix(front ? .0125 : .0135, .0085, q), limb, .8), f = new T.Mesh(web(5, front ? .024 : .032, .62, .1, .12), fm); g.add(t, f); return { x, z, s: sign(z), front, ph, len, t, f } })
  const tail = new T.Mesh(loft([[-.105, -.004, .0006, .0006, .0006], [-.09, -.003, .0024, .0024, .0024], [-.066, 0, .006, .006, .006]], 12, 4), limb); shell.add(tail)
  g.add(shell, neck, head); onLayers(g, 0, 1); shell.children[0].layers.enable(2); g.visible = false; g.scale.setScalar(S)
  const o = { L: .17, group: g, hidden: true, pos: V(9, -1, -3), yaw: 0, pitch: 0, roll: 0, v: 0, w: 0, m: 'away', t: 0, T: R(20, 45), p: 0, ext: 1, hy: 0, tuck: 0 }
  o.call = () => { if (o.m === 'away') o.T = 0 }
  const mode = (m, T = 20) => { o.m = m; o.T = T; o.t = 0 }
  o.flee = () => { if (o.m === 'breathe' || o.m === 'rise' || o.m === 'go' && o.pos.y > -.45 && !o.rush) { o.rush = 3; o.way = [V(o.pos.x - (o.s || 1) * .45, -1.15, o.pos.z - .15)]; mode('go') } } // away from the surface
  o.sleep = () => { o.m = 'sleep'; o.t = 0; o.pos.set(.98, 0, -1.72); o.pos.y = floorY(o.pos.x, o.pos.z) + .010; o.yaw = 2.5; o.pitch = -.05; o.v = 0; o.hidden = false; g.visible = true }
  o.step = dt => {
    if (o.m === 'sleep' && o.still) return // buried to half of its shell until spring
    o.still = o.m === 'sleep' && o.t > 2
    o.t += dt; let go = 0, f = .25, amp = .25, tgt = null, pit = null, reachUp = 0, level = 0
    if (o.m === 'away') { o.hidden = true; g.visible = false; if (W.here.turtle && o.t > o.T && W.dark < .8) { const s = R() < .5 ? -1 : 1, z = R(-1.5, -2), x = s * W.edge(z, .25); if (!W.room.free(x, -1.1, z, 1.1)) return; o.s = s; o.pos.set(x, R(-1.3, -.9), z); o.yaw = s > 0 ? PI : 0; o.way = [V(s * .75, -1.0, -1.65), V(s * .1, -.55, -1.35)]; o.plan = ['breathe', 'down', 'walk', 'go', 'exit']; o.v = .2; o.w = 0; mode('go'); g.visible = true; o.hidden = false } else return }
    // A loon or a beaver: from the surface it dives, and on the mud it stops and pulls in its head.
    const big = o.m !== 'sleep' && W.room.who(o, ['loon', 'beaver'], 1.3), tuck = big && o.m === 'walk' && W.room.gap(o, big) < .9 ? 1 : 0; if (big) o.flee(); o.tuck += (tuck - o.tuck) * ease(dt, tuck ? .10 : .9)
    if (o.m === 'sleep') { f = 0; amp = 0; pit = -.05 }
    else if (o.m === 'go') { tgt = o.way[0]; go = .22; f = 1.15; amp = 1; if (o.rush > 0) { o.rush -= dt; go = .5; f = 2.3 } else o.rush = 0; const h = o.heed.length(); if (h > .1) { go = max(go, .22 + .25 * h); f = max(f, 1.15 + h) } if (o.pos.distanceTo(tgt) < .12 || o.t > 22) { o.way.shift(); o.t = 0; if (!o.way.length) { const n = o.plan.shift(); if (n === 'breathe') { o.way = [V(o.pos.x - o.s * .12, -.05, o.pos.z - .1)]; mode('rise') } else if (n === 'down') { const x = R(-.7, .7), z = R(-1.5, -1.9); o.way = [V(x, floorY(x, z) + .07, z)]; mode('go') } else if (n === 'walk') mode('walk', R(12, 22)); else if (n === 'go') { o.way = [V(-o.s * .6, -1.2, -1.7)]; mode('go') } else { o.way = [V(-o.s * W.edge(-2.2, .4), -1.0, -2.2)]; o.end = 1; mode('go') } if (n === 'exit') o.last = 1; else if (o.last) { o.last = 0; o.way = null; mode('away', R(90, 220)); return } } if (o.last && !o.way?.length) { o.last = 0; mode('away', R(90, 220)); return } } if (o.last && abs(o.pos.x) > W.edge(o.pos.z, .2)) { o.last = 0; mode('away', R(90, 220)); return } }
    else if (o.m === 'rise') { tgt = o.way[0]; go = .16; f = .9; amp = .8; if (o.pos.y > -.075 || o.t > 15) { rippleAt(o.pos.x, o.pos.z, .7); mode('breathe', R(6, 11)) } }
    else if (o.m === 'breathe') { pit = .42; f = .28; amp = .3; reachUp = 1; o.pos.y += (-.052 - o.pos.y) * ease(dt, .5); if (o.t > o.T) { W.fx.bubbles(o.pos.clone().addScaledVector(dirOf(o.yaw, .4, V()), .1), 5, .012, .0022); o.way = [V(o.pos.x - o.s * .3, -.6, o.pos.z - .1)]; mode('go') } }
    else if (o.m === 'walk') { // along the mud, head down, looking for insects and plants
      const g0 = floorY(o.pos.x, o.pos.z); o.pos.y += (g0 + .036 - o.pos.y) * ease(dt, .4); pit = -.04; const stop = sin(o.t * .7) > .35 || o.tuck > .1; if (o.tuck > .1) o.t -= dt * .8; go = stop ? 0 : .045; f = stop ? 0 : .8; amp = .55; level = -.6; tgt = V(o.pos.x - o.s * .4, o.pos.y, o.pos.z + .15 * sin(o.t * .4)); if (!stop && R() < dt * 1.3) W.fx.silt(V(o.pos.x, g0 + .005, o.pos.z), 1, .022); if (o.t > o.T) { o.way = [V(o.pos.x - o.s * .4, -1.2, -1.6)]; mode('go') } }
    let yawT = o.yaw, pT = 0; if (tgt) { t1.copy(tgt).sub(o.pos); yawT = atan2(-t1.z, t1.x); pT = clamp(Math.asin(t1.y / max(.01, t1.length())), -.6, .7) } if (pit !== null) pT = pit; if (o.m !== 'sleep' && o.tuck < .1) { const [y, p] = W.room.steer(o, yawT, pT); yawT = y; if (pit === null) pT = clamp(p, -.9, .7) }
    const wT = clamp(wrap(yawT - o.yaw) * 1.8, -1.2, 1.2); o.w += (wT - o.w) * ease(dt, .4); o.yaw += o.w * dt; o.pitch += (pT - o.pitch) * ease(dt, .6); o.roll += (clamp(-o.w * .25, -.4, .4) + .05 * sin(o.p * 2 * PI) - o.roll) * ease(dt, .3)
    o.v += (go - o.v) * ease(dt, .5); o.p += f * dt; dirOf(o.yaw, o.pitch, t2); o.pos.addScaledVector(t2, o.v * dt); if (o.m !== 'walk' && o.m !== 'sleep') { solid(o.pos, .06, t3, -.03); o.pos.addScaledVector(t3, min(1, dt * 6)) }
    if (o.m !== 'sleep') o.pos.y += .006 * sin(o.p * 4 * PI) * dt
    const seat = ride(o, -.07, .09, .05); place(shell, seat, o.yaw, o.pitch + o.tilt * .7, o.roll + o.heel * .7); shell.updateMatrixWorld(); const set = (p, x, y, z) => p.set(x, y, z).applyMatrix4(shell.matrixWorld)
    o.hy += (.035 * reachUp + level * .02 - o.hy) * ease(dt, .4); const sway = .010 * sin(o.age = (o.age || 0) + dt * .9)
    const tk = o.m === 'sleep' ? .030 : .030 * o.tuck; amp *= 1 - .8 * o.tuck; set(neck.pts[0], .05 - tk, 0, 0); set(neck.pts[1], .070 - tk, .002 + o.hy * .3, sway * .4); set(neck.pts[2], .080 - tk, .003 + o.hy * .7, sway * .8); set(neck.pts[3], .090 - tk, .003 + o.hy, sway); neck.up.set(0, 1, 0).applyQuaternion(shell.quaternion); neck.update()
    head.position.copy(neck.pts[3]); head.rotation.set(o.roll, o.yaw - sway * 8, o.pitch + o.hy * 5, 'YZX')
    for (const l of legs) { // power stroke back with an open foot, recovery with a closed one
      const p = (o.p + l.ph) % 1, a = p < .45 ? p / .45 : 1 - (p - .45) / .55, q = .5 - .5 * cos(a * PI), pw = p < .45, A = amp
      const sw = l.front ? mix(.9, -.75, q) * A + .15 * (1 - A) : mix(.25, -1.25, q) * A - .5 * (1 - A), ex = l.x + sin(sw) * l.len, ez = l.z + l.s * cos(sw) * l.len, ey = (pw ? -.012 : .004) * A - .008
      set(l.t.pts[0], l.x * .8, -.002, l.z * .82); set(l.t.pts[1], mix(l.x, ex, .55), ey * .3, mix(l.z, ez, .62)); set(l.t.pts[2], ex, ey, ez); l.t.update()
      l.f.position.copy(l.t.pts[2]); l.f.quaternion.copy(shell.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(pw ? l.s * 1.1 * A : l.s * .15, -l.s * (PI / 2 - sw * .8) + (l.front ? 0 : -l.s * .5), 0, 'YXZ'))); l.f.scale.set(1, 1, pw ? 1 : .5)
    }
  }
  return o
}

/* Bullfrog. Floats at the edge of the pads with its legs hanging, swims with a kick and a long glide. */
function makeFrog(W) {
  const g = new T.Group(), body = new T.Group(), A = .062 // half the body length
  const skin = `float n=fbm(vL*60.);float up=vUv.y;vec3 back=mix(vec3(.055,.075,.018),vec3(.10,.13,.03),n),belly=mix(vec3(.56,.52,.34),vec3(.26,.25,.13),smoothstep(.45,.65,fbm(vL*42.)));alb=mix(back,belly,smoothstep(.52,.72,up+.08*(n-.5)));`
  body.add(new T.Mesh(loft([[-.066, .002, .006, .006, .010], [-.05, .004, .018, .016, .026], [-.015, .003, .024, .024, .036], [.018, .002, .022, .021, .035], [.044, .001, .017, .012, .029], [.060, -.001, .009, .007, .017], [.067, -.002, .002, .003, .005]], 32, 6), mat({ solid: true, bulk: 2, fd: bumpGLSL, f: skin + `float ear=length((vL.xy-vec2(.021,.009))/vec2(.0085,.0085));alb=mix(alb,vec3(.085,.075,.026),smoothstep(1.,.86,ear)*step(.02,abs(vL.z)));alb*=1.-.4*smoothstep(.10,.03,abs(ear-1.));N=bump(N,vW,.0012*n,.8);gl=.6;` })))
  const em = eyeMat('vec3(.50,.36,.07)*(.7+.5*fbm(vL*20.))', 'max(abs(vL.x)*1.1,abs(vL.y)*1.9)-.22'); for (const s of [-1, 1]) { const e = eyeball(.0082, em); e.position.set(.034, .019, s * .0195); e.rotation.y = s < 0 ? PI : 0; body.add(e) }
  const lm = mat({ solid: true, bulk: 2, f: `float n=fbm(vW*70.);alb=mix(vec3(.06,.08,.02),vec3(.12,.14,.04),n);float bar=smoothstep(.62,.75,sin(vUv.y*24.));alb=mix(alb,vec3(.025,.032,.010),bar*.7*step(abs(vUv.x-.5),.42)+0.);alb=mix(alb,vec3(.42,.38,.20),smoothstep(.36,.46,abs(vUv.x-.5))*.0+.06);alb*=.72;gl=.5;` })
  const fm = mat({ f: webF('vec3(.10,.10,.035)', 'vec3(.07,.08,.022)', 'vec3(.24,.18,.05)') })
  const hind = [-1, 1].map(s => { const t = new Tube(6, 34, 12, q => q < .42 ? mix(.0125, .0105, abs(q - .15) / .27) + .003 * sin(q / .42 * PI) : q < .78 ? mix(.0078, .0044, (q - .42) / .36) + .0032 * sin((q - .42) / .36 * PI) : .0040, lm), f = new T.Mesh(web(5, .052, .55, .08, .16), fm); g.add(t, f); return { s, t, f } })
  const fore = [-1, 1].map(s => { const t = new Tube(4, 14, 10, q => mix(.0065, .0038, q), lm), f = new T.Mesh(web(4, .017, .8, .1, .7), fm); g.add(t, f); return { s, t, f } })
  g.add(body); onLayers(g, 0, 1)
  const spots = [[-.60, -1.55, .5], [-1.35, -1.95, -.4], [1.18, -1.75, 2.4], [-.15, -1.95, 1.2]]
  const o = { L: .13, group: g, pos: V(spots[0][0], -.012, spots[0][1]), yaw: spots[0][2], pitch: .5, roll: 0, v: 0, w: 0, m: 'float', t: 0, T: R(25, 45), k: 1, spot: spots[0], kick: 9 }
  const mode = (m, T = 20) => { o.m = m; o.T = T; o.t = 0 }
  o.call = () => { if (o.m === 'float') o.T = 0; else if (o.m === 'hide') o.T = 0 }
  // It dives into the weed, away from what frightened it.
  o.flee = from => { if (o.m === 'float' || o.m === 'swim' && o.pos.y > -.5) { const k = from ? sign(o.pos.x - from.x) || 1 : 0, x = from ? clamp(o.pos.x + k * R(.4, .7), -1.5, 1.4) : R(-.5, .5), x2 = from ? clamp(x + k * R(0, .4), -1.6, 1.5) : R(-1.1, 1.1); o.fast = 1; mode('dive', 12); o.way = [V(x, -1.2, R(-1.6, -2)), V(x2, 0, R(-2, -2.5))]; o.way[1].y = floorY(o.way[1].x, o.way[1].z) + .035 } }
  o.step = dt => {
    o.t += dt; o.kick += dt; let tgt = null, rest = 0, pit = 0; const big = o.m !== 'sleep' && W.room.who(o, ['loon', 'beaver'], 1.2); if (big) { if (o.m === 'hide') o.T = max(o.T, o.t + 6); else if (!o.fast) o.flee(big.pos) }
    if (o.m === 'float') { rest = 1; pit = .55 + .05 * sin(o.t * .6); const at = t1.set(o.spot[0], -.018, o.spot[1]); o.pos.lerp(at, ease(dt, .7)); o.pos.y += .0018 * sin(U.uTime.value * 1.6) * dt * 8; o.yaw += .02 * sin(o.t * .23) * dt; if (R() < dt * .06) o.kick = .32; if (o.t > o.T) R() < .5 ? o.flee() : (o.spot = pick(spots.filter(s => s !== o.spot)), o.way = [V((o.pos.x + o.spot[0]) / 2, -.45, -1.65), V(o.spot[0], -.05, o.spot[1])], mode('swim', 14)) }
    else if (o.m === 'sleep') { rest = .8; pit = .06; const y = floorY(o.pos.x, o.pos.z) + .022; o.pos.y += (y - o.pos.y) * ease(dt, .3) }
    else if (o.m === 'hide') { rest = .8; pit = .1; const y = floorY(o.pos.x, o.pos.z) + .030; o.pos.y += (y - o.pos.y) * ease(dt, .3); if (o.t > o.T) { o.spot = pick(spots); o.way = [V(o.spot[0] * .8, -.7, -1.6), V(o.spot[0], -.05, o.spot[1])]; W.fx.silt(o.pos, 3, .03); mode('swim', 16) } }
    else { tgt = o.way[0]; const far = o.pos.distanceTo(tgt); if (far < .11 || o.m === 'dive' && o.way.length > 1 && o.pos.y < tgt.y + .3 || o.t > o.T && far < .22 || o.t > 40) { o.way.shift(); if (!o.way.length) { if (o.m === 'swim') { rippleAt(o.pos.x, o.pos.z, .8); mode('float', R(30, 80)) } else { W.fx.silt(o.pos, 8, .05); mode('hide', R(14, 35)) } return } } const every = o.fast ? .55 : .95; if (o.kick > every) { o.kick = 0; if (o.t > 1.5) o.fast = 0 } }
    const K = o.kick, thrust = K < .20 ? 1 : 0; if (tgt) { t1.copy(tgt).sub(o.pos); const y = atan2(-t1.z, t1.x), p = clamp(Math.asin(t1.y / max(.01, t1.length())), -1.1, 1.0), [y2, p2] = W.room.steer(o, y, p); o.w += (clamp(wrap(y2 - o.yaw) * 4, -3, 3) - o.w) * ease(dt, .2); o.yaw += o.w * dt; o.pitch += (p2 - o.pitch) * ease(dt, .25) } else { o.w = 0; o.pitch += (pit - o.pitch) * ease(dt, .6) }
    o.v += ((tgt && thrust ? .95 : 0) - o.v) * ease(dt, thrust ? .10 : .75); dirOf(o.yaw, o.pitch, t2); if (!rest) { o.pos.addScaledVector(t2, o.v * dt); solid(o.pos, .03, t3, -.03); o.pos.addScaledVector(t3, min(1, dt * 6)) }
    // Leg: 0 folded, 1 straight. Kick fast, glide long, fold slowly.
    const ext = rest ? 0 : K < .20 ? ss(K, 0, .20) : K < .55 ? 1 : 1 - ss(K, .55, .92); o.e = mix(o.e ?? 0, ext, ease(dt, .03)); o.rest = mix(o.rest ?? 1, rest, ease(dt, .3))
    const seat = ride(o, -.05, .06, .03); place(body, seat, o.yaw, o.pitch + o.tilt * .7, o.heel * .7); body.updateMatrixWorld(); const set = (p, x, y, z) => p.set(x, y, z).applyMatrix4(body.matrixWorld)
    const low = o.m === 'hide' || o.m === 'sleep' ? 1 : 0; o.low = mix(o.low ?? 0, low, ease(dt, .3))
    for (const { s, t, f } of hind) {
      const e = o.e, r = o.rest * (1 - o.low), sw = .006 * sin(o.t * .8 + s) * r + (K < .8 && rest ? .02 * sin(K * 4) : 0)
      // Hanging legs are half open and trail below and behind the body.
      const knee = [mix(mix(-.020, -.098, e), -.075, r), mix(-.004, -.026, r), s * (mix(mix(.052, .026, e), .046, r))], ank = [mix(mix(-.062, -.148, e), -.118, r) - sw, mix(-.005, -.020, r) + sw, s * mix(mix(.022, .022, e), .072, r)], toe = [mix(mix(-.055, -.178, e), -.146, r) - sw, mix(-.007, -.036, r) + sw, s * mix(mix(.045, .026, e), .060, r)]
      const P = t.pts; set(P[0], -.048, 0, s * .012); set(P[1], mix(-.048, knee[0], .5), knee[1] * .4 + .002, mix(s * .016, knee[2], .55)); set(P[2], ...knee); set(P[3], (knee[0] + ank[0]) / 2, (knee[1] + ank[1]) / 2, (knee[2] + ank[2]) / 2); set(P[4], ...ank); set(P[5], ...toe); t.update()
      f.position.copy(P[5]); const d = t3.copy(P[5]).sub(P[4]).normalize(); f.quaternion.setFromUnitVectors(V(1, 0, 0), d).multiply(new T.Quaternion().setFromAxisAngle(V(1, 0, 0), s * (thrust && !rest ? 1.2 : .5))); f.scale.set(1, 1, rest ? .75 : K < .22 ? 1.15 : .45)
    }
    for (const { s, t, f } of fore) { const r = o.rest, P = t.pts; set(P[0], .022, -.008, s * .022); set(P[1], mix(.008, .022, r), -.016, s * mix(.032, .046, r)); set(P[2], mix(-.012, .034, r), -.020 - .01 * r, s * mix(.032, .052, r)); set(P[3], mix(-.026, .046, r), -.020 - .018 * r, s * mix(.028, .046, r)); t.update(); f.position.copy(P[3]); f.quaternion.setFromUnitVectors(V(1, 0, 0), t3.copy(P[3]).sub(P[2]).normalize()); f.scale.set(1, 1, mix(.4, 1, r)) }
  }
  return o
}

/* American eel. Hides by day and hunts along the mud at night. Swims with its whole body. */
function makeEel(W) {
  const L = .70, N = 22, m = mat({ bulk: 2, fd: bumpGLSL, f: `float a=abs(vUv.x-.5)*2.;float up=1.-a;alb=mix(vec3(.040,.040,.018),vec3(.42,.36,.15),smoothstep(.52,.80,1.-abs(vUv.x*2.-1.)));alb*=.85+.3*fbm(vW*50.);gl=.75;sil=.07;` })
  const body = new Tube(N, 70, 16, t => .019 * pow(sin(PI * min(1, .075 + t * .95)), .55) * (1 - .45 * t) + .0015, m, t => 1 - .55 * ss(t, .35, 1)), g = new T.Group()
  const finG = new T.PlaneGeometry(1, 1, 60, 1), fin = new T.Mesh(finG, mat({ f: `alb=mix(vec3(.05,.048,.02),vec3(.16,.13,.05),abs(vUv.y-.5)*2.);tr=alb*.8;gl=.3;` })), em = eyeMat('vec3(.40,.32,.12)', 'r-.45'), eyes = [-1, 1].map(s => { const e = eyeball(.0042, em); e.s = s; g.add(e); return e })
  const pf = [-1, 1].map(s => { const f = new T.Mesh(web(4, .024, .6, .1, .05), fin.material); f.s = s; g.add(f); return f })
  g.add(body, fin); onLayers(g, 0, 1); g.visible = false
  const o = new Fish({ L, pos: V(8, -1.9, -3), turn: 1.4, r: .03, top: .4 }); Object.assign(o, { group: g, m: 'away', T: R(90, 300), hidden: true, ph: 0, trail: [] })
  o.call = () => { if (o.m === 'away') { o.T = 0; o.forced = true } }
  o.go2 = dt => {
    o.t += dt * 0
    o.clock = (o.clock || 0) + dt
    if (o.m === 'away') { g.visible = false; o.hidden = true; if (o.clock > o.T && W.here.eel && (W.dark > .62 || o.forced)) { const s = R() < .5 ? -1 : 1, z = R(-1.5, -1.9); if (!W.room.free(s * W.edge(z, .4), floorY(s * W.edge(z, .4), z), z, .9)) return; o.forced = false; o.s = s; o.pos.set(s * W.edge(z, .4), 0, z); o.pos.y = floorY(o.pos.x, z) + .05; o.yaw = s > 0 ? PI : 0; o.v = 0; o.trail = []; for (let i = 0; i < 200; i++) o.trail.push(V(o.pos.x + s * i * .006, o.pos.y, z)); o.way = [1.1, .5, -.1, -.7, -1.3].map(x => V(s * x, 0, z + R(-.3, .25))); o.way.push(V(-s * W.edge(z - .4, .9), 0, z - .4)); o.m = 'go'; o.clock = 0; g.visible = true; o.hidden = false } else return }
    const w = o.way[0], y = floorY(o.pos.x, o.pos.z); o.toward(w); o.dir.y = clamp((y + .045 - o.pos.y) * 5, -.4, .4); const pause = sin(o.clock * .55) > .72; o.go = pause ? .06 : .42; o.nose = pause ? -.22 : 0
    if (hypot(w.x - o.pos.x, w.z - o.pos.z) < .14) { o.way.shift(); if (!o.way.length) { o.m = 'away'; o.clock = 0; o.T = R(400, 1200); return } }
    o.step(dt); let e = 0; while ((e = o.trail[0].distanceTo(o.pos)) > .006) { const p = o.trail.pop(); o.trail.unshift(p.copy(o.trail[0]).lerp(o.pos, .006 / e)) } // one point each 6 mm, so that the body keeps its length at each speed
    o.ph += dt * 2 * PI * (.35 + 1.7 * o.v / L)
    // The body follows the path of the head, with a wave that grows toward the tail.
    const P = body.pts, at = d => { if (d < e) return t1.copy(o.pos).lerp(o.trail[0], d / e); const k = (d - e) / .006, i = min(198, k | 0); return t1.copy(o.trail[i]).lerp(o.trail[i + 1], k - i) }
    for (let i = 0; i < N; i++) { const s = i / (N - 1), d = s * L, a = at(d).clone(), b = at(d + .02); t2.copy(a).sub(b).normalize(); const A = (.006 + .040 * s) * clamp(.35 + 2.2 * o.v / L, .3, 1), z = A * sin(o.ph - s * 2 * PI * 1.35); P[i].set(a.x - t2.z * -z, a.y, a.z + t2.x * -z) }
    body.update()
    const F = finG.attributes.position; for (let i = 0; i <= 60; i++) { const s = i / 60, t = .30 + .70 * s; body.curve.getPoint(t, t1); const h = body.rad(t) * (1 + .75 * ss(s, 0, .15)) + .008 * ss(s, .85, 1) * (1 - ss(s, .97, 1) * .9), h2 = t > .42 ? h : body.rad(t) * .8; F.setXYZ(i, t1.x, t1.y + h, t1.z); F.setXYZ(61 + i, t1.x, t1.y - h2, t1.z) } F.needsUpdate = true; finG.computeVertexNormals()
    body.curve.getPoint(.028, t1); body.curve.getPoint(.0, t2); t3.copy(t2).sub(t1).normalize(); const sx = -t3.z, sz = t3.x; for (const e of eyes) { e.position.set(t1.x + sx * e.s * .0085, t1.y + .006, t1.z + sz * e.s * .0085); e.lookAt(t2.set(e.position.x + sx * e.s, e.position.y, e.position.z + sz * e.s)) }
    body.curve.getPoint(.14, t1); body.curve.getPoint(.20, t2); for (const f of pf) { f.position.set(t1.x + sx * f.s * .014, t1.y - .002, t1.z + sz * f.s * .014); f.rotation.set(0, o.yaw + PI - f.s * (.5 + .3 * sin(o.clock * 5 + f.s)), .2, 'YXZ'); f.scale.set(1, 1, .8) }
    if (pause && R() < dt * 1.5) W.fx.silt(V(o.pos.x, y + .01, o.pos.z), 1, .025)
  }
  return o
}

/* Bullfrog tadpoles graze on algae and move in short wriggles. */
function makeTadpoles(W, scene) {
  const n = 9, st = loft([[.5, 0, .02, .02, .03], [.44, 0, .10, .10, .13], [.28, 0, .15, .16, .19], [.10, 0, .13, .13, .15], [0, .01, .07, .07, .06], [-.12, .01, .05, .05, .025], [-.35, .01, .03, .03, .010], [-.6, .01, .008, .008, .003]], 20, 4)
  const f = new T.PlaneGeometry(.62, 1, 20, 2), p = f.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), u = (.31 - x) / .62, y = p.getY(i) * 2 * .12 * pow(sin(PI * min(1, .06 + u * .94)), .7); p.setXYZ(i, .02 - u * .64, .01 + y, 0) } f.computeVertexNormals()
  const geo = join([st, f]), S = Array.from({ length: n }, () => [R(), 0, 0, 0]); attr(geo, 'sd', 4, S.flat()); const A = geo.attributes.sd; A.setUsage(T.DynamicDrawUsage)
  const m = mat({ vd: 'attribute vec4 sd;', v: `float s=max(0.,.12-position.x);float a=.55*s*sd.y*sin(sd.z-s*7.);vec3 q=position;q.z+=a;P=(M*vec4(q,1.)).xyz;vX=sd;`, f: `float n=fbm(vL*26.);float up=vUv.y;alb=mix(vec3(.075,.080,.030),vec3(.34,.31,.18),smoothstep(.55,.85,up)*step(-.05,vL.x));alb*=.7+.6*n;alb=mix(alb,vec3(.018),smoothstep(.62,.70,fbm(vL*60.))*.8);if(vL.x<-.02){tr=vec3(.20,.17,.07);}float e=length((vL.xy-vec2(.34,.065))/vec2(.035));alb=mix(alb,vec3(.30,.22,.05),smoothstep(1.1,.9,e)*step(.09,abs(vL.z)));alb=mix(alb,vec3(.004),smoothstep(.75,.6,e)*step(.09,abs(vL.z)));gl=.4;` })
  const I = new T.InstancedMesh(geo, m, n), o = new T.Object3D(); I.frustumCulled = false; I.layers.enable(1); scene.add(I)
  const d = LOG.b.clone().sub(LOG.a), T0 = Array.from({ length: n }, (_, i) => { const a = { L: R(.055, .085), i, log: i < 6, u: R(.14, .5), th: R(-.6, .7), yaw: R(6.28), go: 0, wait: R(2, 9), ph: 0, amp: 0, pos: V(), hidden: false }; if (!a.log) { a.x = R(-.6, .6); a.z = R(-1.5, -2) } return a })
  return { list: T0, step(dt) {
    T0.forEach((a, i) => {
      if ((a.shy = (a.shy || 0) - dt) < 0) { a.shy = .3; for (const { o, here, ends, r } of W.room.all) if (here && a.go <= 0 && o.pos.distanceTo(a.pos) < 1 && min(ends[0].distanceTo(a.pos), ends[1].distanceTo(a.pos), o.pos.distanceTo(a.pos)) < .13 + r) { a.wait = 0; a.shy = 1 } } // it darts away from a larger animal
      a.wait -= dt; if (a.wait < 0) { a.go = R(.25, .7); a.wait = R(3, 14) / W.act; a.yaw += R(-1.4, 1.4); a.sp = R(.5, 1.6) } if (a.go > 0) a.go -= dt; const on = a.go > 0 ? 1 : 0; a.amp += (on - a.amp) * ease(dt, .07); a.ph += dt * (6 + 46 * a.amp); const v = a.amp * a.L * 2.6 * dt
      if (a.log) { a.u = clamp(a.u + cos(a.yaw) * v / 3.9, .12, .55); a.th = clamp(a.th + sin(a.yaw) * v / LOG.r, -.9, 1.0); const p = o.position.copy(LOG.a).addScaledVector(d, a.u); p.y += .10 * sin(a.u * PI) - .02 + cos(a.th) * LOG.r * 1.12 + .004; p.z += .06 * sin(a.u * 5) + sin(a.th) * LOG.r * 1.16; o.rotation.set(-a.th * .0, atan2(-d.z, d.x) - a.yaw * .25, .55 * cos(a.yaw * .25), 'YZX') }
      else { a.x = clamp(a.x + cos(a.yaw) * v, -1.2, 1.2); a.z = clamp(a.z - sin(a.yaw) * v, -2.4, -1.35); o.position.set(a.x, floorY(a.x, a.z) + a.L * .16 + .004, a.z); o.rotation.set(0, a.yaw, -.10) }
      a.pos.copy(o.position); o.scale.setScalar(a.L); o.updateMatrix(); I.setMatrixAt(i, o.matrix); A.setXYZW(i, S[i][0], a.amp * .8, a.ph, 0)
    }); I.instanceMatrix.needsUpdate = true; A.needsUpdate = true
  } }
}

/* Bald eagle. From below: a shadow that crosses the beams and, at times, the feet that take a fish. */
function makeEagle(W, scene) {
  const s = new T.Shape(), half = [[.42, 0], [.36, .07], [.20, .10], [.22, .35], [.16, .72], [.05, 1.0], [-.02, 1.04], [-.08, .98], [-.06, .9], [-.13, .88], [-.11, .78], [-.17, .72], [-.15, .4], [-.12, .12], [-.38, .17], [-.44, 0]]; half.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));[...half].reverse().slice(1, -1).forEach(([x, y]) => s.lineTo(x, -y))
  const sh = new T.Mesh(new T.ShapeGeometry(s).rotateX(-PI / 2), new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(.92);}' })); sh.layers.set(2); sh.frustumCulled = false; sh.visible = false; scene.add(sh)
  const g = new T.Group(), sk = mat({ fd: bumpGLSL, f: `float r=sin(vUv.y*150.);alb=vec3(.62,.40,.045)*(.8+.3*fbm(vW*90.));N=bump(N,vW,.0006*r,1.);gl=.4;` }), cl = mat({ f: 'alb=vec3(.012);gl=.8;' }), fe = mat({ fd: bumpGLSL, f: `float n=fbm(vec3(vUv.x*24.,vUv.y*7.,2.));alb=vec3(.045,.028,.014)*(.6+.9*n);N=bump(N,vW,.004*n,1.);gl=.1;` })
  const feet = [-1, 1].map(q => { const f = new T.Group(); const leg = new Tube(3, 12, 14, t => mix(.0125, .0115, t), sk); leg.pts[0].set(-.03, .17, 0); leg.pts[1].set(-.012, .08, 0); leg.pts[2].set(0, 0, 0); leg.update(); const tr = new Tube(3, 14, 18, t => mix(.052, .018, t), fe); tr.pts[0].set(-.11, .34, 0); tr.pts[1].set(-.065, .23, 0); tr.pts[2].set(-.026, .145, 0); tr.update(); f.add(leg, tr); f.toes = [[0, 1], [.62, .92], [-.62, .92], [PI, .72]].map(([a, l]) => { const t = new Tube(4, 16, 10, k => mix(.0098, .0062, k), sk), c = new Tube(3, 10, 8, k => mix(.0056, .0004, k), cl); f.add(t, c); return { a, l, t, c } }); f.position.z = q * .055; g.add(f); return f })
  g.visible = false; onLayers(g, 0, 1); scene.add(g)
  const o = { L: .5, pos: V(0, 9, 0), hidden: true, t: 0, T: R(120, 240), m: 'away' }
  const curl = k => { for (const f of feet) for (const { a, l, t, c } of f.toes) { const L = .062 * l, dir = [cos(a), sin(a)], P = (p, r, y) => p.set(dir[0] * r, y, dir[1] * r); P(t.pts[0], 0, 0); P(t.pts[1], L * .4, -.004 - .006 * k); P(t.pts[2], L * mix(.75, .62, k), mix(-.004, -.030, k)); P(t.pts[3], L * mix(1, .60, k), mix(-.012, -.054, k)); t.update(); const e = t.pts[3]; c.pts[0].copy(e); P(c.pts[1], L * mix(1.18, .46, k), e.y - .016); P(c.pts[2], L * mix(1.22, .26, k), e.y - mix(.034, .020, k)); c.update() } }
  curl(0)
  o.call = strike => { if (o.m === 'away') { o.T = 0; o.want = strike } }
  o.step = dt => {
    o.t += dt
    if (o.m === 'away') { if (W.here.eagle && o.t > o.T && W.dark < .6) { o.m = 'pass'; o.t = 0; const a = o.a = R(-.5, .5) + (R() < .5 ? PI : 0); sh.rotation.y = a; o.strike = !W.iced && (o.want ?? R() < .35) && W.loon.hidden && W.beaver.hidden; o.want = undefined; const near = o.strike && [...W.perch.fish].filter(f => !f.hidden && abs(f.pos.x) < 1.6 && f.pos.z > -3).sort((p, q) => q.pos.y - p.pos.y)[0]; o.fish = near || null; o.c = near ? V(near.pos.x, 0, near.pos.z) : V(R(-.6, .6), 0, R(-1.7, -2.4)); if (o.strike) o.c.z = clamp(o.c.z, -1.85, -1.4); sh.visible = true } return }
    if (o.m === 'pass') { // about 9 m/s over the water
      const x = -4.5 + o.t * 8; sh.position.set(o.c.x + cos(o.a) * x, 0, o.c.z - sin(o.a) * x); if (!o.scared && !o.strike && x > -1.2) { o.scared = 1; W.perch.scare(sh.position.clone().setY(-.3), 1.5); W.fry.scare(sh.position.clone().setY(-.1), 1.4); W.frog?.flee(); W.turtle.flee(); if (R() < .6) W.loon.flee() } if (x > 4.8) { sh.visible = false; o.scared = 0; if (o.strike) { o.m = 'gap'; o.t = 0; if (o.fish && !o.fish.hidden) { o.lure = o.fish } } else { o.m = 'away'; o.t = 0; o.T = R(260, 620) } } }
    else if (o.m === 'gap') { // it turns and comes back low
      const f = o.lure; if (f && !f.hidden) { f.busy = .2; f.dir.set(o.c.x - f.pos.x, -.17 - f.pos.y, o.c.z - f.pos.z).normalize(); f.go = 1.6 } if (o.t > 2.4 && !(W.loon.hidden && W.beaver.hidden && W.room.free(o.c.x, 0, o.c.z, .7))) { sh.visible = false; o.m = 'away'; o.t = 0; o.T = R(120, 300); return } if (o.t > 2.4) { o.m = 'grab'; o.t = 0; o.b = R() < .5 ? 0 : PI; if (f && !f.hidden && hypot(f.pos.x - o.c.x, f.pos.z - o.c.z) < .7) { o.c.set(f.pos.x, 0, f.pos.z); o.catch = f } else o.catch = null; g.visible = true; sh.visible = true } }
    else if (o.m === 'grab') { const k = o.t / .62, d = -.30 * sin(PI * clamp(k, 0, 1)) + .10 * (1 - 2 * min(1, abs(k - .5) * 2)), x = (k - .5) * .85, D = V(cos(o.b), 0, -sin(o.b)); g.rotation.set(0, o.b, mix(.75, -.55, k), 'YZX'); g.position.set(o.c.x + D.x * x, min(.22, .20 + d * 1.35), o.c.z + D.z * x); curl(ss(k, .42, .56)); sh.position.set(o.c.x + D.x * x * 1.3, 0, o.c.z + D.z * x * 1.3); sh.rotation.y = o.b
      if (!o.hit && k > .16) { o.hit = 1; rippleAt(g.position.x, g.position.z, 4); W.fx.bubbles(g.position.clone().setY(-.06), 90, .11, .0075); W.scare(g.position, 1.7); W.frog?.flee() } if (k > .2 && k < .8 && R() < .7) W.fx.bubbles(g.position, 5, .06, .005)
      if (o.catch && k > .5) { const f = o.catch; f.busy = .3; f.go = 0; f.pos.copy(g.position).y -= .055; f.yaw = o.b; f.pitch = .1; f.amp = 1.2; f.phase += dt * 60 } if (k > 1.15) { if (o.catch) W.eat(o.catch); rippleAt(g.position.x, g.position.z, 3); g.visible = sh.visible = false; o.hit = o.scared = 0; o.m = 'away'; o.t = 0; o.T = R(300, 700) } }
  }
  return o
}

/* Water striders stand on the film. Each foot makes a small dimple that throws a dark spot.
   They feel the waves of an animal at the surface and dart away from it in short strokes. */
function makeStriders(scene, W) {
  const n = 7, L = Array.from({ length: n }, () => ({ x: R(-1.4, 1.2), z: R(-1.2, -2.6), a: R(6.28), v: 0, w: R(3), s: R(.8, 1.2), f: 0 })), g = new T.BufferGeometry(), v = []
  const seg = (x0, z0, x1, z1, w) => { const d = hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / d * w, nz = (x1 - x0) / d * w; v.push(x0 - nx, 0, z0 - nz, x1 - nx, 0, z1 - nz, x1 + nx, 0, z1 + nz, x0 - nx, 0, z0 - nz, x1 + nx, 0, z1 + nz, x0 + nx, 0, z0 + nz) }
  seg(-.006, 0, .006, 0, .0012); for (const s of [-1, 1]) { seg(.001, 0, .010, s * .013, .0003); seg(-.002, 0, -.014, s * .012, .0003); seg(.004, 0, .010, s * .004, .0003); for (const [x, z] of [[.010, .013], [-.014, .012], [.010, .004]]) for (let k = 0; k < 6; k++) { const a = k / 6 * 2 * PI, b = (k + 1) / 6 * 2 * PI, r = .0022; v.push(x, 0, s * z, x + cos(a) * r, 0, s * z + sin(a) * r, x + cos(b) * r, 0, s * z + sin(b) * r) } }
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(v.map((_, i) => i % 3 === 1 ? -1 : 0), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(v.length / 3 * 2), 2))
  const m = new T.InstancedMesh(g, mat({ f: `if(uMir==2.){gl_FragColor=vec4(.8);return;}alb=vec3(.02,.016,.010);gl=.1;` }), n), o = new T.Object3D(); m.frustumCulled = false; m.layers.enable(2); scene.add(m)
  let way = 0, calm = 1
  const near = s => { // how near an animal at the surface is, from 0 to 1
    let u = 0; for (const b of W.room.all) if (b.here && b.o.pos.y > -.22) for (let i = 1; i < b.ends.length; i++) {
      const p = b.ends[i - 1], x = b.ends[i].x - p.x, z = b.ends[i].z - p.z, k = clamp(((s.x - p.x) * x + (s.z - p.z) * z) / (x * x + z * z + 1e-9), 0, 1), dx = s.x - p.x - x * k, dz = s.z - p.z - z * k, q = 1 - (hypot(dx, dz) - b.r) / (.20 + .4 * (b.o.v || 0)); if (q > u) { u = q; way = atan2(-dz, dx) }
    }
    return min(u, 1)
  }
  return { mesh: m, L, step(dt) { if (!m.visible) return; calm += ((U.uSea.value.x + U.uSea.value.y > .13 ? 0 : 1) - calm) * ease(dt, 4); /* in wind they go to a quiet place at the shore */ L.forEach((s, i) => { s.w -= dt; s.f -= dt; const u = near(s); if (u > 0 && s.f < 0) { s.a = way + R(-.35, .35); s.v = .55 + .7 * u; s.f = R(.10, .22); s.w = R(.5, 1.6); rippleAt(s.x, s.z, .2) } if (s.w < 0) { s.w = R(.5, 3.5); s.v = R(.25, .6); s.a += R(-.9, .9); if (hypot(s.x, s.z + 1.9) > 1.3) s.a = atan2(-(-1.9 - s.z), -s.x); rippleAt(s.x, s.z, .16) } s.v *= exp(-dt * 4.5); s.x += cos(s.a) * s.v * dt; s.z -= sin(s.a) * s.v * dt; o.position.set(s.x, waveHeight(s.x, s.z) - .0015, s.z); o.rotation.y = s.a; o.scale.setScalar(s.s * (calm < .02 ? 1e-4 : calm)); o.updateMatrix(); m.setMatrixAt(i, o.matrix) }); m.instanceMatrix.needsUpdate = true } }
}

export function makeCreatures(scene, W) {
  const loon = W.loon = makeLoon(W), turtle = W.turtle = makeTurtle(W), frog = W.frog = makeFrog(W), eel = W.eel = makeEel(W), eagle = W.eagle = makeEagle(W, scene), beaver = W.beaver = makeBeaver(W), tad = makeTadpoles(W, scene), str = W.striders = makeStriders(scene, W)
  for (const c of [loon, turtle, frog, eel, beaver]) scene.add(c.group)
  return {
    calls: { 'Loon': () => W.here.loon && loon.call(), 'Painted turtle': () => W.here.turtle && turtle.call(), 'Bullfrog': () => W.here.frog && frog.call(), 'Eagle': () => W.here.eagle && eagle.call(true), 'Eel (night)': () => W.here.eel && eel.call(), 'Beaver': () => beaver.call() },
    bodies: () => [loon, turtle, eel, beaver, beaver.hidden ? beaver : beaver.rear],
    season(e) {
      const h = W.here, away = o => { o.m = 'away'; o.t = 0; o.hidden = true; o.group.visible = false }
      str.mesh.visible = h.striders; if (!h.loon) { away(loon); loon.under = false }
      if (h.turtle) { if (turtle.m === 'sleep') { away(turtle); turtle.T = R(8, 30) } } else if (e.water <= 8) turtle.sleep(); else away(turtle)
      if (h.frog) { if (frog.m === 'sleep') { frog.m = 'float'; frog.t = 0; frog.T = R(25, 45); frog.pos.set(frog.spot[0], -.018, frog.spot[1]) } } else { frog.m = 'sleep'; frog.t = 0; frog.v = 0; frog.pos.set(-.62, floorY(-.62, -1.42) + .022, -1.42); frog.yaw = .4 }
      beaver.away(); if (!h.eel && eel.m !== 'away') { eel.m = 'away'; eel.clock = 0 }
    },
    step(dt, t) { loon.step(dt); turtle.step(dt); frog.step(dt); eel.go2(dt); eagle.step(dt); beaver.step(dt); tad.step(dt); str.step(dt) }
  }
}
