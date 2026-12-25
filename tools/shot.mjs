// node tools/shot.mjs "<query>" out.png [--w 1440 --h 900] [--run "js"] [--sim seconds] [--n frames --every seconds]
import { chromium } from 'playwright-core'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import http from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
const { values: v, positionals: [q = '', out = 'out/shot.png'] } = parseArgs({ allowPositionals: true, options: Object.fromEntries(['w', 'h', 'run', 'sim', 'n', 'every', 'dpr', 'print'].map(k => [k, { type: 'string' }])) })
const root = fileURLToPath(new URL('../dist/', import.meta.url))
const srv = http.createServer(async (r, s) => { try { const p = r.url.split('?')[0]; const f = await readFile(path.join(root, p === '/' ? 'index.html' : p)); s.setHeader('content-type', p.endsWith('.js') ? 'application/javascript' : 'text/html'); s.end(f) } catch { s.statusCode = 404; s.end() } }).listen(0, '127.0.0.1')
await new Promise(r => srv.once('listening', r))
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] })
try {
  const pg = await b.newPage({ viewport: { width: +(v.w || 1440), height: +(v.h || 900) }, deviceScaleFactor: +(v.dpr || 1) })
  const seen = new Set(), say = (k, x) => { const L = x.includes('Shader Error') ? x.split('\n').filter(l => /^ERROR|^>/.test(l)).join('\n') : x.slice(0, 600); if (!x.includes('useProgram') && !seen.has(L)) { seen.add(L); console.log(k, L) } }
  pg.on('pageerror', e => console.log('PAGEERROR', e.message)); pg.on('console', m => { if (['error', 'warning', 'log'].includes(m.type())) say(m.type(), m.text()) })
  await pg.goto(`http://127.0.0.1:${srv.address().port}/?manual=1&${q}`)
  await pg.waitForFunction(() => window.pond?.ready, null, { timeout: 60000 })
  if (v.run) await pg.evaluate(v.run)
  const n = +(v.n || 1)
  for (let i = 0; i < n; i++) {
    const res = await pg.evaluate(s => window.pond.sim(s), i ? +(v.every || 1) : +(v.sim || 1))
    if (v.print) console.log(JSON.stringify(await pg.evaluate(v.print)))
    await pg.screenshot({ path: n > 1 ? out.replace(/(\.\w+)$/, `-${String(i).padStart(2, '0')}$1`) : out })
  }
} finally { await b.close(); srv.close() }
