// node tools/check-weather-list.mjs [picture.png]: which weather can be chosen, and does the list in the real page work?
import { chromium } from 'playwright-core'
import http from 'node:http'
import { readFile } from 'node:fs/promises'
const root = new URL('../dist/', import.meta.url)
const srv = http.createServer(async (r, s) => { try { const p = r.url.split('?')[0]; s.setHeader('content-type', p.endsWith('.js') ? 'application/javascript' : 'text/html'); s.end(await readFile(new URL('.' + (p === '/' ? '/index.html' : p), root))) } catch { s.statusCode = 404; s.end() } }).listen(0, '127.0.0.1')
await new Promise(r => srv.once('listening', r))
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] })
try {
  const pg = await b.newPage({ viewport: { width: 1280, height: 800 } }); pg.on('pageerror', e => console.log('PAGEERROR', e.message)); pg.on('console', m => m.type() === 'error' && console.log('error', m.text().slice(0, 300)))
  await pg.goto(`http://127.0.0.1:${srv.address().port}/`); await pg.waitForFunction(() => window.pond?.ready && window.pond.world.live, null, { timeout: 60000 }); await pg.waitForTimeout(1500)
  const off = () => pg.evaluate(() => [...document.querySelectorAll('#ui select')[1].options].filter(o => o.disabled).map(o => o.value).join(' ') || 'none')
  const status = () => pg.evaluate(() => document.getElementById('status').textContent)
  console.log('now       | off:', await off(), '|', await status())
  // The rule for other dates and temperatures, without the network.
  console.log(await pg.evaluate(() => { const w = window.pond.world, e = w.env, out = []; for (const [n, doy, air] of [['24 Dec mild', 358, 11.8], ['24 Dec cold', 358, -8], ['15 Mar mild', 74, 12], ['24 Apr mild', 114, 11], ['24 Apr cold', 114, 1], ['15 Jul', 196, 24], ['12 Oct', 285, 11]]) { w.env = { ...e, doy, air }; out.push(n.padEnd(12) + ' snow ' + (w.allowed('snow') ? 'on ' : 'off') + ' storm ' + (w.allowed('storm') ? 'on' : 'off')) } w.env = e; return out.join('\n') }))
  const sel = i => pg.locator('#ui select').nth(i)
  for (const s of ['spring', 'summer', 'autumn', 'openwinter', 'winter', 'now']) { await sel(0).selectOption(s); await pg.waitForTimeout(900); console.log(s.padEnd(10), '| off:', await off(), '|', await status()) }
  await sel(1).selectOption('snow'); await pg.locator('#ui input[type=range]').fill('12'); await pg.waitForTimeout(6000)
  console.log('snow      |', await status(), '|', JSON.stringify(await pg.evaluate(() => ({ snowfall: +window.pond.U.uSnowfall.value.toFixed(2), rain: +window.pond.U.uRain.value.toFixed(2), iced: window.pond.world.env.iced }))))
  if (process.argv[2]) await pg.screenshot({ path: process.argv[2] })
  await sel(0).selectOption('summer'); await pg.waitForTimeout(1500); console.log('snow, then summer |', await status(), '| off:', await off())
} finally { await b.close(); srv.close() }
