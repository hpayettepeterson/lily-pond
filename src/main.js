import * as T from 'three'
import { U, Caustics, MASK } from './water.js'
import { World } from './world.js'
import { makeSurface, makeBackdrop } from './surface.js'
import { makePond } from './pond.js'
import { Post, makeMotes } from './post.js'
import { makeLife } from './life.js'
import { makeUI } from './ui.js'

const q = new URLSearchParams(location.search), canvas = document.querySelector('canvas')
const gl = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false })
gl.outputColorSpace = T.LinearSRGBColorSpace; gl.toneMapping = T.NoToneMapping; gl.autoClear = false
const cam = new T.PerspectiveCamera(52, 1, .06, 60), scene = new T.Scene()
const caustics = new Caustics()
const mirCam = new T.PerspectiveCamera(), mirRT = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 2 }), mirM = new T.Matrix4()
const maskRT = new T.WebGLRenderTarget(1024, 1024, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, depthBuffer: false }); U.tMask.value = maskRT.texture
const blank = new T.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true
const maskCam = new T.OrthographicCamera(-MASK / 2, MASK / 2, MASK / 2, -MASK / 2, .1, 30); maskCam.position.set(U.uMaskC.value.x, 12, U.uMaskC.value.y); maskCam.up.set(0, 0, -1); maskCam.lookAt(U.uMaskC.value.x, 0, U.uMaskC.value.y); maskCam.layers.set(2)
cam.layers.set(0); mirCam.layers.set(1)
const post = new Post(gl, cam)
scene.add(makeBackdrop(), makeSurface(mirRT.texture, mirM), makePond(gl), makeMotes())
const life = makeLife(scene, cam, q, gl)

const top = Math.min(devicePixelRatio || 1, 1.3)
let look = 0, scale = top, slow = 0, calm = 0, wait = 15, raised = false, dirty = false, t = +(q.get('t') || 40)
const manual = q.has('manual')
const world = new World(q, (env, soft) => queueMicrotask(() => life.season(env, soft))), fin = post.final.mat.uniforms
function relight(dt) { const e = world.step(dt); fin.exposure.value = world.exposure; fin.night.value = world.night; life.weather(e) }
const clearView = q.has('clear') && (() => { U.uC.value.setScalar(.02); U.uKd.value.setScalar(.02); U.uScat.value.setScalar(.004); fin.exposure.value = .62 })
function resize() {
  const w = innerWidth, h = innerHeight; gl.setPixelRatio(scale); gl.setSize(w, h, false)
  cam.aspect = w / h; cam.fov = w < h ? 84 : 70; look = w < h ? .13 : 0; cam.updateProjectionMatrix(); U.uPx.value = 2 * Math.tan(cam.fov * Math.PI / 360) / (h * scale)
  const a = Math.round(w * scale), b = Math.round(h * scale); post.size(a, b); mirRT.setSize(a >> 1, b >> 1)
}
// A new size empties the picture. So the size changes only just before the next picture is drawn, never after it: the screen must not turn black.
addEventListener('resize', () => { dirty = true }); resize()
// After a graphics reset the painted fish skins are gone: start again.
canvas.addEventListener('webglcontextrestored', () => location.reload())

function draw() {
  if (dirty) { dirty = false; resize() }
  U.uTime.value = t
  cam.position.set(.012 * Math.sin(t * .23), -1.12 + .010 * Math.sin(t * .31), .012 * Math.sin(t * .17)); cam.rotation.set(.25 + .003 * Math.sin(t * .27), look + .004 * Math.sin(t * .19), .003 * Math.sin(t * .21)); cam.updateMatrixWorld()
  if (q.has('free') || q.has('follow')) life.freeCam?.(cam)
  caustics.render(gl)
  gl.setClearColor(0, 0)
  U.uMir.value = 2; U.tMask.value = blank; gl.setRenderTarget(maskRT); gl.clear(); gl.render(scene, maskCam); U.tMask.value = maskRT.texture
  // Mirrored eye above the surface for total internal reflection
  mirCam.position.set(cam.position.x, -cam.position.y, cam.position.z); mirCam.rotation.set(-cam.rotation.x, cam.rotation.y, -cam.rotation.z); mirCam.fov = cam.fov; mirCam.aspect = cam.aspect; mirCam.near = .06; mirCam.far = 30; mirCam.updateProjectionMatrix(); mirCam.updateMatrixWorld()
  mirM.multiplyMatrices(mirCam.projectionMatrix, mirCam.matrixWorldInverse)
  U.uMir.value = 1; gl.setRenderTarget(mirRT); gl.clear(); gl.render(scene, mirCam)
  U.uMir.value = 0; gl.setRenderTarget(post.main); gl.clear(); gl.render(scene, cam)
  post.finish(null)
}
// A new season: the old picture stays on top and fades out, so that the screen never turns dark in between.
function turn(v) {
  draw(); const old = document.querySelector('.old'), c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'old'; c.width = canvas.width; c.height = canvas.height; x.drawImage(canvas, 0, 0)
  if (old) { x.globalAlpha = +getComputedStyle(old).opacity; x.drawImage(old, 0, 0, c.width, c.height); old.remove() }
  canvas.after(c); world.set('season', v); for (let i = 0; i < 6; i++) relight(1)
  requestAnimationFrame(() => requestAnimationFrame(() => { c.style.opacity = 0; setTimeout(() => c.remove(), 1000) }))
}
function step(dt) { t += dt; U.uTime.value = t; relight(dt); if (clearView) clearView(); life.step(dt, t) }

if (!manual || q.has('ui')) makeUI({ world, life, change(k, v) { if (k === 'season') turn(v); else world.set(k, v) } })
let last = 0, acc = 0, frames = 0, ms = 16
function loop(now) {
  requestAnimationFrame(loop)
  const gap = now - last, dt = Math.min(.05, gap / 1000 || .016); last = now
  if (gap > 400) acc = frames = slow = 0 // the window was covered: this says nothing about the speed
  step(dt); draw(); acc += dt; frames++
  if (acc > 2) {
    ms = acc / frames * 1000; acc = 0; frames = 0
    // Lower the resolution only when the picture stays slow, and try to raise it again only after a calm half minute. After a try that failed, wait much longer.
    if (ms > 21) { calm = 0; if (++slow > 1) { slow = 0; if (raised) wait = Math.min(450, wait * 4); raised = false; if (scale > .6) { scale = Math.max(.6, scale * .86); dirty = true } } }
    else { slow = 0; if (++calm > wait && scale < top) { calm = 0; raised = true; scale = Math.min(top, scale * 1.1); dirty = true } }
  }
}
window.pond = {
  scene, gl, post, mirRT, caustics, draw,
  ready: true, life, world, cam, U,
  sim(s) { for (let i = 0, n = Math.round(s * 60); i < n; i++) step(1 / 60); draw(); return t },
  stats: () => ({ ms, scale, calls: gl.info.render.calls })
}
// The first picture waits a moment for the real weather, so that the pond opens in the right state.
if (!manual) { canvas.style.opacity = 0; const show = () => { canvas.style.opacity = 1 }; Promise.race([world.loaded, new Promise(r => setTimeout(r, 3000))]).then(() => { for (let i = 0; i < 6; i++) relight(1); setTimeout(show, 60) }) }
if (manual) queueMicrotask(() => { for (let i = 0; i < 6; i++) relight(1); draw() }); else requestAnimationFrame(loop)
