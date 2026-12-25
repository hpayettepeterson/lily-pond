// Looks at every picture and reports each one that turns dark for a moment.
// node tools/check-black.mjs busy                a busy computer: the page lowers its sharpness step by step
// node tools/check-black.mjs raise               a try to raise the sharpness, with a clock of its own
// node tools/check-black.mjs turn                changes of season, measured on the screen output
// node tools/check-black.mjs reset               the graphics chip starts again
// node tools/check-black.mjs summer[,winter...]  every animal of a season is called
// ROOT=<folder or address> tests another copy of the page.
import { chromium } from 'playwright-core'
import http from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
const mode = process.argv[2] || 'busy', root = process.env.ROOT || new URL('../dist/', import.meta.url).pathname, far = root.startsWith('http')
const srv = http.createServer(async (r, s) => { try { const p = r.url.split('?')[0]; s.setHeader('content-type', p.endsWith('.js') ? 'application/javascript' : 'text/html'); s.end(await readFile(path.join(root, p === '/' ? 'index.html' : p))) } catch { s.statusCode = 404; s.end() } })
if (!far) await new Promise(r => srv.listen(0, '127.0.0.1', r))
const url = far ? root : `http://127.0.0.1:${srv.address().port}/`, b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', ...(mode === 'raise' ? ['--disable-frame-rate-limit', '--disable-gpu-vsync'] : [])] })
const open = async (query, w, h, dpr = 1, before) => { const pg = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr }); pg.on('pageerror', e => console.log('PAGEERROR', e.message)); if (before) await pg.addInitScript(before); await pg.goto(url + '?' + query); await pg.waitForFunction(() => window.pond?.ready); await pg.evaluate(eye); return pg }
// The picture as 32 x 20 fields. It counts as dark when it, or a seventh of it, falls far below the pictures before it.
const eye = `(() => { const c = document.createElement('canvas'); c.width = 32; c.height = 20; const x = c.getContext('2d', { willReadFrequently: true }); let past = []; window.dark = []; window.jump = 0
  window.look = (tag, src = document.querySelector('canvas')) => { x.clearRect(0, 0, 32, 20); x.drawImage(src, 0, 0, 32, 20); const d = x.getImageData(0, 0, 32, 20).data, l = new Float32Array(640); let m = 0, hole = 0
    for (let i = 0; i < 640; i++) { l[i] = d[i * 4] * .3 + d[i * 4 + 1] * .6 + d[i * 4 + 2] * .1; m += l[i] / 640 }
    const o = past.at(-5); if (o) for (let i = 0; i < 640; i++) if (o.l[i] > 14 && l[i] < o.l[i] * .3) hole++
    const mid = past.map(p => p.m).sort((a, b) => a - b)[past.length >> 1] ?? m; if (m < mid * .6 || hole > 90) dark.push({ tag, light: +m.toFixed(1), before: +mid.toFixed(1), hole })
    if (past.length) jump = Math.max(jump, Math.abs(m / past.at(-1).m - 1)); past.push({ m, l }); if (past.length > 24) past.shift(); return m }; window.fresh = () => { past = [] } })()`
try {
  if (mode === 'busy') {
    const pg = await open('season=summer&weather=sun&hour=14', 960, 600, 2); await pg.waitForTimeout(3600)
    console.log('busy', JSON.stringify(await pg.evaluate(() => new Promise(done => { const t0 = performance.now(), sizes = []; let n = 0, last = 0 // every picture takes 30 ms longer
      const f = () => { const t = (performance.now() - t0) / 1000, s = pond.stats().scale; if (s !== last) sizes.push(+(last = s).toFixed(2)); n++; look('at ' + t.toFixed(2) + ' s, sharpness ' + s.toFixed(2)); const e = performance.now() + 30; while (performance.now() < e); t > 26 ? done({ pictures: n, sizes, jump: +jump.toFixed(3), dark }) : requestAnimationFrame(f) }; requestAnimationFrame(f) }))))
  } else if (mode === 'raise') {
    const pg = await open('season=summer&weather=sun&hour=14', 240, 150, 2, () => { const raf = requestAnimationFrame.bind(window); let real, now = 1000; window.pace = 20; window.requestAnimationFrame = f => raf(t => { if (t !== real) { real = t; now += window.pace } f(now) }); window.clock = () => now / 1000 })
    console.log('raise', JSON.stringify(await pg.evaluate(() => new Promise(done => { const log = []; let last = pond.stats().scale, end = 1e9, up = 0; pace = 45
      const f = () => { const s = pond.stats().scale; if (s !== last) { log.push(`${clock().toFixed(0)} s: ${last.toFixed(2)} to ${s.toFixed(2)}`); if (s > last) { up++; pace = 45 } else if (up || log.length > 1) { pace = 20; if (up) end = Math.min(end, clock() + 60) } last = s } look('at ' + clock().toFixed(1) + ' s'); clock() > end ? done({ log, dark }) : requestAnimationFrame(f) }; requestAnimationFrame(f) }))))
  } else if (mode === 'turn') {
    const pg = await open('season=summer&weather=sun&hour=14', 800, 500), see = await b.newPage(); await see.setContent('<canvas></canvas>'); await see.evaluate(eye); await pg.waitForTimeout(3600)
    const cdp = await pg.context().newCDPSession(pg), shots = []; cdp.on('Page.screencastFrame', f => { shots.push([f.metadata.timestamp, f.data]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) }); await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 60, maxWidth: 400, maxHeight: 250 })
    const marks = []; for (const s of ['autumn', 'spring', 'winter', 'summer']) { marks.push([Date.now() / 1000, s]); await pg.locator('#ui select').first().selectOption(s); await pg.waitForTimeout(s === 'spring' ? 300 : 2000) } await cdp.send('Page.stopScreencast')
    const light = await see.evaluate(async S => { const o = []; for (const d of S) o.push(+look('', await createImageBitmap(await (await fetch('data:image/jpeg;base64,' + d)).blob())).toFixed(0)); return o }, shots.map(s => s[1]))
    marks.forEach(([t, s], i) => { const L = light.filter((_, k) => shots[k][0] >= t && shots[k][0] < (marks[i + 1]?.[0] ?? 1e12)); console.log('turn to', s.padEnd(7), 'pictures', L.length, 'lowest light', Math.min(...L), '| first and last', L[0], L.at(-1), '|', L.slice(0, 40).join(' ')) }); console.log('layers left', await pg.evaluate(() => document.querySelectorAll('.old').length))
  } else if (mode === 'reset') {
    const pg = await open('season=summer&weather=sun&hour=14', 800, 500); await pg.waitForTimeout(3600); const lum = () => pg.evaluate(() => new Promise(r => requestAnimationFrame(() => r(+look('').toFixed(0))))), a = await lum()
    await pg.evaluate(() => { window.first = true; const x = pond.gl.getContext().getExtension('WEBGL_lose_context'); x.loseContext(); setTimeout(() => x.restoreContext(), 600) }); await pg.waitForTimeout(6500); if (!await pg.evaluate(() => !!window.look)) await pg.evaluate(eye)
    console.log('reset', JSON.stringify({ before: a, after: await lum(), startedAgain: await pg.evaluate(() => !window.first) })); await pg.screenshot({ path: 'out/reset.png' })
  } else await Promise.all(mode.split(',').map(async season => {
    const pg = await open(`manual=1&season=${season}&weather=sun&hour=13`, 240, 150)
    for (const name of await pg.evaluate(() => pond.life.names)) { const r = await pg.evaluate(name => { if (!pond.life.here(name)) return null; const n0 = dark.length, W = pond.life.W; fresh(); pond.life.call(name); let near = 9, who = '', low = 1e9
        const all = Object.entries({ bass: W.bass[0], father: W.father, sunfish: W.sunfish, loon: W.loon, turtle: W.turtle, frog: W.frog, eel: W.eel, beaver: W.beaver }).concat(W.perch.fish.map(f => ['perch', f]), W.fry.fish.map(f => ['young bass', f]))
        for (let i = 0; i < 144; i++) { pond.sim(1 / 12); low = Math.min(low, look(name + ' ' + (i / 12).toFixed(1) + ' s')); for (const [k, o] of all) { if (!o || o.hidden) continue; const d = o.pos.distanceTo(pond.cam.position); if (d < near) { near = d; who = k } } }
        return `nearest ${near.toFixed(2)} m (${who}), lowest light ${low.toFixed(0)}, dark pictures ${dark.length - n0} ${dark.length > n0 ? JSON.stringify(dark.slice(n0, n0 + 4)) : ''}` }, name); if (r) console.log(season.padEnd(10), name.padEnd(16), r) }
  }))
} finally { await b.close(); srv.close() }
