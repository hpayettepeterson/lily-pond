import { line } from './line.js'
import { U } from '../water.js'
import { pondClock, pondBudget, atPond } from '../world.js'
import { clamp, mix } from '../actors.js'
import { el, fmt } from './bar.js'
import { finger, phone, away } from './panel.js'
const { round, floor, min, max, abs, cos, sqrt, PI } = Math

// Any day since 1940: the pond with the real weather of that day. Water temperature and ice are calculated from the days before it.
const DAY = 864e5, T0 = Date.UTC(1940, 0, 1), LAT = 43.98, LON = -69.62
const index = (y, m, d) => round((Date.UTC(y, m - 1, d) - T0) / DAY), date = i => new Date(T0 + i * DAY), iso = i => date(i).toISOString().slice(0, 10), fromIso = s => index(...s.split('-').map(Number))
const text = (i, o = { month: 'long', day: 'numeric', year: 'numeric' }) => date(i).toLocaleDateString('en-US', { timeZone: 'UTC', ...o })
const F = c => `${round(c * 9 / 5 + 32)} °F`, inches = m => `${max(1, round(m / .0254))} in`
const svg = (n, o = {}, p) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in o) e.setAttribute(k, o[k]); p?.append(e); return e }

/* Weather of every day: a small table made from the archive. The days after the table come from the archive and from the live request. */
const D = { n: 0 }, KEYS = ['hi', 'lo', 'mean', 'snow', 'rain', 'cloud', 'wind', 'water', 'ice', 'cover'], DAILY = 'temperature_2m_mean,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_sum,cloud_cover_mean,wind_speed_10m_max'
const ARCHIVE = 'https://archive-api.open-meteo.com/v1/archive', NOW = () => { const c = pondClock(); return index(c.year, c.month, c.day) }
function read(s) {
  const b = atob(s), n = b.length / 7, N = max(n, NOW()) + 400; for (const k of KEYS) D[k] = new Float32Array(N); D.n = D.archive = n
  for (let i = 0; i < n; i++) { const v = j => b.charCodeAt(i * 7 + j); D.mean[i] = v(0) / 2 - 45; D.hi[i] = v(1) / 2 - 45; D.lo[i] = v(2) / 2 - 45; D.snow[i] = v(3) / 4; D.rain[i] = (v(4) / 20) ** 2; D.cloud[i] = v(5) / 100; D.wind[i] = v(6) }
}
function add(d) {
  const a = fromIso(d.time[0]), t = d.temperature_2m_mean, end = t.findLastIndex(Number.isFinite); if (a > D.n) return
  for (let k = max(0, D.archive - a); k <= end; k++) {
    const i = a + k; D.n = max(D.n, i + 1); if (!Number.isFinite(t[k])) { for (const n of KEYS) D[n][i] = D[n][i - 1]; continue } // a missing day is like the day before
    D.mean[i] = t[k]; D.hi[i] = d.temperature_2m_max[k]; D.lo[i] = d.temperature_2m_min[k]; D.snow[i] = d.snowfall_sum[k] || 0; D.rain[i] = d.precipitation_sum[k] || 0; D.cloud[i] = (d.cloud_cover_mean[k] ?? 50) / 100; D.wind[i] = d.wind_speed_10m_max[k] || 10
  }
}
// The live request knows the last 90 days. When the table ended before that, the archive gives the days in between.
async function extend(d) {
  if (!d?.cloud_cover_mean) return; const a = fromIso(d.time[0])
  if (a > D.n) await fetch(`${ARCHIVE}?latitude=${LAT}&longitude=${LON}&start_date=${iso(D.n)}&end_date=${iso(a - 1)}&daily=${DAILY}&timezone=America%2FNew_York`, { signal: AbortSignal.timeout(20000), referrerPolicy: 'no-referrer' }).then(r => r.ok ? r.json() : null).then(j => { if (j?.daily) add(j.daily) }).catch(() => { })
  add(d); budget()
}
const doyOf = i => { const d = date(i); return round((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY) + 1 }
function budget() { pondBudget(Array.from({ length: D.n }, (_, i) => ({ t: D.mean[i], snowfall: D.snow[i], rain: D.rain[i], doy: doyOf(i) })), (i, w, c, s) => { D.water[i] = w; D.ice[i] = c; D.cover[i] = s }, .18) }

/* The hours of one day come from the archive when that day is opened. Without them the values of the whole day are used. */
const store = new Map()
function hours(i) {
  if (!store.has(i)) { const o = { v: null }; store.set(i, o); if (store.size > 40) store.delete(store.keys().next().value)
    const u = `${i < NOW() - 60 ? ARCHIVE : 'https://api.open-meteo.com/v1/forecast'}?latitude=${LAT}&longitude=${LON}&start_date=${iso(i)}&end_date=${iso(i + 1)}&hourly=temperature_2m,cloud_cover,precipitation,snowfall,wind_speed_10m,wind_direction_10m&timezone=GMT&timeformat=unixtime`
    fetch(u, { signal: AbortSignal.timeout(20000), referrerPolicy: 'no-referrer' }).then(r => r.ok ? r.json() : null).then(j => { const h = j?.hourly; if (h?.temperature_2m?.slice(0, 29).every(Number.isFinite)) o.v = h }).catch(() => { }) }
  return store.get(i).v
}
const drops = mm => mm > .08 ? clamp(.16 + .42 * sqrt(mm / 3), 0, 1) : 0, flakes = cm => cm > .05 ? clamp(.28 + .6 * sqrt(cm / 2), 0, 1) : 0
const still = { fog: 0, storm: 0 }
function weatherAt(i, h, whole) {
  const H = !whole && hours(i)
  if (H) { const d = date(i), x = clamp((atPond(d.getUTCFullYear(), doyOf(i), h) / 1000 - H.time[0]) / 3600, 0, H.time.length - 1.001), a = floor(x), k = x - a, v = n => mix(H[n][a] ?? 0, H[n][a + 1] ?? 0, k), s = v('snowfall'), p = v('precipitation'), W = H.wind_direction_10m, from = Number.isFinite(W?.[a]) ? W[a] + (((W[a + 1] ?? W[a]) - W[a] + 540) % 360 - 180) * k : undefined; const wet = max(flakes(s), s > .05 ? 0 : drops(p)); return { ...still, cloud: max(v('cloud_cover') / 100, wet > .2 ? .92 : 0), snow: flakes(s), rain: s > .05 ? 0 : drops(p), wind: clamp(v('wind_speed_10m') / 40, .04, 1), air: v('temperature_2m'), kmh: v('wind_speed_10m'), from } }
  const r = D.rain[i], s = D.snow[i], wind = D.wind[i] * .62, air = whole ? D.mean[i] : (D.hi[i] + D.lo[i]) / 2 - (D.hi[i] - D.lo[i]) / 2 * cos((h - 3.5) / 24 * 2 * PI)
  if (whole) return { ...still, cloud: D.cloud[i], rain: s > .4 || r < 1 ? 0 : clamp(r / 26, .12, .85), snow: s > .4 ? clamp(s / 14, .2, 1) : 0, wind: clamp(wind / 40, .04, 1), air, kmh: wind }
  const wet = r > .6, part = clamp(.12 + r / 18, 0, 1), mid = (i * 7.31 + 13.7) % 24, off = min(abs(h - mid), 24 - abs(h - mid)), on = wet && off < 12 * part ? 1 : 0 // when nothing is known about the hours, a wet day has one wet part
  return { ...still, cloud: on ? max(.9, D.cloud[i]) : D.cloud[i], rain: on && s < .4 ? drops(r / 24 / part) : 0, snow: on && s >= .4 ? flakes(s / 24 / part) : 0, wind: clamp(wind / 40, .04, 1), air, kmh: wind }
}
const word = (w, night) => { const a = w.snow > .05 ? (w.snow > .75 ? 'heavy snow' : 'snow') : w.rain > .05 ? (w.rain > .72 ? 'heavy rain' : w.rain < .3 ? 'light rain' : 'rain') : w.cloud > .85 ? 'cloudy' : w.cloud > .3 ? (night ? 'some clouds' : 'sun and clouds') : night ? 'clear' : 'sun'; return a + (w.kmh > 38 ? ', strong wind' : '') }

/* The ice of every winter */
function winters() {
  const L = []; for (let y = 1940; index(y, 11, 1) < D.n; y++) { const a = index(y, 7, 1), b = min(index(y + 1, 7, 1), D.n), o = { y, seg: [], days: 0, top: 0, at: a }; let s = -1; for (let i = a; i <= b; i++) { const c = i < b ? D.ice[i] : 0; if (c > .01) { if (s < 0) s = i; o.days++; if (c > o.top) { o.top = c; o.at = i } } else if (s >= 0) { o.seg.push([s, i - 1]); s = -1 } } o.first = o.seg[0]?.[0]; o.last = o.seg.at(-1)?.[1]; o.open = o.last === D.n - 1; o.now = index(y + 1, 7, 1) > D.n; L.push(o) }
  return L
}

export function days(ctx) {
  const { world, life, fade, canvas, manual } = ctx
  document.head.append(el('style', { textContent: `
#day{position:fixed;left:0;top:0;padding:20px 110px 46px 26px;color:#fbf6ea;font:17px/1.45 system-ui,sans-serif;text-shadow:0 1px 10px rgba(0,0,0,.6),0 0 2px rgba(0,0,0,.45);pointer-events:none}#day.dark{color:#0f1c26;text-shadow:0 0 14px rgba(255,255,255,.45)}#day.under{background:radial-gradient(100% 100% at 0 0,rgba(16,11,5,.72),rgba(16,11,5,.5) 48%,rgba(16,11,5,0) 100%)}
#day b{display:block;font-size:34px;line-height:1.15;font-weight:650;letter-spacing:-.01em}#day p{margin:2px 0 0}
#ui.days{background:rgba(20,15,9,.84);padding:14px 20px 12px;gap:10px 10px}#ui.days input[type=date]{width:auto;font:inherit;color:inherit;background:#3b2f1d;border:0;border-radius:4px;padding:5px 7px;color-scheme:dark}#ui.days input[type=range]{width:170px}
#ui.days .set{margin-right:6px}#ui.days .head{display:flex;gap:14px;align-items:baseline;width:100%;margin-top:2px}#ui.days .head b{font-size:14px;font-weight:600}#ui.days .head button{margin-left:auto}
#ice{width:100%;height:150px;outline:none;cursor:pointer;overflow:visible}#ice text{fill:#f3ead8;opacity:.78;font:12px system-ui,sans-serif}#ice:focus-visible{outline:2px solid #d9a648;outline-offset:3px}
#tip{position:fixed;z-index:3;padding:8px 11px;border-radius:6px;background:#0f0b06;color:#f3ead8;font:13px/1.45 system-ui,sans-serif;pointer-events:none;white-space:nowrap;box-shadow:0 2px 14px rgba(0,0,0,.5)}#tip b{display:block;font-size:14px}#tip[hidden]{display:none}
#list{position:fixed;z-index:2;right:20px;top:20px;bottom:264px;width:min(560px,calc(100vw - 40px));overflow:auto;background:rgba(20,15,9,.95);color:#f3ead8;font:13px/1.3 system-ui,sans-serif;border-radius:8px}#list[hidden]{display:none}#list table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}#list th{position:sticky;top:0;background:#1d160d;text-align:left;font-weight:600;padding:9px 12px}#list td{padding:5px 12px}#list tr:nth-child(even) td{background:rgba(255,240,210,.05)}#list button{font:inherit;color:inherit;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}#list .close{display:none}
.phone #day{padding:max(14px,env(safe-area-inset-top)) 160px 30px max(16px,env(safe-area-inset-left));font-size:15px}.phone #day b{font-size:21px}
.phone #ui.days{padding:12px max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));gap:8px}.phone #ui.days .views{flex-basis:100%}.phone #ui.days input[type=date]{flex:1 1 90px;width:0;padding:0 5px;-webkit-appearance:none;appearance:none}@media (pointer:coarse){#ui.days input[type=date]::-webkit-calendar-picker-indicator{display:none}}.phone #ui.days input[type=range]{width:0}
.phone #ui.days .set{margin:0;gap:2px}.phone #ui.days .set button{min-width:38px;padding:0;font-size:18px}.phone #ui.days label.time{flex:1 1 300px}.phone #ui.days>button{order:3;flex:1 1 90px}.phone #ui.days>select{order:4;flex:1 1 160px;padding:0 24px 0 9px}
.phone #ui.days .head{order:5;display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 10px;margin:0}.phone #ui.days .head span{font-size:13px;grid-column:1}.phone #ui.days .head button{grid-area:1/2/3/3}.phone #ice{order:6;height:142px;touch-action:pan-y}.phone #ui.days a.credit{order:7}
.phone #list{inset:0;bottom:0!important;width:auto;z-index:6;border-radius:0;font-size:15px;padding:max(0px,env(safe-area-inset-top)) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}.phone #list td{padding:9px 8px}.phone #list th{padding:10px 8px;top:52px}.phone #list .close{display:block;position:sticky;top:0;width:100%;min-height:52px;background:#1d160d;font-size:16px;font-weight:600;text-align:left;padding:0 8px;z-index:1}` }))
  if (!window.WEATHER_DAYS) { document.body.append(el('p', { id: 'day', textContent: 'The weather table (weather.js) is missing.' })); return {} }
  read(window.WEATHER_DAYS); budget()
  const L = line(ctx); let above = true; const view = v => fade(() => { above = v; U.uPadLight.value = v ? .45 : 1 }) // the eye at the waterline, or under the water
  world.onSeason = null
  const S = { i: 0, h: 12, frac: 0, live: true, play: null, faded: -9, t: 0 }, today = () => min(D.n - 1, NOW())
  S.i = today()

  const envOf = (i, f) => { const b = clamp(i, 0, D.n - 1), a = max(0, b - 1), both = D.ice[a] > 0 === D.ice[b] > 0, k = both ? f : f < .5 ? 0 : 1, m = n => mix(D[n][a], D[n][b], k), ice = m('ice'); return { water: m('water'), ice, snow: ice > 0 ? clamp(m('cover') / .12, 0, .9) : 0, deep: m('cover'), doy: doyOf(b) } }
  const put = () => { const d = date(S.i), whole = S.play === 'year', f = whole ? S.frac : S.h / 24, wx = weatherAt(S.i, S.h, whole), env = envOf(S.i, f); env.air = wx.air; world.past = { year: d.getUTCFullYear(), doy: env.doy, frac: f, env, wx }; world.hour = S.h; world.year() }
  const iced = e => e.ice > .01
  // Go to a day. The old picture fades out over the new one.
  function go(i, h = S.h, play = null) {
    S.i = clamp(i, 1, D.n - 1); S.h = h; S.frac = S.h / 24; S.live = false; S.play = play; S.faded = S.t; world.season = world.weather = 'now'; hours(S.i)
    fade(() => { put(); life.season(world.env, true) }); show()
  }
  function live() { S.live = true; S.play = null; S.i = today(); S.faded = S.t; fade(() => { world.past = null; world.season = world.weather = world.hour = 'now'; world.year(); life.season(world.env, true) }); show() }
  function play(k) { if (S.play === k) { S.play = null; if (k === 'year') hours(S.i) } else { if (S.live) go(today(), world.h, k); S.play = k; S.frac = S.h / 24; if (k === 'year') { if (S.i > D.n - 5) go(S.i - 365, 12, k); S.h = 12 } } show() }

  /* text at the top */
  const big = el('b'), line1 = el('p'), line2 = el('p'); const day = el('div', { id: 'day' }, big, line1, line2); document.body.append(day)
  function show() {
    day.className = !above ? 'under' : L.bright() > .46 ? 'dark' : ''
    const n = world.dim > .6, e = world.env, i = S.i, w = S.live ? null : world.past?.wx, ice = world.env.iced ? `Ice ${inches(e.ice)}${(world.past?.env.deep ?? 0) > .02 ? `, snow on the ice ${inches(world.past.env.deep)}` : ''}` : `Water ${F(e.water)}`
    const c = pondClock(); const size = phone() ? 'short' : 'long'; big.textContent = text(S.live ? index(c.year, c.month, c.day) : i, { weekday: size, month: size, day: 'numeric', year: 'numeric' })
    if (S.live) { line1.textContent = `${fmt(world.h)}, now${world.live ? `: ${world.live.name}, ${F(world.live.air)}` : ''}`; line2.textContent = ice }
    else if (S.play === 'year') { line1.textContent = `High ${F(D.hi[i])}, low ${F(D.lo[i])}`; line2.textContent = ice }
    else { const m = n && world.moon?.alt > 0 && w.cloud < .85 ? `, moon ${round(world.moon.lit * 100)}% lit` : ''; line1.textContent = `${fmt(S.h)}, ${word(w, n)}, ${F(w.air)}${m}`; line2.textContent = `High ${F(D.hi[i])}, low ${F(D.lo[i])}. ${ice}` }
    bar.show?.()
  }

  /* controls and the chart of the winters */
  const bar = {}
  function ui(box) {
    box.classList.add('days'); let L = winters(), over = null, focus = null
    const pick = el('input', { type: 'date', min: '1940-01-02', ariaLabel: 'Date' }); pick.addEventListener('change', () => { if (pick.value >= pick.min && pick.value <= pick.max) go(fromIso(pick.value)) })
    const b = (t, f, label) => el('button', { type: 'button', textContent: t, ariaLabel: label || t, onclick: e => { f(); e.currentTarget.blur() } })
    const year = n => { const d = date(S.i), y = d.getUTCFullYear() + n, m = d.getUTCMonth(), k = min(d.getUTCDate(), new Date(Date.UTC(y, m + 1, 0)).getUTCDate()); go(index(y, m + 1, k)) }
    const range = el('input', { type: 'range', min: 0, max: 23.95, step: .05, ariaLabel: 'Time', oninput: () => { S.h = +range.value; S.play = null; if (S.live) go(today(), S.h); else { put(); show() } }, onchange: () => range.blur() }), out = el('output')
    const pd = b('Play the day', () => { play('day'); if (S.play) away() }), py = b('Play the year', () => { play('year'); if (S.play) away() }), now = b('Today', live)
    const most = (k, s = 1) => { let m = 1; for (let i = 1; i < D.n; i++) if (D[k][i] * s > D[k][m] * s) m = i; return m }
    const rec = el('select', { ariaLabel: 'Records' }); const R = [['Hottest day', 'hi', 1, 14, v => F(v)], ['Coldest day', 'lo', -1, 7.5, v => F(v)], ['Most rain', 'rain', 1, 12, v => `${(v / 25.4).toFixed(1)} in`], ['Most snow', 'snow', 1, 12, v => `${round(v / 2.54)} in`], ['Strongest wind', 'wind', 1, 12, v => `${round(v / 1.609)} mph`], ['Thickest ice', 'ice', 1, 12, v => inches(v)]].map(([n, k, s, h, f]) => { const i = most(k, s); return { i, h, t: `${n}: ${f(D[k][i])}, ${text(i)}` } })
    rec.append(el('option', { textContent: 'Records since 1940', value: '' }), ...R.map((r, k) => el('option', { textContent: r.t, value: k }))); rec.onchange = () => { const r = R[rec.value]; rec.value = ''; rec.blur(); if (r) go(r.i, r.h) }
    const eye = el('select', { ariaLabel: 'View' }, el('option', { textContent: 'At the waterline', value: '1' }), el('option', { textContent: 'Under the water', value: '' })); eye.onchange = () => { view(!!eye.value); eye.blur() }
    const list = el('div', { id: 'list', hidden: true }), tab = b('Table', () => { list.hidden = !list.hidden; list.style.bottom = box.offsetHeight + 12 + 'px'; tab.setAttribute('aria-pressed', !list.hidden) }), chart = svg('svg', { id: 'ice', tabindex: 0, role: 'img', 'aria-label': 'Ice on the pond in each winter since 1940. Use the arrow keys to move and Enter to open a day.' }), tip = el('div', { id: 'tip', hidden: true })
    box.append(pick, el('div', { className: 'set', role: 'group', ariaLabel: 'Day' }, b('−', () => go(S.i - 1), 'One day back'), el('span', { textContent: 'Day' }), b('+', () => go(S.i + 1), 'One day on')), el('div', { className: 'set', role: 'group', ariaLabel: 'Year' }, b('−', () => year(-1), 'One year back'), el('span', { textContent: 'Year' }), b('+', () => year(1), 'One year on')), el('label', { className: 'time' }, 'Time', range, out), pd, py, eye, rec, now,
      el('div', { className: 'head' }, el('b', { textContent: 'Ice on the pond, every winter since 1940' }), el('span', { textContent: `Calculated from the weather. ${finger() ? 'Tap' : 'Click on'} a day to see it.` }), tab), chart)
    document.body.append(tip, list)
    box.append(el('a', { className: 'credit', href: 'https://open-meteo.com/', target: '_blank', rel: 'noreferrer', textContent: 'Weather: ERA5, Copernicus Climate Change Service, by Open-Meteo' }))

    /* one column for each winter: November at the top, April at the bottom */
    const TOP = 4, H = 124, LEFT = 40, A = [11, 12, 1, 2, 3, 4, 5], G = { w: 0, slot: 0 }, months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']; let mark, hi, cells = []
    const dayY = (o, i) => TOP + (i - index(o.y, 11, 1)) / 181.25 * H, colX = k => LEFT + (k + .5) * G.slot
    function build() {
      chart.replaceChildren(); const w = chart.clientWidth || box.clientWidth - 40; G.w = w; G.slot = (w - LEFT - 6) / L.length; const bw = min(24, max(2, G.slot - max(2, G.slot * .2)))
      A.forEach((m, k) => { const y = TOP + (Date.UTC(m > 6 ? 2001 : 2002, m - 1, 1) - Date.UTC(2001, 10, 1)) / DAY / 181.25 * H; svg('path', { d: `M${LEFT} ${round(y) + .5}H${w - 6}`, stroke: '#f3ead8', 'stroke-opacity': .16 }, chart); if (k < 6) svg('text', { x: 0, y: y + H / 12 + 4 }, chart).textContent = months[k] })
      cells = L.map((o, k) => { const g = svg('g', { fill: '#4f9fe0' }, chart); for (const [a, b] of o.seg) { const y0 = max(TOP, dayY(o, a)), y1 = min(TOP + H, dayY(o, b + 1)); if (y1 > y0) svg('rect', { x: (colX(k) - bw / 2).toFixed(2), y: y0.toFixed(1), width: bw.toFixed(2), height: max(1.2, y1 - y0).toFixed(1), rx: min(3, bw / 3, (y1 - y0) / 2).toFixed(2) }, g) } if (o.y % 10 === 0) svg('text', { x: colX(k), y: TOP + H + 17, 'text-anchor': 'middle' }, chart).textContent = o.y; return g })
      hi = svg('circle', { r: 4, fill: 'none', stroke: '#fff', 'stroke-width': 1.5, visibility: 'hidden' }, chart); mark = svg('circle', { r: 5, fill: '#d9930c', stroke: '#140f09', 'stroke-width': 2 }, chart); place()
    }
    const colOf = i => { const d = date(i); return d.getUTCFullYear() - (d.getUTCMonth() < 6 ? 1 : 0) - 1940 }
    const place = () => { const k = clamp(colOf(S.i), 0, L.length - 1); mark.setAttribute('cx', colX(k)); mark.setAttribute('cy', clamp(dayY(L[k], S.i + S.frac), TOP - 2, TOP + H + 3)) }
    const names = o => `Winter ${o.y}\u2013${String(o.y + 1).slice(2)}`, span = o => !o.seg.length ? (o.now ? 'No ice yet' : 'No ice') : `Ice from ${text(o.first, { month: 'long', day: 'numeric' })} ${o.open ? 'until now' : 'to ' + text(o.last, { month: 'long', day: 'numeric' })}`
    function point(k, i, px, py) { // the tooltip and the lifted column
      if (over !== null) cells[over]?.setAttribute('fill', '#4f9fe0'); over = k; if (k === null) { tip.hidden = true; hi.setAttribute('visibility', 'hidden'); return }
      const o = L[k]; i = clamp(i, index(o.y, 11, 1), min(D.n - 1, index(o.y + 1, 5, 1))); focus = [k, i]; cells[k].setAttribute('fill', '#8cc4f2'); hi.setAttribute('visibility', 'visible'); hi.setAttribute('cx', colX(k)); hi.setAttribute('cy', dayY(o, i + .5))
      tip.replaceChildren(el('b', { textContent: `${text(i)}: ${D.ice[i] > .01 ? `ice ${inches(D.ice[i])}` : 'no ice'}` }), el('div', { textContent: `${names(o)}. ${span(o)}` }), ...(o.seg.length ? [el('div', { textContent: `${o.days} ${o.days === 1 ? 'day' : 'days'} with ice, up to ${inches(o.top)} thick` })] : [])); tip.hidden = false
      const r = chart.getBoundingClientRect(), x = r.left + (px ?? colX(k)), W = tip.offsetWidth; tip.style.left = clamp(x - W / 2, 8, innerWidth - W - 8) + 'px'; tip.style.top = r.top - tip.offsetHeight - 10 + 'px'
    }
    const find = e => { const r = chart.getBoundingClientRect(), k = clamp(floor((e.clientX - r.left - LEFT) / G.slot), 0, L.length - 1), i = index(L[k].y, 11, 1) + round((e.clientY - r.top - TOP) / H * 181.25 - .5); return [k, i] }
    chart.addEventListener('pointermove', e => { const [k, i] = find(e); point(k, i) }); chart.addEventListener('pointerleave', () => point(null)); chart.addEventListener('blur', () => point(null))
    chart.addEventListener('click', e => { const [k, i] = find(e); point(k, i); go(focus[1], S.live ? 12 : S.h); if (finger()) point(null) }) // the text at the top now names that day
    chart.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -7], ArrowDown: [0, 7] }[e.key]; if (e.key === 'Enter' && focus) return go(focus[1], S.live ? 12 : S.h); if (!d) return; e.preventDefault(); const k0 = over ?? clamp(colOf(S.i), 0, L.length - 1), k = clamp(k0 + d[0], 0, L.length - 1), off = (focus?.[1] ?? L[k0].at) - index(L[k0].y, 11, 1); point(k, index(L[k].y, 11, 1) + off + d[1]) })
    const table = () => { const row = o => { const short = { month: 'short', day: 'numeric' }; return el('tr', {}, el('td', {}, el('button', { type: 'button', textContent: `${o.y}\u2013${String(o.y + 1).slice(2)}`, onclick: () => { go(o.seg.length ? o.at : min(index(o.y + 1, 1, 20), D.n - 1), 12); if (phone()) { tab.click(); away() } } })), ...[o.seg.length ? text(o.first, short) : o.now ? 'no ice yet' : 'no ice', o.seg.length ? o.open ? 'until now' : text(o.last, short) : '', o.days, o.seg.length ? inches(o.top) : ''].map(t => el('td', { textContent: t }))) }; list.replaceChildren(el('button', { type: 'button', className: 'close', textContent: 'Close the table', onclick: () => tab.click() }), el('table', {}, el('thead', {}, el('tr', {}, ...['Winter', 'First ice', 'Last ice', 'Days with ice', 'Thickest ice'].map(t => el('th', { textContent: t })))), el('tbody', {}, ...[...L].reverse().map(row)))) }
    bar.show = () => { pick.max = iso(D.n - 1); if (document.activeElement !== pick) pick.value = iso(S.i); if (document.activeElement !== range || S.play) range.value = S.live ? world.h : S.h; out.textContent = S.live ? 'Now' : fmt(S.h); pd.setAttribute('aria-pressed', S.play === 'day'); py.setAttribute('aria-pressed', S.play === 'year'); now.disabled = S.live; if (mark) place() }
    bar.data = () => { L = winters(); build(); table(); bar.show() }
    addEventListener('resize', build); bar.data(); addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) tab.click() })
  }
  const settle = async () => { await extend(world.live?.daily); S.live && (S.i = today()); bar.data?.(); show() }
  if (world.loaded) world.loaded.then(settle)
  if (ctx.q?.has('day')) setTimeout(() => go(fromIso(ctx.q.get('day')), +ctx.q.get('at') || 12), 50) // a link can open a day

  let shown = 0
  return {
    near: 290, stay: 20000, open: true, ui, view, camera: (c, t) => { if (above) L.camera(c, t) }, over: t => { if (above) L.over(t) }, A: L.A, stars: L.stars, go: (s, h, p) => go(typeof s === 'string' ? fromIso(s) : s, h, p), live, play, S, D, winters, weatherAt,
    step(dt, t) {
      L.step(dt); S.t = t; if (S.play === 'day') { S.h += dt * 24 / 70; if (S.h > 21) hours(min(D.n - 1, S.i + 1)); if (S.h >= 24) { if (S.i >= D.n - 2) { S.h = 23.9; S.play = null } else { S.h -= 24; S.i++ } } }
      if (S.play === 'year') { S.frac += dt * 365 / 120; while (S.frac >= 1) { S.frac--; if (S.i >= D.n - 2) { S.play = null; break } S.i++ } }
      if (!S.live) {
        const e = envOf(S.i, S.play === 'year' ? S.frac : S.h / 24), turn = iced(e) !== world.env.iced, jump = turn || life.jumps(e) && t - S.faded > 2.5
        if (jump) { S.faded = t; fade(() => { put(); life.season(world.env, true) }) } else { put(); if (!life.jumps(world.env)) life.season(world.env, true) }
      }
      if (t - shown > .2 || t < shown) { shown = t; show() }
    }
  }
}
