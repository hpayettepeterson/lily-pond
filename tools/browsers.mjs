// ADDR=<address> node tools/browsers.mjs chrome|firefox|safari   opens the page in this browser, waits for the weather, changes the season and calls the beaver
import { chromium, firefox, webkit } from 'playwright-core'
const [,, n] = process.argv, E = { chrome: chromium, firefox, safari: webkit }[n]
const b = await E.launch(n === 'chrome' ? { args: ['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--mute-audio'] } : {})
const p = await b.newPage({ viewport: { width: 1280, height: 780 } }), e = []
p.on('pageerror', x => e.push(x.message.slice(0,200))); p.on('console', m => ['error','warning'].includes(m.type()) && e.push(m.text().slice(0,200))); p.on('requestfailed', r => e.push('failed ' + r.url().slice(0,80)))
try { await p.goto(process.env.ADDR || 'https://hpayettepeterson.github.io/lily-pond/'); await p.waitForFunction(() => window.pond?.ready && window.pond.world.live, null, { timeout: 25000 }); await p.waitForTimeout(1500)
  console.log(n, await p.evaluate(() => document.getElementById('status').textContent))
  await p.mouse.move(400, 300); await p.locator('#ui select').nth(0).selectOption('summer'); await p.locator('#ui input[type=range]').fill('14'); await p.waitForTimeout(900); await p.getByRole('button', { name: 'Beaver' }).click(); await p.waitForTimeout(4800)
  console.log(n, await p.evaluate(() => document.getElementById('status').textContent), JSON.stringify(await p.evaluate(() => ({ ...pond.stats(), beaver: pond.life.W.beaver.m }))))
  await p.screenshot({ path: `out/live-${n}.png`, timeout: 15000 }) } catch (x) { console.log(n, 'FAIL', x.message.slice(0, 200)) }
console.log(n, 'errors', JSON.stringify([...new Set(e)].slice(0, 6))); await b.close()
