import { el } from './bar.js'
/* Show and hide the controls.
   With a mouse, the bar goes away by itself and comes back when the pointer moves to it.
   On a phone, on a tablet and in a small window, a button shows and hides the controls. A touch on the picture hides them too.
   There, nothing goes away by itself. */
const small = matchMedia('(max-width: 760px), (max-height: 480px)'), touch = matchMedia('(pointer: coarse)')
export const finger = () => touch.matches, phone = () => touch.matches || small.matches
let shut = () => { }, begin = () => { }
export const started = () => begin() // the pond is visible now
export const away = () => shut() // after a choice that the user wants to see at once
export function panel(ui, open = false) {
  const b = el('button', { id: 'show', type: 'button' }), canvas = document.querySelector('canvas'); let quiet
  const wake = () => { b.className = ''; clearTimeout(quiet); quiet = setTimeout(() => { b.className = open ? '' : 'rest' }, 6000) }
  const set = v => { open = v; ui.classList.toggle('shut', !v); b.textContent = v ? 'Hide controls' : 'Show controls'; b.setAttribute('aria-expanded', v); wake() }
  const mark = () => { const p = phone(); document.documentElement.classList.toggle('phone', p); if (p) { ui.classList.remove('off'); document.body.style.cursor = '' } }
  b.setAttribute('aria-controls', 'ui'); b.onclick = () => set(!open); document.body.append(b); const first = open; set(false); begin = () => { begin = () => { }; if (first && phone() && innerHeight > innerWidth) set(true) }
  canvas.addEventListener('pointerdown', () => { if (phone()) set(false) }); addEventListener('pointerdown', wake); addEventListener('keydown', e => { if (e.key === 'Escape' && phone()) set(false) })
  shut = () => { if (phone()) set(false) }; small.addEventListener('change', mark); touch.addEventListener('change', mark); mark()
}
