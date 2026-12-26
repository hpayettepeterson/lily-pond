import { SEASONS, WEATHER, pondClock } from './world.js'
import { menu } from './ideas/menu.js'
import { panel, phone, away } from './ideas/panel.js'

const F = c => Math.round(c * 9 / 5 + 32) + '\u00a0°F', MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const fmt = h => { const m = Math.round(h * 60) % 1440, a = Math.floor(m / 60); return `${a % 12 || 12}:${String(m % 60).padStart(2, '0')} ${a < 12 ? 'am' : 'pm'}` }
// One line of text: the season, the time, the weather and the water at this moment.
export function report(world) {
  const c = pondClock(), L = world.live, all = world.season === 'now' && world.weather === 'now' && world.hour === 'now', e = world.env
  const ice = e.iced ? `ice ${Math.max(1, Math.round(e.ice * 39.4))} in` : `water ${F(e.water)}`
  return [all ? 'Now at Lily Pond' : world.season === 'now' ? 'Lily Pond' : SEASONS[world.season].name, `${world.season === 'now' ? `${MONTH[c.month - 1]} ${c.day}, ` : ''}${fmt(world.h)}`, world.weather !== 'now' ? WEATHER[world.weather].name.toLowerCase() : L ? `${L.name}${world.season === 'now' ? ', ' + F(L.air) : ''}` : world.failed ? 'no weather data, typical weather' : 'weather loads', ice].join(' · ')
}
export const credit = () => Object.assign(document.createElement('a'), { className: 'credit', href: 'https://open-meteo.com/', target: '_blank', rel: 'noreferrer', textContent: 'Weather data: Open-Meteo' })

// The bar: season, weather and time. "Now" follows the real pond. The buttons call an animal.
export function makeUI({ world, life, change }) {
  const ui = document.getElementById('ui'); if (!life.names.length) return
  const el = (t, o = {}, ...kids) => { const e = Object.assign(document.createElement(t), o); e.append(...kids); return e }
  const status = el('output', { id: 'status' })
  const list = (k, set) => { const s = el('select', { onchange: () => change(k, s.value) }, el('option', { value: 'now', textContent: 'Now' }), ...Object.entries(set).map(([v, { name }]) => el('option', { value: v, textContent: name }))); return s }
  const season = list('season', SEASONS), weather = list('weather', WEATHER), clock = el('output')
  const time = el('input', { type: 'range', min: 0, max: 24, step: .05, oninput: () => { change('hour', +time.value); show() } })
  const now = el('button', { type: 'button', className: 'now', textContent: 'Everything now', onclick: () => { change('hour', 'now'); change('weather', 'now'); if (world.season !== 'now') change('season', 'now') } })
  const calls = life.names.map(n => el('button', { type: 'button', textContent: n, onclick: () => { life.call(n); away() } }))
  ui.append(menu(world), status, el('div', { className: 'row' }, el('label', { className: 'pick' }, 'Season', season), el('label', { className: 'pick' }, 'Weather', weather), el('label', { className: 'time' }, 'Time', time, clock), now), el('div', { className: 'row' }, el('div', { className: 'calls' }, ...calls), el('span', { className: 'key', textContent: 'H hides this bar' })))
  function show() {
    const all = world.season === 'now' && world.weather === 'now' && world.hour === 'now'
    season.value = world.season; weather.value = world.weather; season.options[0].textContent = phone() ? 'Season: now' : 'Now'; weather.options[0].textContent = phone() ? 'Weather: now' : 'Now'; if (document.activeElement !== time || world.hour === 'now') time.value = world.h; clock.textContent = world.hour === 'now' ? 'Now' : fmt(world.h); now.disabled = all
    for (const o of weather.options) o.disabled = o.value !== 'now' && !world.allowed(o.value)
    calls.forEach((b, i) => { b.disabled = !life.here(life.names[i]); b.title = b.disabled ? 'Not here in this season' : ''; b.ariaLabel = life.names[i] })
    status.textContent = report(world)
  }
  world.onChange = show; show(); setInterval(show, 5000)
  ui.append(credit())
  let off, hidden = false
  const wake = () => { if (hidden || phone()) return; ui.classList.remove('off'); document.body.style.cursor = ''; clearTimeout(off); off = setTimeout(() => { if (phone()) return; if (!ui.matches(':hover') && !ui.contains(document.activeElement)) { ui.classList.add('off'); document.body.style.cursor = 'none' } else wake() }, 5000) }
  addEventListener('pointermove', wake); addEventListener('keydown', e => { if (e.key.toLowerCase() === 'h' && !e.metaKey && !e.ctrlKey && !phone()) { hidden = !hidden; ui.classList.toggle('off', hidden) } wake() })
  ui.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') e.target.blur() }); for (const s of [season, weather, time]) s.addEventListener('change', () => s.blur()); panel(ui); wake()
}
