import { el } from './bar.js'
// The views of the pond, as the first row of the bar. Underwater and Waterline keep the season, the weather and the time that are chosen.
const VIEWS = [['pond', 'Underwater', './'], ['line', 'Waterline', 'line.html'], ['days', 'Any day since 1940', 'days.html'], ['fishing', 'Fishing', 'fishing.html'], ['ice', 'Ice fishing', 'fishing.html?season=winter&hour=12&weather=sun']]
export function menu(world, here = 'pond') {
  const a = VIEWS.map(([, textContent]) => el('a', { textContent })), keep = k => k === 'pond' || k === 'line'
  const mark = () => {
    const on = here === 'fishing' && world.env?.iced ? 'ice' : here, p = new URLSearchParams()
    if (keep(here)) for (const k of ['season', 'weather', 'hour']) if (world[k] !== 'now') p.set(k, k === 'hour' ? (+world.hour).toFixed(2) : world[k])
    VIEWS.forEach(([k, , href], i) => { a[i].href = keep(k) && String(p) ? href + '?' + p : href; if (k === on) a[i].setAttribute('aria-current', 'page'); else a[i].removeAttribute('aria-current') })
  }
  mark(); setInterval(mark, 400); return el('nav', { className: 'views', ariaLabel: 'View' }, ...a)
}
