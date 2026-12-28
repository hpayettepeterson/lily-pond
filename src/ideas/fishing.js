import * as T from 'three'
import { U, glsl, Paint } from '../water.js'
import { mat, join, onLayers } from '../mat.js'
import { V, R, clamp, mix, ss, wrap, ease, solid, Tube, rippleAt, floorY } from '../actors.js'
import { el, picker, clock, words } from './bar.js'
import { finger, away } from './panel.js'
import { waveHeight } from '../waves.js'
const { sin, cos, PI, hypot, max, min, exp, abs, sqrt, atan2, asin, round, floor, log10, pow } = Math

// Fishing. The mouse or a finger is the rod: the lure follows on a line. The fish decide.
const PZ = -1.42 // the lure stays in this plane, in metres in front of the eye
const HX = -.12, HR = .127 // the hole in the ice: a 10-inch auger
// Each lure moves in its own way, and the bass want to see it move like that.
export const LURES = {
  worm: { name: 'Soft worm', L: .15, sink: .16, vmax: 1.5, tau: .11, soft: .16, hint: 'The soft worm sinks slowly. Lift it a little, then let it sink. Bass often take it while it sinks.', next: 'Lift the worm a little, then let it sink.' },
  plug: { name: 'Minnow plug', L: .09, sink: .02, vmax: .85, tau: .16, soft: .42, swims: true, hint: 'The minnow plug swims like a small fish. Keep it moving at an even speed.', next: 'Keep the lure swimming.' },
  popper: { name: 'Popper', L: .062, sink: 0, vmax: 1.7, tau: .07, soft: .16, hint: 'The popper floats. Give it a short pull, then wait until the rings are gone. Best in the evening.', next: 'Give the popper a short pull, then wait.' },
  jig: { name: 'Ice jig', L: .046, sink: .42, vmax: 1.3, tau: .07, soft: .16, hint: 'Lift the jig a little, then let it sink. Fish are slow in cold water.', next: 'Lift the jig a little, then let it sink.' }
}

/* ---- the lures ---- */
const lathe = (prof, seg = 44, ring = 20, flat = 1, cup = 0) => {
  const p = [], uv = [], ix = [], N = ring + 1
  for (let i = 0; i <= seg; i++) for (let j = 0; j <= ring; j++) { const t = i / seg, a = j / ring * 2 * PI, r = prof(t); p.push(t - .5, r * cos(a), r * sin(a) * flat); uv.push(j / ring, t); if (i < seg && j < ring) { const k = i * N + j; ix.push(k, k + N, k + 1, k + 1, k + N, k + N + 1) } }
  if (cup) { const r = prof(1), b = p.length / 3; for (let k = 0; k <= 5; k++) for (let j = 0; j <= ring; j++) { const q = 1 - k / 5, a = j / ring * 2 * PI; p.push(.5 - cup * (1 - q * q), r * q * cos(a), r * q * sin(a) * flat); uv.push(j / ring, 2); if (k < 5 && j < ring) { const m = b + k * N + j; ix.push(m, m + N, m + 1, m + 1, m + N, m + N + 1) } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g
}
const hook = (n, s) => join(Array.from({ length: n }, (_, i) => { const g = new T.TubeGeometry(new T.CatmullRomCurve3([[0, .002], [0, -.012], [.0006, -.0175], [.0040, -.0208], [.0080, -.0185], [.0092, -.0125]].map(([x, y]) => V(x * s, y * s, 0))), 22, .00055 * s, 6); g.rotateY(i / n * 2 * PI + .5); return g }))
const steel = () => mat({ bulk: true, f: 'alb=vec3(.045,.042,.038);gl=.95;sil=.35;' })

function makeLures(scene) {
  const all = {}, box = k => { const g = new T.Group(); g.visible = false; scene.add(g); return all[k] = g }
  { // worm: a stick bait, hooked through the middle
    const g = box('worm'), rad = t => .0046 * min(1, sqrt(t * 9) * .8 + .15, sqrt((1 - t) * 9) * .8 + .15) * (abs(t - .56) < .045 ? 1.13 : 1)
    g.body = new Tube(7, 46, 12, rad, mat({ f: `float n=fbm(vec3(vUv*vec2(9.,60.),3.));alb=mix(vec3(.085,.094,.026),vec3(.046,.052,.017),n);alb=mix(alb,vec3(.008),step(.66,vn(vec3(vUv*vec2(14.,110.),9.))));gl=.55;tr=vec3(.030,.034,.010);` })); g.hook = new T.Mesh(hook(1, 1.25), steel()); g.add(g.body, g.hook)
  }
  { // minnow plug: diving lip, two treble hooks
    const g = box('plug'), b = new T.Mesh(lathe(t => .092 * pow(max(0, sin(PI * pow(min(1, t * .985 + .012), .88))), .72) + .004, 48, 22, .74), mat({ bulk: true, f: `
      float y=vL.y,x=vL.x,back=smoothstep(.012,.058,y),bel=smoothstep(-.040,-.072,y),bars=smoothstep(.25,.75,.5+.5*sin(x*46.))*smoothstep(-.02,.03,y)*(1.-back)*step(x,.22);
      float sc=smoothstep(.35,.5,length(fract(vec2(x*46.+floor(y*70.)*.5,y*70.))-.5));
      alb=mix(vec3(.13,.13,.105)*(1.-.22*sc),vec3(.020,.034,.014),back);alb=mix(alb,vec3(.040,.055,.025),bars*.7);alb=mix(alb,vec3(.18,.080,.024),bel);sil=.42*(1.-back)*(1.-bel);gl=.95;
      float e=length(vL.xy-vec2(.335,.018));alb=mix(alb,vec3(.36,.29,.08),smoothstep(.027,.024,e));alb=mix(alb,vec3(.004),smoothstep(.016,.013,e));if(e<.027)sil=0.;
      float gi=abs(length(vL.xy-vec2(.36,.0))-.125);alb=mix(alb,vec3(.30,.035,.018),smoothstep(.010,.004,gi)*step(x,.27)*step(-.05,y)*step(y,.03));` }))
    const lip = new T.CircleGeometry(.105, 20, -PI / 2, PI); lip.scale(1.25, 1, 1); lip.rotateX(PI / 2); lip.rotateZ(-.72); lip.translate(.455, -.022, 0)
    const lm = new T.Mesh(lip, mat({ f: 'alb=vec3(.16,.16,.13);tr=vec3(.30,.30,.24);gl=1.;' })), h1 = new T.Mesh(hook(3, .8 / .09), steel()), h2 = new T.Mesh(hook(3, .8 / .09), steel()); h1.position.set(.10, -.088, 0); h2.position.set(-.50, -.01, 0); h2.rotation.z = -.9
    const s = new T.Group(); s.scale.setScalar(.09); s.add(b, lm, h1, h2); g.add(s); g.h1 = h1; g.h2 = h2
  }
  { // popper: cupped face, frog colours, feathers at the tail
    const g = box('popper'), b = new T.Mesh(lathe(t => .165 * pow(t, .55) * (1 - .10 * sin(PI * t)) + .012, 34, 22, 1, .12), mat({ bulk: true, f: `
      float back=smoothstep(-.03,.05,vL.y);alb=mix(vec3(.105,.10,.055),vec3(.034,.060,.012),back);float s=vn(vL*17.+4.);alb=mix(alb,vec3(.012,.020,.008),smoothstep(.60,.68,s)*back);gl=.95;
      float e=length(vec2(vL.x-.24,vL.y-.075));alb=mix(alb,vec3(.22,.16,.02),smoothstep(.052,.046,e));alb=mix(alb,vec3(.004),smoothstep(.028,.022,e));if(vUv.y>1.5)alb=vec3(.42,.030,.018);` }))
    const f = []; for (let k = 0; k < 16; k++) { const p = new T.PlaneGeometry(.72 * R(.7, 1.1), .035, 8, 1); p.translate(-.36, 0, 0); const P = p.attributes.position, a = R(6.28), s = R(.03, .22); for (let i = 0; i < P.count; i++) { const x = -P.getX(i); P.setY(i, P.getY(i) * sin(PI * clamp(x * 1.2 + .1, 0, 1)) + cos(a) * s * x); P.setZ(i, sin(a) * s * x) } p.rotateX(a * .5); p.translate(-.47, 0, 0); p.computeVertexNormals(); f.push(p) }
    const fe = new T.Mesh(join(f), mat({ f: 'float n=vn(vL*22.);alb=mix(vec3(.075,.07,.042),vec3(.018,.022,.008),step(.55,n)*.8);tr=alb*.5;' })), h1 = new T.Mesh(hook(3, .75 / .062), steel()), h2 = new T.Mesh(hook(3, .75 / .062), steel()); h1.position.set(.05, -.14, 0); h2.position.set(-.50, 0, 0); h2.rotation.z = -1.1
    const s = new T.Group(); s.scale.setScalar(.062); s.add(b, fe, h1, h2); g.add(s); g.h1 = h1; g.h2 = h2
  }
  { // ice jig
    const g = box('jig'), b = new T.Mesh(lathe(t => .118 * pow(max(0, sin(PI * pow(min(1, t * .97 + .02), 1.35))), .8) + .010, 40, 20, .34), mat({ bulk: true, f: `float h=fract(vL.x*6.+vL.y*1.5),e=smoothstep(.42,.5,abs(h-.5));alb=mix(vec3(.34,.33,.30),vec3(.42,.27,.07),smoothstep(.06,-.12,vL.x));alb*=mix(1.,.72,e*.5);sil=.75;gl=1.;alb=mix(alb,vec3(.36,.022,.014),smoothstep(-.33,-.38,vL.x));if(vL.x<-.36)sil=.05;` }))
    const h1 = new T.Mesh(hook(3, .62 / .046), steel()); h1.position.set(-.50, 0, 0); h1.rotation.z = -PI / 2
    const s = new T.Group(); s.scale.setScalar(.046); s.rotation.z = PI / 2; s.add(b, h1); g.add(s); g.spin = s; g.h1 = h1; g.h2 = h1
  }
  for (const k in all) onLayers(all[k], 0, 1)
  return all
}

/* ---- the hole in the ice ---- */
function makeHole(scene) {
  const g = new T.Group(), uni = { ...U, uT: { value: .3 } }, vs = glsl + 'varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}', open = 'vec3 up=uSkyCol/max(uPass,.04);'
  // Seen from the side, an eye below looks at the lit wall of the hole; only from straight below it sees the sky.
  const disk = new T.Mesh(new T.CircleGeometry(HR, 48).rotateX(PI / 2), new Paint({ uniforms: uni, side: T.DoubleSide, transparent: true, vertexShader: vs, fragmentShader: glsl + `varying vec3 vW,vL,vN;uniform float uT;
    void main(){if(uMir>.5)discard;${open}float a=atan(vL.z,vL.x),r=length(vL.xz)/${HR},lim=.965+.010*sin(a*3.+1.)+.005*sin(a*8.);if(r>lim+.02)discard;
      vec3 d=normalize(vW-cameraPosition);vec2 p=vL.xz,h=d.xz;float A=dot(h,h),B=dot(p,h),C=dot(p,p)-${HR}*${HR},k=(-B+sqrt(max(0.,B*B-A*C)))/max(A,1e-4),y=k*d.y,top=uT*.92;vec3 c;vec3 sun=uSunCol*max(uSunAir.y,0.)*.5;
      if(y>top){vec2 q=(p+h*(top/d.y))*9.;c=up*vec3(.95,1.,1.04)*(1.25+.25*sin(q.x*2.+uTime*1.7)*sin(q.y*2.3-uTime*1.3))+sun*.6;}
      else{float v=y/top;vec2 w=p+h*k;float an=atan(w.y,w.x);c=(up*.62+sun*.7)*mix(vec3(.16,.30,.28),vec3(.74,.90,.94),pow(v,.9))*(.88+.10*sin(y*330.+an)+.14*(vn(vec3(an*4.,y*26.,3.))-.5));c*=mix(.72,1.,smoothstep(.0,.10,v));}
      c*=1.-.35*smoothstep(lim-.09,lim,r);gl_FragColor=vec4(fog(c,vW),smoothstep(lim+.02,lim-.01,r));}` }))
  disk.position.set(HX, -.006, PZ)
  const cone = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 40, 24, true).translate(0, -.5, 0), new Paint({ uniforms: uni, side: T.DoubleSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: glsl + `varying vec3 vW,vN;varying float vD;void main(){float d=-position.y,D=d*1.7;vD=d;vec3 ax=normalize(mix(vec3(0.,1.,0.),uSun,.55*smoothstep(.02,.4,dot(uSunCol,vec3(.33))/max(dot(uSkyCol,vec3(.33))*4.,1e-3))));float r=${HR}*(.93+.95*d);vec3 P=vec3(${HX},-.012,${PZ})-ax*D+vec3(position.x*r,0.,position.z*r);vW=P;vN=vec3(position.x,0.,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
    fragmentShader: glsl + `varying vec3 vW,vN;varying float vD;void main(){if(uMir>.5)discard;${open}vec3 V=normalize(cameraPosition-vW);vec2 v=normalize(V.xz),n=normalize(vN.xz);float f=abs(dot(v,n));vec3 c=(up+uSunCol*.55*max(uSunAir.y,0.))*exp(-uKd*vD*1.7*1.35)*vec3(.040,.034,.022)*pow(f,2.2)*(1.-smoothstep(.55,1.,vD))*(.85+.3*vn(vec3(vW.xz*7.,vW.y*2.-uTime*.05)));gl_FragColor=vec4(c*exp(-uC*length(cameraPosition-vW)*.6),1.);}` }))
  g.add(disk, cone); onLayers(g, 0); g.visible = false; g.uT = uni.uT; scene.add(g); return g
}

/* ---- words ---- */
const inches = L => { const q = round(L * 39.37 * 4), w = q >> 2; return w + ['', '¼', '½', '¾'][q & 3] + ' in' }
// Standard weight for the length of each species, from fishery science.
const WEIGHT = { bass: [-5.528, 3.273], perch: [-5.122, 3.136], sunfish: [-5.179, 3.237] }
const pounds = (L, sp, fat) => { const [a, b] = WEIGHT[sp], oz = max(1, round(10 ** (a + b * log10(L * 1000)) * fat / 28.35)); return oz < 16 ? `${oz} oz` : `${floor(oz / 16)} lb ${oz % 16} oz` }
const NAMES = { bass: 'Largemouth bass', perch: 'White perch', sunfish: 'Pumpkinseed' }

export function fishing({ scene, cam, life, world, change, canvas, fin }) {
  const W = life.W, G = makeLures(scene), lure = { kind: 'worm', pos: V(.35, -.02, PZ), v: V(), want: V(.35, -.5, PZ), act: 0, still: 0, swim: 0, yaw: PI, pitch: 0, roll: 0, L: .15, in: true, near: false, get hidden() { return !this.in }, set hidden(v) { }, set gone(v) { }, r: .01 }
  const hole = makeHole(scene), ice = () => world.env.iced; let frozen = null, open = 'worm', lured = 0
  let H = null, held = null, slack = 0, popT = 0, caught = 0, best = 0, t = 0, rise = 0
  let reach = 1.5 // distance from the eye to the line, in metres
  const line = new Tube(4, 26, 5, k => max(.00016, U.uPx.value * .62 * reach), mat({ f: 'alb=vec3(.20,.21,.15);tr=alb;gl=.6;cov=.52;' })); onLayers(line, 0, 1); scene.add(line)
  const T0 = V(), M = V(), D = V(), A = V(), off = V(), say = words()
  W.noTouch = true
  try { best = +localStorage.getItem('pond.fishing.longest') || 0 } catch { }

  /* the rod */
  const ray = new T.Raycaster(), pt = new T.Vector2()
  const aim = (x, y) => { if (ice()) return lure.want.set(HX + clamp((x - HX) * .12, -.07, .07), clamp(y, floorY(HX, PZ) + .02, -.05), PZ); lure.want.set(clamp(x, -W.edge(PZ, -.06), W.edge(PZ, -.06)), clamp(y, floorY(x, PZ) + .02, -.012), PZ) }
  // With a mouse, the lure goes to the pointer. A finger would cover the lure. So the lure copies the way of the finger, from the place where the lure is.
  let by = finger() ? 'your finger' : 'the mouse', touch = null
  const point = e => {
    const soft = e.pointerType === 'touch'; if (soft && (e.target !== canvas || touch && touch.id !== e.pointerId)) return
    pt.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(pt, cam); const { origin: o, direction: d } = ray.ray, k = (PZ - o.z) / min(-1e-3, d.z), x = o.x + d.x * k, y = o.y + d.y * k, w = lure.want
    by = soft ? 'your finger' : 'the mouse'; if (!soft) return aim(x, y)
    if (e.type === 'pointerdown') { if (!H && lure.in) w.copy(lure.pos) } else if (touch) aim(ice() ? HX + (w.x - HX) / .12 + x - touch.x : w.x + x - touch.x, w.y + y - touch.y); else return
    touch = { id: e.pointerId, x, y }
  }
  // Without the finger, the worm and the jig sink to the bottom.
  const lift = e => { if (touch?.id !== e.pointerId) return; touch = null; if (!H && LURES[lure.kind].sink > .1) lure.want.y = floorY(lure.want.x, PZ) + .02 }
  addEventListener('pointermove', point); addEventListener('pointerdown', point); addEventListener('pointerup', lift); addEventListener('pointercancel', lift)

  function choose(k) { if (H || held) return H && say('Land this fish first. Then you can change the lure.'); lure.kind = k; lure.L = LURES[k].L; cast(lure.want.x); for (const b of W.bass) b.wary = min(b.wary || 0, 3); say(LURES[k].hint, 9) }
  function cast(x) { if (ice()) x = HX; lure.in = true; lure.pos.set(x, ice() ? -.06 : -.02, PZ); lure.v.set(0, -.4, 0); splash(lure.pos, .35, 5) }
  function splash(p, a = 1, n = 12) { if (ice()) return W.fx.bubbles(V(p.x, min(-.05, p.y), p.z), n * .5 | 0, .03, .003); rippleAt(p.x, p.z, a * 1.5); W.fx.bubbles(V(p.x, min(-.03, p.y), p.z), n, .03 + .05 * a, .004) }

  /* the lure in the water */
  function swim(dt) {
    const K = LURES[lure.kind], p = lure.pos, v = lure.v, w = lure.want
    if (H) { slack += ((H.pull < .05 ? 1 : 0) - slack) * ease(dt, .15); return }
    if (held?.on) { slack += (0 - slack) * ease(dt, .15); return }
    const top = lure.kind === 'popper', dx = w.x - p.x, dy = (top ? -.006 : w.y) - p.y, s = hypot(dx, max(0, dy)), go = min(K.vmax, s / K.soft), tx = s > .004 ? dx / s * go : 0
    let ty = dy > 0 ? (s > .004 ? dy / s * go : 0) : max(dy / .25, -max(.03, K.sink)) // a line can pull, but it cannot push
    if (lure.kind === 'plug' && dy <= 0) ty = max(dy / .3, -.09 - abs(tx) * .55) // it dives when it is pulled
    if (top) ty = dy / .08
    v.x += (tx - v.x) * ease(dt, K.tau); v.y += (ty - v.y) * ease(dt, K.tau); v.z += ((PZ - p.z) * 3 - v.z) * ease(dt, .3)
    p.addScaledVector(v, dt); solid(p, .010, off, -.004); p.add(off); if (!top) p.y = min(p.y, -.02)
    const sp = v.length(); lure.act += (sp - lure.act) * ease(dt, .16); lure.still = sp < .10 ? lure.still + dt : 0; lure.swim = clamp(lure.swim + (lure.act > .13 ? dt : -3 * dt), 0, 3)
    slack += ((s < .02 || dy < -.03 && abs(dx) < .05 ? 1 : 0) - slack) * ease(dt, .25)
    if (top && sp > .42 && (popT -= dt) < 0) { popT = .30; rippleAt(p.x, p.z, .9); W.fx.bubbles(V(p.x + (v.x > 0 ? .03 : -.03), -.03, p.z), 7, .02, .0035) }
    if (!top && p.y < floorY(p.x, p.z) + .03 && sp > .12 && R() < dt * 9) W.fx.silt(p, 1, .035)
    if (abs(v.x) > .06) lure.yaw = v.x > 0 ? 0 : PI
  }

  /* what the fish think */
  const SIGHT = 2.35
  const bite = (b, T = .14) => { b.prey = lure; b.bit = false; b.tasted = false; b.mood('coil', T) }
  // In a strike the bass turns fast, aims where the lure will be, and can break the surface.
  const dash = (b, on) => { if (on && !b.usual) { b.usual = [b.turn, b.tau, b.top]; b.turn = 12; b.tau = .04 } else if (!on && b.usual) { [b.turn, b.tau, b.top] = b.usual; b.usual = null } }
  function mind(b, dt, think) {
    if (H?.f === b) return fight(dt)
    const strikes = b.prey === lure && (b.m === 'coil' || b.m === 'strike'); dash(b, strikes)
    if (held?.f === b && (held.on || b.hidden)) { b.go = 0; return }
    b.wary = max(0, (b.wary || 0) - dt)
    if (b.fresh && abs(b.pos.x) > W.edge(b.pos.z, .30)) { b.fresh = false; b.L = b === W.father ? R(.31, .40) : R(.23, .53); b.r = b.L * .15; b.wary = R(8, 20) } // another bass comes back
    if (strikes) {
      b.top = b.pos.y < -.08 ? -2 : b.usual[2]
      if (b.m === 'strike' && !b.bit) {
        b.T = .60; if (b.t < .42) b.burst = .05; const m = b.mouth(M), d = m.distanceTo(lure.pos); b.aim.copy(lure.pos).addScaledVector(lure.v, min(.22, d / max(.6, b.v)))
        if (d < b.L * .42) lure.pos.lerp(m, ease(dt, .035)) // the open mouth sucks the lure in
      }
      think(dt, W); if (b.bit && !b.tasted) { b.tasted = true; if (R() < (lure.kind === 'popper' ? .68 : .82)) return hookUp(b); say('It missed the hook. ' + LURES[lure.kind].next); b.away.copy(b.pos).sub(lure.pos); b.mood('give', 1.1); b.wary = R(5, 11) }
      else if (b.m === 'swallow') { if (!b.tasted) say('It missed the lure. ' + LURES[lure.kind].next); b.mood('give', 1); b.wary = R(2, 5) }
      return
    }
    if (b.m === 'lure') return follow(b, dt)
    think(dt, W)
    if (b.wary > 0 || b.m === 'give' || b.m === 'strike' || b.m === 'charge' || !lure.in || H) return
    const d = b.pos.distanceTo(lure.pos)
    if (b.guards) { if (lure.pos.distanceTo(b.brood.at) < .60 && R() < dt * 1.6) bite(b, .10); return } // the father clears the nest
    const front = T0.copy(lure.pos).sub(b.pos).dot(b.heading(A)) / max(d, .01)
    if (d < SIGHT && front > -.55) { b.see = (b.see || 0) + dt * (.07 + .60 * min(1, lure.act * 1.7)) * mix(.22, 1, W.act) * (1.35 - d / SIGHT) * (W.dark > .7 ? .5 : 1) * (b.L < .3 ? .55 : 1) * (W.iced ? .85 : 1); if (b.see > .7 && !W.bass.some(o => o !== b && o.m === 'lure')) { b.see = 0; b.keen = 0; b.mood('lure', R(13, 22)); if (!H) say('A bass has seen the lure.') } } else b.see = max(0, (b.see || 0) - dt * .1)
  }
  function follow(b, dt) { // a second bass often swims behind a hooked one, but it does not bite then
    const tell = s => { if (!H) say(s) }
    const K = LURES[lure.kind], p = lure.pos, to = D.copy(p).sub(b.pos), d = to.length(); to.divideScalar(max(d, .01)); const hold = b.L * .5 + .12 + .04 * sin(b.age * .7), g = A.copy(p).addScaledVector(to, -hold), near = d < hold + .24, a = lure.act; g.y -= .025
    b.drift.multiplyScalar(exp(-dt * 3)); b.finT = d < 1 ? .95 : .55; b.jawT = b.gillT = 0
    if (d > hold + .09) { const q = b.toward(g); b.go = clamp(q * 2.6 + (K.swims ? max(0, lure.v.dot(to)) / b.L : 0), .30, K.swims ? 3.4 : 2.0) * mix(.5, 1, W.act) } else { b.dir.copy(to); b.go = 0; b.drift.addScaledVector(to, (d - hold) * dt * 2.4) }
    if (near && !b.told) { b.told = true; tell('It follows. ' + K.next) }
    let chance
    if (K.swims) { // it wants a small fish that swims on; one that stops is not interesting
      b.keen = max(0, b.keen + dt * (lure.swim > .3 ? near ? .20 + .3 * min(1, a / .3) : .05 : lure.still > .5 ? -.35 : 0) * mix(.45, 1, W.act)); chance = lure.swim > 1.8
      if (near && lure.still > .9 && !b.nudged) { b.nudged = true; tell('Do not stop. ' + K.next) } if (!lure.still) b.nudged = false
    } else {
      b.keen += dt * (near ? (a > .035 && a < .8 ? .26 + .5 * min(1, a / .25) : lure.kind === 'popper' && lure.still < 4 ? .24 : .05) : a > .05 ? .05 : 0) * mix(.45, 1, W.act); if (lure.still > 3) b.keen -= dt * .15
      chance = lure.still > .22 && lure.still < (lure.kind === 'popper' ? 2.6 : 1.7) || lure.kind !== 'popper' && lure.v.y < -.05 && abs(lure.v.x) < .15 // in the pause, or while it sinks
    }
    if (!H && near && b.keen > .5 && chance && R() < dt * (K.swims ? 1.1 : 2.6) * b.keen) { b.told = false; return bite(b, K.swims ? .06 : .14) }
    if (!H && a > 1.45 && d < hold + .35 && R() < dt * 5) { b.told = false; b.away.copy(b.pos).sub(p); b.mood('give', 1.8); b.wary = R(8, 16); return say('Too fast. The bass turned away.') }
    if (b.t > b.T || d > SIGHT + .5) { b.told = false; b.wary = R(9, 18); b.move(W); tell('It lost interest.') }
  }
  for (const b of W.bass) { const think = b.think.bind(b); b.think = dt => mind(b, dt, think) }
  // White perch snap at small moving things.
  for (const f of W.perch.fish) f.act = dt => {
    if (H?.f === f) { fight(dt); f.busy = .05; return }
    if (held?.f === f && held.on) { f.go = 0; f.busy = .05; return }
    if (f.chase > 0) { f.chase -= dt; f.toward(lure.pos); f.go = W.iced ? 1.7 : 3.1; f.busy = .05; f.jawT = 0; const d = f.mouth(M).distanceTo(lure.pos); if (d < .07) f.jawT = 1; if (d < .034 || !lure.in || H) { f.chase = 0; if (!H && lure.in && R() < .5) hookUp(f); else f.flee(lure.pos, .4) } return }
    if (!H && lure.in && lure.kind !== 'popper' && lure.act > .05 && lure.act < 1.3 && f.pos.distanceTo(lure.pos) < .8 && R() < dt * (W.iced ? .055 : .035 * W.act)) f.chase = 1.8
  }

  /* the fight */
  const kind = f => W.bass.includes(f) ? 'bass' : f === W.sunfish ? 'sunfish' : 'perch'
  function hookUp(f) { dash(f, false); H = { f, t: 0, T: 0, tired: 0, slack: 0, hand: 0, strain: 0, tip: lure.want.clone(), up: 0, air: 0, pull: 0, rest: true, power: 0, dir: V(0, -1, 0) }; f.turn0 = f.turn; f.tau0 = f.tau; f.alarm = f.burst = 0; f.mood?.('hooked', 99); f.nose = 0; W.fry.scare(f.pos, .8); W.perch.scare(f.pos, .7); if (lure.pos.y > -.12) splash(lure.pos, 1, 16); say(kind(f) === 'bass' ? 'A bass is on the line. Pull it up slowly.' : 'A white perch is on the line.', 8) }
  function let_go(f) { f.turn = f.turn0; f.tau = f.tau0; f.jawT = f.gillT = 0; f.list = 0; f.accel = f.accel0 ?? f.accel }
  function lose(text) { const f = H.f; H = null; let_go(f); lure.v.set(0, 0, 0); f.away.copy(f.pos).sub(lure.pos).add(T0.set(0, -.3, -.4)); if (f.mood) { f.mood('give', 2.2); f.wary = R(40, 80) } else { f.busy = 0; f.flee(lure.pos, .8) } say(text) }
  function fight(dt) {
    const f = H.f, tip = lure.want, m = f.mouth(M), big = max(.35, f.L / .4); H.t += dt; H.T -= dt
    const d = D.copy(tip).sub(m); d.y = max(0, d.y); const dist = d.length(); d.divideScalar(max(dist, .001)); H.pull = clamp((dist - .07) / .62, 0, 1) // a line from above cannot pull a fish down
    if (H.T < 0) {
      H.rest = !H.rest && H.t > 1.6 && R() < .35 + .55 * H.tired
      if (H.rest) H.T = R(.5, 1.3) * (1 + H.tired); else {
        H.T = R(.6, 1.6) * (1 - .45 * H.tired); H.power = R(.65, 1) * (1 - .78 * H.tired) * (W.iced ? .72 : 1); const up = R() < .30 && f.pos.y > -1.15 && H.tired < .7
        H.dir.set(-d.x * R(.2, 1) + R(-.8, .8), up ? 1.2 : -R(.05, .85), R(-.75, .45)); if (abs(f.pos.x) > W.edge(f.pos.z, -.45)) H.dir.x = -Math.sign(f.pos.x) * R(.5, 1); if (f.pos.z > -1.15) H.dir.z = -.6; if (f.pos.z < -2.2) H.dir.z = .6; if (f.pos.y < -1.55) H.dir.y = R(.1, .6); H.dir.normalize()
      }
    }
    const run = H.rest ? 0 : H.power
    f.dir.copy(H.rest ? d : H.dir); f.go = H.rest ? .5 : (1.2 + 3.6 * run) * min(1.5, sqrt(.32 / f.L)); f.turn = 5.5; f.tau = .10; f.nose = 0; f.coast = 0; f.finT = .35 + .5 * (H.rest ? 1 : 0); f.jawT = .50 + .25 * run * sin(H.t * 21); f.gillT = .45 + .3 * sin(H.t * 5)
    if (run) f.lag = mix(f.lag, 1.0 * run * sin(H.t * 17), ease(dt, .04)) // it shakes its head
    f.list = 1.25 * ss(H.tired, .62, 1) * (H.rest ? 1 : .3)
    f.pos.addScaledVector(d, H.pull * (H.rest ? 1.05 : .42) * (1 + .5 * H.tired) / sqrt(big) * dt)
    H.tired = min(1, H.tired + dt * (.018 + .075 * H.pull * (H.rest ? .5 : 1.3)) / big)
    // The reel gives line when the fish runs, so a mouse that rests never pulls too hard. Only quick pulls against a run do.
    H.hand = min(.9, H.hand * exp(-dt / .25) + max(0, A.copy(tip).sub(H.tip).dot(d))); H.tip.copy(tip)
    const [from, to, up, down] = W.iced ? [.18, .42, 2.4, .14] : [.30, .75, 1.2, .22], hard = run && H.t > .9 ? ss(H.hand, from, to) * (.5 + .5 * run) : 0 // the line for the ice is thinner; the first pull sets the hook
    H.strain = clamp(H.strain + dt * (hard > 0 ? up * hard : -down), 0, 1.1)
    H.slack = H.pull < .03 ? H.slack + dt : max(0, H.slack - dt * 2)
    lure.pos.copy(m); lure.act = 0; lure.still = 0
    if (H.strain > .45 && !H.warned) { H.warned = H.t; say(`Too hard. Move ${by} slowly.`) } if (H.strain < .15) H.warned = 0
    if (H.slack > 1.2 && !H.loose) { H.loose = true; say(`The line is loose. Move ${by} up.`) } if (!H.slack) H.loose = false
    if (H.air > 0) { H.air -= dt; if (H.air <= 0) { f.pos.y = -.14; f.v = f.L * 2; f.pitch = -.7; H.dir.set(H.dir.x, -.9, H.dir.z).normalize(); H.T = .5; splash(f.pos, 1.7, 34); f.hidden = false } else f.hidden = H.air < .52; return }
    if (!W.iced && m.y > -.10 && run > .35 && f.heading(A).y > .22 && f.v > f.L * 1.7) { H.air = .62; splash(m, 1.5, 26); say('It jumps.'); return }
    if (H.slack > 3 && R() < dt * .8) return lose('The line was loose, and the fish threw the hook.')
    if (H.strain > 1 && H.t - H.warned > 3) return lose('You pulled too hard. The hook came out.') // there is always time to react to the warning
    const late = H.t > 22; if (late) H.tired = 1 // no fight goes on for ever
    H.up = H.tired > .60 && m.y > (late ? -.7 : -.27) && tip.y > (late ? -.4 : -.22) ? H.up + dt : max(0, H.up - dt * .06) // short touches add up
    if (H.tired > .95 && f.pos.y < -.14) f.pos.y += .14 * dt // a fish without strength comes up
    if (H.tired > .62 && !H.said) { H.said = true; say('The fish is tired. Bring it to the surface.', 6) }
    if (H.up > .45) land(f)
  }
  const card = el('div', { id: 'catch' }); document.body.append(card)
  function land(f) {
    const sp = kind(f), fat = .92 + .22 * f.seed; let_go(f); splash(f.pos, 1.3, 26); H = null; lure.in = false; caught++
    held = { f, t: 0, x: clamp(f.pos.x, -1, 1), on: !ice(), end: ice() ? 4.2 : 5, from: f.pos.clone(), yaw: f.yaw, pitch: f.pitch, roll: f.roll, side: cos(f.yaw) < 0 ? -1 : 1 }
    // In open water the fish stays in the water, close to the eye. Through the ice it goes up through the hole.
    if (held.on) held.at = cam.getWorldDirection(V()).multiplyScalar(max(.44, f.L * 1.5)).add(cam.position).add(T0.set(0, -.05 * f.L, 0)); else f.hidden = true
    const top = f.L > best; if (top) { best = f.L; try { localStorage.setItem('pond.fishing.longest', best.toFixed(4)) } catch { } }
    card.replaceChildren(el('b', { textContent: NAMES[sp] }), el('span', { textContent: `${inches(f.L)} · ${pounds(f.L, sp, fat)}${top && caught > 1 ? ' · your longest' : ''}` })); card.className = 'on'; say(''); tally()
  }
  function hand(dt) {
    held.t += dt; const { f, x, side, end } = held, a = held.t
    if (held.on) {
      const k = ss(a, 0, 1.4); f.pos.lerpVectors(held.from, held.at, k); f.pos.x += .012 * sin(a * 1.3) * k; f.pos.y += .008 * sin(a * .9) * k
      f.yaw = held.yaw + wrap((side > 0 ? -.28 : PI + .28) - held.yaw) * k + .09 * sin(a * .8) * k; f.pitch = mix(held.pitch, .20, k) + .03 * sin(a * 1.1); f.roll = mix(held.roll, 0, k) + .07 * sin(a * .63) * k
      f.v = f.w = f.go = 0; f.jawT = .40; f.gillT = .28 + .26 * sin(a * 4.2); f.finT = 1; lure.pos.copy(f.mouth(M)); lure.v.set(0, 0, 0)
      if (a > end) { held.on = false; let_go(f); f.v = f.L * .5; W.fx.bubbles(f.mouth(M), 5, .02, .003); card.append(el('span', { textContent: 'Released' })); if (f.mood) { f.away.set(side, -.22, -.95); f.mood('give', 1.7); f.wary = 60; f.fresh = true } else { f.busy = 0; f.flee(T0.copy(f.pos).add(A.set(-side * .3, .1, .3)), .8) } }
    } else if (a > end && f.hidden) { // back through the hole
      f.hidden = false; f.pos.set(x, -.16, PZ - .1); f.v = f.L * .4; f.pitch = -.4; f.roll = 0; f.yaw = x > 0 ? PI - .5 : .5; splash(f.pos, 1.1, 24); card.append(el('span', { textContent: 'Released' }))
      if (f.mood) { f.away.set(x > 0 ? -1 : 1, -.8, -.7); f.mood('give', 1.7); f.wary = 60; f.fresh = true } else { f.busy = 0; f.flee(V(x, 0, PZ + .2), 1) }
    }
    if (a > end + 1.7 && f.mood && f.m !== 'move' && f.fresh && !held.gone) { held.gone = true; f.spot = f.spot || [-1.35, -1.02, -2.35, -.15]; f.pace = .8; f.way = [V((x > 0 ? -1 : 1) * W.edge(-2.7, .7), -1.1, -2.7), V(...(f.spot.slice(0, 3)))]; f.mood('move') }
    if (a > end + 2.8) { card.className = ''; held = null; cast(lure.want.x) }
  }

  /* pictures of the lure and the line */
  function show(dt) {
    const F = H ? H.f : held?.on ? held.f : null // the fish on the hook
    for (const k in G) G[k].visible = (lure.in || !!F) && k === lure.kind
    const g = G[lure.kind], p = lure.pos, v = lure.v, sp = v.length(), dir = lure.yaw === 0 ? 1 : -1, eye = T0.copy(p)
    if (lure.kind === 'worm') {
      const P = g.body.pts, q = lure.L / 6, k = clamp(-v.y * 3.2, -1, 1), f = t * 2 * PI * 2.3
      if (F) { const c = cos(F.yaw) * .005, e = -sin(F.yaw) * .005; for (let i = 0; i < 7; i++) { const s = i - 3, a = abs(s) / 3, h = sin(t * 2.1 + s) * .004 * a; P[i].set(p.x + c + s * q * .17 + h, p.y - .008 - lure.L * .46 * a * (.35 + .65 * a), p.z + e + .010 * a + s * .002) } } else // it hangs from the hook
      for (let i = 0; i < 7; i++) { const s = i - 3, a = abs(s) / 3; P[i].set(p.x + s * q * (1 - .22 * a * a * abs(k)) - v.x * .035 * a * a, p.y + a * a * .026 * (k + .15) + .0045 * a * sin(f + s * 1.1) * (sp > .02 ? 1 : .25), p.z + .010 * a * a * sin(f * .8 + s) ) }
      g.body.update(); g.hook.position.set(p.x, p.y + .004, p.z); g.hook.rotation.set(0, dir < 0 ? PI : 0, .2 * sin(t * 2)); eye.y += .007
    } else if (lure.kind === 'jig') {
      lure.pitch += (clamp(v.y * .55, -.9, .5) * (v.y < 0 ? sin(t * 23) * .5 + .4 : .25) - lure.pitch) * ease(dt, .06); lure.turn = (lure.turn || 0) + dt * (1.1 * sin(t * .7) + v.y * 9)
      g.position.set(p.x, p.y - .022, p.z); g.rotation.set(0, lure.turn, lure.pitch, 'YZX'); g.h1.rotation.x = .25 * sin(t * 5); eye.y += .001; if (F) { g.rotation.set(F.roll, F.yaw, F.pitch, 'YZX'); eye.copy(p) }
    } else {
      const pop = lure.kind === 'popper', wob = min(1, sp * 1.6), f = t * 2 * PI * (4 + 5 * wob); lure.pitch += ((pop ? .42 * (1 - wob) : clamp(-.12 - v.y * .3, -.6, .5) * wob) - lure.pitch) * ease(dt, .12)
      rise += ((pop && !F && !ice() ? waveHeight(p.x, p.z) : 0) - rise) * ease(dt, F ? .1 : .03); eye.y += rise // it floats on the waves
      g.position.copy(p); g.position.y += rise; g.rotation.set(pop ? 0 : wob * .42 * sin(f), (dir > 0 ? 0 : PI) + (pop ? 0 : wob * .20 * sin(f + 1)), lure.pitch, 'YZX'); if (F) g.rotation.set(F.roll, F.yaw, F.pitch, 'YZX')
      for (const h of [g.h1, g.h2]) h.rotation.x = .3 * sin(f * .5 + h.position.x * 9); eye.x += dir * cos(lure.pitch) * lure.L * .5; eye.y += sin(lure.pitch) * lure.L * .5; if (F) F.heading(eye).multiplyScalar(lure.L * .5).add(p)
    }
    line.visible = lure.in || !!F; reach += ((held?.on ? max(.44, held.f.L * 1.5) : 1.5) - reach) * ease(dt, .3)
    if (line.visible) { // from the lure up to the rod outside the water
      const sy = .012 + (ice() ? 0 : abs(waveHeight(eye.x, eye.z)) + .01), near = !H && held?.on, tx = near ? eye.x + .16 : lure.want.x * .85 + .55, ty = 1.7, k = clamp((sy - eye.y) / (ty - eye.y), .001, 1), sx = mix(eye.x, tx, k), sz = near ? eye.z - .04 : mix(eye.z, PZ + .5, k), buzz = H && !H.rest ? sin(t * 90) * (.0020 * H.pull + .010 * H.strain) : 0, sag = slack * min(.10, (sy - eye.y) * .16)
      if (ice()) { const s = .004 * sin(t * 1.1) + buzz; for (let i = 0; i < 4; i++) { const u = i / 3; line.pts[i].set(mix(eye.x, HX, u) + s * sin(PI * u), mix(eye.y, .0, u), mix(eye.z, PZ, u)) } return line.update() }
      line.pts[0].copy(eye); line.pts[1].set(mix(eye.x, sx, .33) - sag + buzz, mix(eye.y, sy, .33), mix(eye.z, sz, .33)); line.pts[2].set(mix(eye.x, sx, .67) - sag * .7 - buzz, mix(eye.y, sy, .67), mix(eye.z, sz, .67)); line.pts[3].set(sx, sy, sz); line.update()
    }
  }

  /* the bar */
  let count, kinds
  // Ice on the pond: only the jig goes through the hole. Without ice, the last lure comes back.
  function freeze(on) {
    frozen = on; hole.visible = on; if (H) { let_go(H.f); H = null } if (!on && lure.kind !== 'jig') return
    if (on && lure.kind !== 'jig') open = lure.kind; lure.kind = on ? 'jig' : open; lure.L = LURES[lure.kind].L; if (!held) cast(lure.want.x); aim(lure.want.x, on ? -1.0 : -.5); kinds?.mark(); say(LURES[lure.kind].hint, 9)
  }
  // White perch swim to a jig that moves.
  function gather(dt) {
    lured = clamp(lured + dt * (lure.act > .04 && lure.act < 1 ? 1 : -.35), 0, 9); if (lured < 3 || H || held) return
    const s = W.perch; if (s.call > 0) { s.call -= dt; return } s.call = R(16, 30); s.way = [V(HX + R(-.3, .3), clamp(lure.pos.y - .06, -1.5, -.5), PZ - .42), V(HX + R(-.25, .25), clamp(lure.pos.y, -1.5, -.5), PZ - .30), V((R() < .5 ? -1 : 1) * W.edge(-2.6, .2), -1.35, -2.6)]
    if (hypot(s.at.x, s.at.z) > 3.6) { const k = s.at.x < 0 ? -1 : 1, e = V(k * W.edge(-2.8, .4), -1.2, -2.8); s.fish.forEach(f => f.pos.add(T0.copy(e).sub(s.at))); s.goal.copy(e); s.at.copy(e) }
  }
  const tally = () => { if (count) count.textContent = `${caught ? `Caught: ${caught}` : 'No fish yet'}${best ? ` · Longest: ${inches(best)}` : ''}` }
  function ui(box) {
    kinds = picker('Lure', Object.entries(LURES).map(([v, { name }]) => [v, name]), () => lure.kind, v => { choose(v); away() }); count = el('span'); tally(); const mk = kinds.mark, B = [...kinds.querySelectorAll('button')]; kinds.mark = () => { mk(); B.forEach((b, i) => { const jig = Object.keys(LURES)[i] === 'jig'; b.disabled = jig !== !!ice(); b.title = b.disabled ? (jig ? 'For winter with ice' : 'Not through the ice') : '' }) }; kinds.mark(); canvas.style.cursor = 'none'
    box.append(kinds, ...clock(world, change), count); say(`${by[0].toUpperCase() + by.slice(1)} moves the lure. ${LURES[lure.kind].next}`, 12)
  }
  return {
    ui, lure, aim, choose, get H() { return H }, get held() { return held }, get caught() { return caught }, start: { season: 'summer', hour: 17.6, weather: 'partly' }, barAt: 'top', busy: () => !!(H || held),
    step(dt, now) { t = now; if (!!ice() !== frozen) freeze(!!ice()); if (frozen) { hole.uT.value = max(.08, world.env.ice); gather(dt) } if (held) hand(dt); fin.near.value += ((held?.on ? 0 : 1) - fin.near.value) * ease(dt, .3); swim(dt); show(dt); say.step(dt)
      if (lure.in && !H && lure.act < .5) for (const s of W.young || []) if (!s.off && s.at.distanceTo(lure.pos) < .75 && s.t > (s.look || 0) && R() < dt * .5) { s.look = s.t + R(8, 16); s.next = s.t + 5; s.to = V(lure.pos.x + R(-.1, .1), clamp(lure.pos.y - .05, -1.7, -.2), lure.pos.z - .12) } // young bass are curious
    }
  }
}
