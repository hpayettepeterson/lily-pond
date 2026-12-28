import * as T from 'three'
import { U } from './water.js'
import { blow } from './waves.js'

// Season, weather and light at Lily Pond, Edgecomb, Maine. Each of the three can follow the real pond or be set by hand.
const LAT = 43.98, LON = -69.62, D = Math.PI / 180, { sin, cos, PI, max, min, abs, exp, pow } = Math
const ss = T.MathUtils.smoothstep, mix = T.MathUtils.lerp, clamp = T.MathUtils.clamp
const REFRESH = 15 * 60e3
// Values over the year: [day of the year, value], straight lines in between.
const key = (t, d) => { for (let i = 1; i < t.length; i++) if (d <= t[i][0]) { const [a, u] = t[i - 1], [b, v] = t[i], k = (d - a) / (b - a); return Array.isArray(u) ? u.map((x, j) => mix(x, v[j], k)) : mix(u, v, k) } return t.at(-1)[1] }
const YEAR = {
  pads: [[0, 0], [118, 0], [135, .34], [150, .66], [170, 1], [235, 1], [262, .8], [285, .5], [305, .12], [320, 0], [366, 0]],
  padAge: [[0, -1], [140, -1], [156, -.4], [172, 0], [235, .1], [270, .7], [292, 1], [366, 1]],
  weed: [[0, .20], [100, .14], [140, .46], [170, .9], [190, 1], [250, 1], [285, .7], [315, .34], [340, .24], [366, .20]],
  weedAge: [[0, 1], [95, .8], [115, 0], [245, 0], [292, .9], [320, 1], [366, 1]],
  floating: [[0, 0], [262, 0], [275, .4], [288, 1], [305, .8], [325, .15], [340, 0], [366, 0]],
  litter: [[0, .8], [100, .6], [180, .2], [262, .2], [290, .8], [310, 1], [366, .8]],
  tree: [[0, [.060, .050, .044]], [122, [.065, .055, .042]], [136, [.095, .13, .035]], [160, [.04, .08, .024]], [255, [.045, .075, .022]], [276, [.24, .13, .022]], [288, [.33, .105, .018]], [305, [.14, .075, .03]], [318, [.060, .050, .044]], [366, [.060, .050, .044]]],
  leaves: [[0, .25], [122, .3], [145, .85], [160, 1], [280, 1], [300, .6], [318, .25], [366, .25]],
  murk: [[0, .88], [80, .95], [105, 1.08], [150, 1.02], [190, 1], [260, .97], [320, .9], [366, .88]],
  growth: [[0, 1.8], [150, 1.9], [166, .8], [184, 1], [244, 1.45], [285, 1.7], [366, 1.8]]
}
export const SEASONS = {
  spring: { name: 'Spring', doy: 144, water: 16, air: 15 }, summer: { name: 'Summer', doy: 184, water: 24, air: 24 },
  autumn: { name: 'Autumn', doy: 285, water: 13, air: 11 }, openwinter: { name: 'Winter without ice', doy: 350, water: 3, air: 0 },
  winter: { name: 'Winter with ice', doy: 24, water: 2, air: -6, ice: .28, snow: .55 }
}
const calm = { cloud: .06, rain: 0, snow: 0, wind: .2, fog: 0, storm: 0 }
export const WEATHER = {
  sun: { name: 'Sun', ...calm }, partly: { name: 'Sun and clouds', ...calm, cloud: .5, wind: .35 }, clouds: { name: 'Clouds', ...calm, cloud: 1, wind: .3 },
  rain: { name: 'Rain', ...calm, cloud: 1, rain: .6, wind: .42 }, storm: { name: 'Thunderstorm', ...calm, cloud: 1, rain: 1, wind: .95, storm: 1, warm: true },
  wind: { name: 'Wind', ...calm, cloud: .3, wind: 1 }, fog: { name: 'Fog', ...calm, cloud: .9, fog: 1, wind: .04 }, snow: { name: 'Snow', ...calm, cloud: 1, snow: .8, wind: .3, cold: true }
}

// The clock at the pond, whatever time zone the computer has.
const part = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
export function pondClock(ms = Date.now()) {
  const o = {}; for (const { type, value } of part.formatToParts(ms)) o[type] = +value
  const local = Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second)
  return { ...o, h: o.hour + o.minute / 60 + o.second / 3600, doy: Math.round((Date.UTC(o.year, o.month - 1, o.day) - Date.UTC(o.year, 0, 1)) / 864e5) + 1, offset: Math.round((local - ms) / 36e5 * 4) / 4 }
}
export const atPond = (year, doy, h) => { const guess = Date.UTC(year, 0, doy) + h * 36e5 + 4.5 * 36e5; return guess - 4.5 * 36e5 - pondClock(guess).offset * 36e5 }

// Low-precision positions of sun and moon, good to a fraction of a degree. Azimuth from south, west positive.
function sky(ms) {
  const n = ms / 864e5 - 10957.5, e = 23.439 * D, gmst = (18.697374558 + 24.06570982441908 * n) * 15 * D
  const g = (357.528 + .9856003 * n) * D, L = (280.46 + .9856474 * n) * D + (1.915 * sin(g) + .02 * sin(2 * g)) * D
  const M = (134.963 + 13.064993 * n) * D, F = (93.272 + 13.22935 * n) * D, l = (218.316 + 13.176396 * n) * D + 6.289 * D * sin(M), b = 5.128 * D * sin(F)
  const place = (l, b) => {
    const dec = Math.asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l)), ra = Math.atan2(sin(l) * cos(e) - Math.tan(b) * sin(e), cos(l)), ha = gmst + LON * D - ra
    return { alt: Math.asin(sin(LAT * D) * sin(dec) + cos(LAT * D) * cos(dec) * cos(ha)), az: Math.atan2(sin(ha), cos(ha) * sin(LAT * D) - Math.tan(dec) * cos(LAT * D)) }
  }
  return { sun: place(L, 0), moon: { ...place(l, b), lit: (1 - cos(l - L) * cos(b)) / 2 }, lst: gmst + LON * D }
}

// Water temperature and ice of a shallow pond from daily mean air temperatures (°C) and snowfall (cm).
export function pondBudget(days, each, first) {
  let w = max(1, days.slice(0, 7).reduce((s, d) => s + d.t, 0) / 7 + 2), ice = first || 0, snow = 0, melted = 0, i = 0
  for (const { t, snowfall = 0, rain = 0, doy } of days) {
    const sun = cos((doy - 172) / 365 * 2 * PI), te = t + 3 + 2 * sun // sun on the water
    if (ice > 0) {
      // Snow on the ice settles and melts. "melted" is its depth as water.
      const fresh = snowfall / 100; melted += fresh * .1; snow = melted > 0 ? max(snow * .93 + fresh, melted / .45) : 0
      const m = min(melted, max(0, t) * .003 + (t > 1 ? rain * .0003 : 0)); if (melted > 0) snow *= 1 - m / melted; melted -= m; if (melted < .001) melted = snow = 0
      // Cold: the ice grows from below, more slowly under snow. Heavy snow presses it under water, and the wet snow freezes too.
      if (t < -.5) { const flood = max(0, melted - .083 * ice); if (flood > 0) { const z = min(flood, .03); ice += z; melted -= z * .3; snow = max(0, snow - z) } ice += -(t + .5) * 86400 * 2.2 / (3.06e8 * (ice + .08 + 5 * snow)) }
      // Mild days and a high spring sun: the bare ice melts from above.
      const bare = melted < .004 ? 1 : .25; ice -= max(0, t + 2 * (1 + sun) * bare) * .005 * bare
      w = 1.5; if (ice <= 0) { ice = snow = melted = 0; w = .8 }
    }
    else { w += (te - w) / (w < 4 && te < w ? 3.5 : 6); if (w < 0) { w = 1; ice = .012 } }
    each?.(i++, w, ice, snow)
  }
  return { water: w, ice, snow }
}
const typical = doy => ({ t: 7.7 + 12.8 * cos((doy - 206) / 365 * 2 * PI), doy, snowfall: 0 })

async function fetchWeather() {
  const u = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m,wind_direction_10m&daily=temperature_2m_mean,snowfall_sum,precipitation_sum${document.documentElement.dataset.idea === 'days' ? ',temperature_2m_max,temperature_2m_min,weather_code,cloud_cover_mean,wind_speed_10m_max' : ''}&past_days=90&forecast_days=1&timezone=America%2FNew_York`
  const r = await fetch(u, { signal: AbortSignal.timeout(15000), referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error('weather ' + r.status)
  const { current: c, daily: d } = await r.json(), code = c.weather_code
  const days = d.time.map((s, i) => ({ t: d.temperature_2m_mean[i], snowfall: d.snowfall_sum[i] || 0, rain: d.precipitation_sum[i] || 0, doy: Math.round((Date.parse(s) - Date.parse(s.slice(0, 4) + '-01-01')) / 864e5) + 1 })).filter(x => Number.isFinite(x.t))
  const snowing = code >= 71 && code <= 77 || code === 85 || code === 86, storm = code >= 95, wet = storm || code >= 51 && code <= 67 || code >= 80 && code <= 82, fog = code === 45 || code === 48
  const heavy = [65, 67, 82, 97, 99].includes(code) ? 1 : [63, 66, 81, 95, 96].includes(code) ? .65 : code >= 51 && code <= 57 ? .2 : .4
  const wx = { cloud: clamp(c.cloud_cover / 100, 0, 1), rain: wet ? heavy : 0, snow: snowing ? clamp(.35 + c.precipitation * .4, .35, 1) : 0, wind: clamp(c.wind_speed_10m / 40, .04, 1), kmh: c.wind_speed_10m, from: c.wind_direction_10m, fog: fog ? 1 : 0, storm: storm ? 1 : 0 }
  const name = storm ? 'thunderstorm' : snowing ? 'snow' : fog ? 'fog' : wet ? (heavy < .3 ? 'light rain' : 'rain') : wx.cloud > .85 ? 'cloudy' : wx.cloud > .3 ? 'sun and clouds' : 'clear'
  return { wx, name, air: c.temperature_2m, ...pondBudget(days.slice(0, -1)), snowOnIce: c.snow_depth || 0, daily: d }
}

const vS = new T.Vector3()
export const VIEW = 58 * D // the view faces south-west across the pond: most of the day the sun stands in front of the eye, to one side
const aim = (alt, az) => { // direction in air and, after refraction, in the water
  const h = max(alt, .05), a = az - VIEW; vS.set(sin(a) * cos(h), sin(h), -cos(a) * cos(h)); U.uSunAir.value.copy(vS); U.uSun.value.set(vS.x / 1.333, Math.sqrt(1 - (1 - vS.y ** 2) / 1.777), vS.z / 1.333).normalize()
}
const lum = c => c.x * .3 + c.y * .6 + c.z * .1

export class World {
  constructor(q, onSeason) {
    const pick = (k, set) => q.has(k) ? (set ? (set[q.get(k)] ? q.get(k) : 'now') : +q.get(k)) : 'now', test = q.has('manual')
    this.season = pick('season', SEASONS); this.weather = pick('weather', WEATHER); this.hour = pick('hour')
    if (test && !q.has('real')) { if (this.season === 'now') this.season = 'summer'; if (this.weather === 'now') this.weather = 'sun'; if (this.hour === 'now') this.hour = 18.4 }
    this.onSeason = onSeason; this.live = null; this.failed = false; this.w = { ...calm }; this.t = 0; this.flash = 0; this.nextFlash = 6; this.quiet = matchMedia('(prefers-reduced-motion: reduce)').matches
    this.base = { kd: U.uKd.value.clone(), c: U.uC.value.clone() }
    this.year(); Object.assign(this.w, this.sky())
    if (!test || q.has('real')) { this.loaded = this.load(); setInterval(() => this.load(), REFRESH) }
  }
  async load() {
    try { this.live = await fetchWeather(); this.failed = false } catch { this.failed = !this.live }
    if (this.season === 'now') this.year(); this.onChange?.()
  }
  // What the year does to the pond.
  year() {
    const s = SEASONS[this.season], c = this.past || pondClock(), doy = s ? s.doy : c.doy, at = doy + (this.past?.frac || 0)
    let e = s ? { water: s.water, ice: s.ice || 0, snow: s.snow || 0, air: s.air } : this.past?.env || null
    if (!e) { const L = this.live || { ...pondBudget(Array.from({ length: 120 }, (_, i) => typical(doy - 119 + i))), air: typical(doy).t, snowOnIce: .1 }; e = { water: L.water, ice: L.ice, air: L.air, snow: L.ice > 0 ? clamp(max(L.snow, L.snowOnIce) / .12, 0, .9) : 0 } }
    const k = Object.fromEntries(Object.entries(YEAR).map(([n, t]) => [n, key(t, at)])), old = this.env
    this.env = { ...e, ...k, doy, iced: e.ice > .01 }
    U.uIce.value = this.env.iced ? 1 : 0; U.uSnow.value = e.snow; U.uPads.value = k.pads; U.uPadAge.value = k.padAge; U.uWeed.value = k.weed; U.uWeedAge.value = k.weedAge; U.uFloat.value = k.floating * (this.env.iced ? 0 : 1); U.uLitter.value = k.litter; U.uTree.value.set(...k.tree); U.uLeaves.value = k.leaves
    if (!old || old.doy !== doy || old.iced !== this.env.iced) this.onSeason?.(this.env, !!old && this.season === 'now' && this.was === 'now')
    this.was = this.season
  }
  given() { return this.weather === 'now' ? this.past?.wx || this.live?.wx || WEATHER.partly : WEATHER[this.weather] }
  sky() { // weather that fits the temperature
    const s = this.given(), cold = this.env.air < 2.5, w = { cloud: s.cloud, rain: s.rain, snow: s.snow, wind: s.wind, fog: s.fog, storm: s.storm }
    if (w.snow && !cold && this.season !== 'now') { w.rain = max(w.rain, w.snow * .6); w.snow = 0 }
    return w
  }
  set(k, v) { this[k] = v; if (k === 'season') { this.year(); if (WEATHER[this.weather] && !this.allowed(this.weather)) this.weather = 'clouds' } this.onChange?.() }
  // Off only when neither the air now nor the usual air of this date fits: snow stays possible on a mild day in December.
  allowed(n) { const w = WEATHER[n], usual = typical(this.env.doy).t; return !(w.cold && min(this.env.air, usual) > 4) && !(w.warm && max(this.env.air, usual) < 5) }
  get h() { return this.hour === 'now' ? pondClock().h : this.hour }
  step(dt) {
    const g0 = this.given(); this.level = blow(dt, this.env.iced ? 0 : g0.kmh ?? g0.wind * 40, g0.from ?? 225, dt > .4) // without a known direction, the wind comes from the south-west, as on most summer days
    U.uDrift.value.addScaledVector(U.uDir.value, dt * (.08 + this.w.wind)) // clouds, snow and the leaves on the water move with the wind
    this.t += dt; const g = this.sky(), k = 1 - exp(-dt / 1.1); for (const n in g) this.w[n] += (g[n] - this.w[n]) * k
    this.nextFlash -= dt; if (this.nextFlash < 0) { this.nextFlash = 9 + 18 * Math.random(); if (this.w.storm > .6 && !this.quiet) this.flash = 1 } this.flash *= exp(-dt / .22)
    return this.light()
  }
  light() {
    const { w, env, t } = this, clock = this.past || pondClock(), real = !this.past && this.season === 'now' && this.hour === 'now', ms = real ? Date.now() : atPond(clock.year, env.doy, this.h), S = sky(ms)
    const { alt, az } = S.sun; this.alt = alt; this.moon = S.moon; this.lst = S.lst; (this.sunDir ??= new T.Vector3()).set(sin(az - VIEW) * cos(alt), sin(alt), -cos(az - VIEW) * cos(alt)); const s = ss(alt, -.035, .42), day = ss(alt, -.17, .2), warm = 1 - ss(alt, .02, .5)
    // Clouds pass in front of the sun when the sky is partly covered.
    const n = .5 + .30 * sin(t * .071) + .17 * sin(t * .163 + 2) + .08 * sin(t * .39 + 1), veil = clamp(max(ss(w.cloud - n, -.10, .14), ss(w.cloud, .82, 1)), 0, 1), thick = max(veil, w.fog)
    const beam = 1 - .975 * thick, dim = (1 - .26 * w.rain) * (1 - .28 * w.storm) * (1 - .22 * w.snow)
    aim(alt, az)
    U.uSunCol.value.set(3.1, 2.95 - 1.15 * warm, 2.6 - 1.9 * warm).multiplyScalar(s * beam)
    const c = U.uSkyCol.value.set(.72 + .1 * warm, .88 - .08 * warm, 1.02 - .1 * warm).multiplyScalar(day * (.35 + .65 * s))
    vS.set(.95, .96, .95).multiplyScalar(day * (.30 + .75 * s)); c.lerp(vS, .9 * thick).multiplyScalar(dim)
    // Moon. A chosen season always has a high, nearly full moon.
    const m = S.moon, own = this.season !== 'now', lit = own ? .95 : m.lit, up = own ? 1 : ss(m.alt, -.04, .35), k = ss(1 - day, .5, 1) * up * lit ** 1.4
    if (day < .5) { own ? this.low ? aim(...this.low) : aim(.95, VIEW + .55) : aim(m.alt, m.az); U.uSunCol.value.set(.125, .135, .145).multiplyScalar(k * beam) }
    const glow = (1 - day) * (.030 + up * lit ** 1.4 * .040 * (1 - .35 * w.cloud)); c.x += glow * .82; c.y += glow; c.z += glow * 1.2
    c.addScalar(this.flash * .55 * (1 - .5 * ss(day, 0, 1)))
    // Ice and snow keep most of the light out.
    const pass = env.iced ? mix(.62, .10, ss(env.snow, 0, .95)) : 1; U.uPass.value = pass; c.multiplyScalar(pass)
    U.uCloud.value = max(w.cloud * .55, thick); U.uRain.value = env.iced ? 0 : w.rain; U.uSnowfall.value = env.iced ? 0 : w.snow; U.uWind.value = env.iced ? 0 : w.wind
    U.uWave.value = env.iced ? 0 : (.30 + 2.0 * w.wind ** 1.25) * (this.level ?? 1)
    const murk = env.murk * (1 + .16 * w.rain * w.rain); U.uKd.value.copy(this.base.kd).multiplyScalar(murk); U.uC.value.copy(this.base.c).multiplyScalar(murk)
    // The eye adapts, but not completely: bad weather and dusk stay darker.
    this.dim = U.uNight.value = 1 - day; const E = lum(U.uSkyCol.value) * 1.9 + lum(U.uSunCol.value) * (env.iced ? .55 : 1), away = ss(U.uSun.value.z, -.25, .3) * s * beam
    this.exposure = min(40, 2.75 * pow(4.6 / max(E, 1e-3), .55) * (1 + 1.5 * this.dim) * (env.iced ? 1.25 : 1)) * (1 + .4 * away) * (1 + .15 * this.flash); this.night = 1 - day; U.uBloom.value = ss(this.h, 6.5, 9) * (1 - ss(this.h, 14.5, 17)) * (1 - .8 * ss(w.rain, .2, .8))
    return { ...env, ...w, day, s: s * beam, dark: 1 - day * (.3 + .7 * s) * (1 - .3 * thick) * (.45 + .55 * pass) }
  }
}
