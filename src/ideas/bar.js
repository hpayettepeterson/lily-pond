import { SEASONS, WEATHER } from '../world.js'
import { away, phone } from './panel.js'
// Small helpers for the controls of the local versions.
export const el = (t, o = {}, ...kids) => { const e = Object.assign(document.createElement(t), o); e.append(...kids); return e }
export const fmt = h => { const m = Math.round(h * 60) % 1440, a = Math.floor(m / 60); return `${a % 12 || 12}:${String(m % 60).padStart(2, '0')} ${a < 12 ? 'am' : 'pm'}` }
export const picker = (name, list, get, set) => { const b = list.map(([v, text]) => el('button', { type: 'button', textContent: text, onclick: () => { set(v); mark() } })), mark = () => b.forEach((x, i) => x.setAttribute('aria-pressed', list[i][0] === get())); mark(); const g = el('div', { className: 'set picks', role: 'group', ariaLabel: name }, el('span', { textContent: name }), ...b); g.mark = mark; return g }
export const select = (name, set, get, change) => { const s = el('select', { onchange: () => { change(s.value); s.blur() } }, ...Object.entries(set).map(([v, n]) => el('option', { value: v, textContent: n.name || n }))); s.value = get(); const l = el('label', { className: 'pick' }, name, s); l.show = () => { s.value = get(); s.options[0].textContent = phone() ? `${name}: now` : 'Now'; return s }; return l } // on a phone, the name stands in the field
export function clock(world, change) {
  const now = { now: 'Now' }, a = select('Season', { ...now, ...SEASONS }, () => world.season, v => { change('season', v); show() }), b = select('Weather', { ...now, ...WEATHER }, () => world.weather, v => { change('weather', v); show() })
  const out = el('output'), r = el('input', { type: 'range', min: 0, max: 24, step: .05, oninput: () => { change('hour', +r.value); show() }, onchange: () => r.blur() })
  const show = () => { a.show(); for (const o of b.show().options) o.disabled = o.value !== 'now' && !world.allowed(o.value); if (document.activeElement !== r) r.value = world.h; out.textContent = world.hour === 'now' ? 'Now' : fmt(world.h); all.disabled = world.season === 'now' && world.weather === 'now' && world.hour === 'now' }
  const all = el('button', { type: 'button', className: 'now', textContent: 'Everything now', onclick: () => { change('hour', 'now'); change('weather', 'now'); if (world.season !== 'now') change('season', 'now'); show(); all.blur() } })
  show(); setInterval(show, 1500); return [a, b, el('label', { className: 'time' }, 'Time', r, out), all]
}
// One button for each animal. A button is grey while that animal is not at the pond.
export function animals(life, call = n => life.call(n), can = () => true) {
  const b = life.names.filter(n => !/night|hunts/i.test(n)).map(n => el('button', { type: 'button', textContent: n, onclick: e => { call(n); e.target.blur(); away() } }))
  const mark = () => b.forEach(x => { x.disabled = !life.here(x.textContent) || !can(x.textContent); x.title = x.disabled ? 'Not here at this time' : '' }); mark(); setInterval(mark, 700); return [el('div', { className: 'calls' }, ...b)]
}
// One line of plain text at the lower edge of the picture.
export function words() { const p = el('p', { id: 'words' }); document.body.append(p); let left = 0; const say = (s, T = 5) => { if (s) p.textContent = s; p.className = s ? 'on' : ''; left = T }; say.step = dt => { if (left > 0 && (left -= dt) <= 0) p.className = '' }; return say }
