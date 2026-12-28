import * as T from 'three'
import { U, Caustics, MASK } from './water.js'
import { Ripples, clock } from './waves.js'
import { World } from './world.js'
import { makeSurface, makeBackdrop } from './surface.js'
import { makePond } from './pond.js'
import { Post, makeMotes } from './post.js'
import { makeLife } from './life.js'
import { panel, phone, finger, started } from './ideas/panel.js'
import { pace } from './pace.js'
import { makeUI, report, credit } from './ui.js'
import { IDEAS } from './ideas/index.js'
import { menu } from './ideas/menu.js'

const q = new URLSearchParams(location.search), canvas = document.querySelector('canvas')
const gl = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false })
gl.outputColorSpace = T.LinearSRGBColorSpace; gl.toneMapping = T.NoToneMapping; gl.autoClear = false
const cam = new T.PerspectiveCamera(52, 1, .06, 60), scene = new T.Scene()
const caustics = new Caustics(), ripples = new Ripples()
const mirCam = new T.PerspectiveCamera(), mirRT = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 2 }), mirM = new T.Matrix4()
const maskRT = new T.WebGLRenderTarget(1024, 1024, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, depthBuffer: false }); U.tMask.value = maskRT.texture
const blank = new T.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true
const maskCam = new T.OrthographicCamera(-MASK / 2, MASK / 2, MASK / 2, -MASK / 2, .1, 30); maskCam.position.set(U.uMaskC.value.x, 12, U.uMaskC.value.y); maskCam.up.set(0, 0, -1); maskCam.lookAt(U.uMaskC.value.x, 0, U.uMaskC.value.y); maskCam.layers.set(2)
cam.layers.set(0); mirCam.layers.set(1)
const post = new Post(gl, cam)
scene.add(makeBackdrop(), makeSurface(mirRT.texture, mirM), makePond(gl), makeMotes())
const life = makeLife(scene, cam, q, gl)

let top = Math.min(devicePixelRatio || 1, 1.3)
let turns = 0, whole = true, cut = {}, look = 0, most = 0, scale = top, slow = 0, calm = 0, wait = 15, raised = false, dirty = false, t = +(q.get('t') || 40)
const manual = q.has('manual'), here = document.documentElement.dataset.idea, idea = IDEAS[here]
const world = new World(q, (env, soft) => queueMicrotask(() => life.season(env, soft))), fin = post.final.mat.uniforms
function relight(dt) { const e = world.step(dt); fin.exposure.value = world.exposure; fin.night.value = world.night; mode?.light?.(); life.weather(e) }
const clearView = q.has('clear') && (() => { U.uC.value.setScalar(.02); U.uKd.value.setScalar(.02); U.uScat.value.setScalar(.004); fin.exposure.value = .62 })
const part = h => cut.low && Math.min(1, (mode.low?.() ?? cut.low) + Math.max(0, 560 - h) / 1600)
function resize() {
  const w = innerWidth, h = innerHeight; gl.setPixelRatio(most || scale); gl.setSize(w, h, false)
  cam.aspect = w / h; cam.fov = w < h ? 84 : 70; look = w < h ? .13 : 0; cam.updateProjectionMatrix(); U.uPx.value = 2 * Math.tan(cam.fov * Math.PI / 360) / (h * scale)
  const a = Math.round(w * scale), b = Math.round(h * scale); // on a low picture, the soft light reaches a little higher
  post.size(a, b, part(b)); post.out = scale < most * .98 ? post.small : null; if (post.out) post.small.setSize(a, b); fin.grain.value = post.out ? 0 : 1; mirRT.setSize(a >> 1, b >> 1); const [u, v] = cut.mirror || [0, 1]; mirRT.scissorTest = !!cut.mirror; mirRT.scissor.set(0, u * mirRT.height | 0, mirRT.width, Math.ceil((v - u) * mirRT.height)); whole = true
}
// A new size empties the picture. So the size changes only just before the next picture is drawn, never after it: the screen must not turn black.
addEventListener('resize', () => { dirty = true }); resize()
// After a graphics reset the painted fish skins are gone: start again.
canvas.addEventListener('webglcontextrestored', () => location.reload())

function draw() {
  if (dirty) { dirty = false; resize() }
  // On a phone, the two mirror pictures are drawn in turn. After a new size, both are drawn.
  const low = !hand || whole || turns % 2 === 0, high = !hand || whole || turns % 2 === 1; if (!whole) turns++; whole = false
  U.uTime.value = t; clock(t); if (cut.low) post.part(part(post.h)); if (mode?.draw) return mode.draw(t)
  cam.position.set(.012 * Math.sin(t * .23), -1.12 + .010 * Math.sin(t * .31), .012 * Math.sin(t * .17)); cam.rotation.set(.25 + .003 * Math.sin(t * .27), look + .004 * Math.sin(t * .19), .003 * Math.sin(t * .21), 'XYZ'); cam.updateMatrixWorld()
  if (q.has('free') || q.has('follow')) life.freeCam?.(cam)
  U.uGlass.value = 0; mode?.camera?.(cam, t); mode?.before?.()
  caustics.render(gl); ripples.render(gl, t)
  gl.setClearColor(0, 0)
  if (low) { U.uMir.value = 2; U.tMask.value = blank; gl.setRenderTarget(maskRT); gl.clear(); gl.render(scene, maskCam); U.tMask.value = maskRT.texture }
  // Mirrored eye above the surface for total internal reflection
  mirCam.position.set(cam.position.x, -cam.position.y, cam.position.z); mirCam.rotation.set(-cam.rotation.x, cam.rotation.y, -cam.rotation.z, cam.rotation.order); mirCam.fov = cam.fov; mirCam.aspect = cam.aspect; mirCam.near = .06; mirCam.far = 30; mirCam.updateProjectionMatrix(); mirCam.updateMatrixWorld()
  mirM.multiplyMatrices(mirCam.projectionMatrix, mirCam.matrixWorldInverse)
  if (!mode?.noMirror && low) { U.uMir.value = 1; gl.setRenderTarget(mirRT); gl.clear(); gl.render(scene, mirCam) }
  U.uMir.value = 0; gl.setRenderTarget(post.main); gl.clear(); gl.render(scene, cam)
  post.finish(post.out); mode?.over?.(t, high, cut.high); if (post.out) { post.grow.mat.uniforms.t.value = post.small.texture; post.go(post.grow, null) }
}
// A new season: the old picture stays on top and fades out, so that the screen never turns dark in between.
const turn = v => fade(() => world.set('season', v))
function fade(f) {
  if (manual) { f(); for (let i = 0; i < 6; i++) relight(1); return } // tests run faster than the clock
  draw(); const old = document.querySelector('.old'), c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'old'; c.width = canvas.width; c.height = canvas.height; x.drawImage(canvas, 0, 0)
  if (old) { x.globalAlpha = +getComputedStyle(old).opacity; x.drawImage(old, 0, 0, c.width, c.height); old.remove() }
  canvas.after(c); f(); for (let i = 0; i < 6; i++) relight(1)
  requestAnimationFrame(() => requestAnimationFrame(() => { c.style.opacity = 0; setTimeout(() => c.remove(), 1000) }))
}
function step(dt) { t += dt; U.uTime.value = t; relight(dt); if (clearView) clearView(); mode?.step?.(dt, t); life.step(dt, t); mode?.after?.(dt, t) }
const change = (k, v) => { if (k === 'season') turn(v); else world.set(k, v) }
const mode = idea?.({ scene, cam, mirCam, gl, life, world, post, fin, canvas, q, change, turn, fade, relight, manual, get t() { return t } })
if (mode?.cut) { cut = mode.cut; dirty = true }
if (mode?.sharp) { top = scale = Math.min(devicePixelRatio || 1, mode.sharp); dirty = true }
if (mode?.start) for (const k in mode.start) if (!q.has(k)) world.set(k, mode.start[k])

if (!manual || q.has('ui')) {
  if (mode?.ui) { // the bar of this view: it hides when the pointer stays away from it
    const ui = document.getElementById('ui'); ui.className = mode.barAt || ''; mode.ui(ui); const line = document.createElement('output'); line.id = 'status'
    ui.prepend(menu(world, here), ...(here === 'line' ? [line] : [])); if (here !== 'days') ui.append(credit()); const tell = () => { line.textContent = report(world) }; tell(); setInterval(tell, 700); let off
    let at = true, first = true // the pointer is at the bar, or the keyboard is in the bar
    const later = ms => { clearTimeout(off); off = setTimeout(() => { if (phone()) return; if (at && (ui.matches(':hover') || ui.contains(document.activeElement))) later(2500); else ui.classList.add('off') }, ms) }, wake = ms => { ui.classList.remove('off'); later(ms) }
    const move = e => { if (phone()) return; const was = at, off = ui.classList.contains('off'); at = ui.contains(e.target) || !(off && mode.busy?.()) && (mode.barAt === 'top' ? e.clientY < (off ? 56 : ui.offsetHeight + 12) : e.clientY > innerHeight - Math.max(mode.near || 130, off ? 0 : ui.offsetHeight + 12)); if (at) wake(6000); else if (was && !ui.classList.contains('off')) { later(first ? 8000 : mode.barAt === 'top' ? 2500 : 5000); first = false } }
    addEventListener('pointermove', move); addEventListener('pointerdown', move); addEventListener('keydown', e => { if (e.key === 'Tab' || ui.contains(document.activeElement)) { at = true; wake(6000) } }); wake(mode.stay || 6000); panel(ui, mode.open)
  } else makeUI({ world, life, change })
}
if (q.has('call')) setTimeout(() => life.call(q.get('call')), 2500) // a link can bring an animal
let last = 0, acc = 0, frames = 0, ms = 16, seen = [innerWidth, innerHeight]
const hand = finger() && !manual && pace({ gl, draw, size: (s, full) => { scale = s; most = full; resize() } }) // a phone or a tablet
function loop(now) {
  requestAnimationFrame(loop); if (innerWidth !== seen[0] || innerHeight !== seen[1]) { seen = [innerWidth, innerHeight]; dirty = true } // some phones report a turn too early
  if (hand && hand.skip()) return
  const gap = now - last, dt = Math.min(.05, gap / 1000 || .016); last = now
  if (gap > 400) acc = frames = slow = 0 // the window was covered: this says nothing about the speed
  step(dt); draw(); if (hand) return hand.seen(gap, now)
  acc += dt; frames++
  if (acc > 2) {
    ms = acc / frames * 1000; acc = 0; frames = 0
    // Lower the resolution only when the picture stays slow, and try to raise it again only after a calm half minute. After a try that failed, wait much longer.
    if (ms > 21) { calm = 0; if (++slow > 1) { slow = 0; if (raised) wait = Math.min(450, wait * 4); raised = false; if (scale > .6) { scale = Math.max(.6, scale * .86); dirty = true } } }
    else { slow = 0; if (++calm > wait && scale < top) { calm = 0; raised = true; scale = Math.min(top, scale * 1.1); dirty = true } }
  }
}
window.pond = {
  scene, gl, post, mirRT, caustics, ripples, draw,
  ready: true, life, world, cam, U, mode, hand, size(s, full) { scale = s; most = full; resize() }, recut(c) { cut = c; dirty = true },
  sim(s) { for (let i = 0, n = Math.round(s * 60); i < n; i++) step(1 / 60); draw(); return t },
  run(s, f) { for (let i = 0, n = Math.round(s * 60); i < n; i++) { if (f?.(i / 60) === true) break; step(1 / 60) } draw() },
  stats: () => ({ ms, scale, calls: gl.info.render.calls })
}
// The first picture waits a moment for the real weather, so that the pond opens in the right state.
if (!manual) { canvas.style.opacity = 0; const wait = document.getElementById('wait'), show = async () => { if (hand) { for (let i = 0; i < 60; i++) step(.05); await hand.start(); last = performance.now(); requestAnimationFrame(loop) } wait.remove(); canvas.style.opacity = 1; started() }; Promise.race([world.loaded, new Promise(r => setTimeout(r, 3000))]).then(() => { for (let i = 0; i < 6; i++) relight(1); setTimeout(show, 60) }) }
if (manual) queueMicrotask(() => { for (let i = 0; i < 6; i++) relight(1); draw(); document.getElementById('wait')?.remove(); started() }); else if (!hand) requestAnimationFrame(loop)
