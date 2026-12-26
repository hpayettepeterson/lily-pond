/* On a phone: an even rate of pictures, and a sharpness that the graphics chip can keep up for a long time.
   One picture is measured at two sizes before anybody sees the pond. A smaller picture is enlarged with sharp edges. */
const { min, max, sqrt, round } = Math, clamp = (x, a, b) => max(a, min(b, x))
const LOAD = .66, LOW = .5, RATES = [60, 30, 20] // part of the time that the chip may work, smallest scale, pictures a second

export function pace({ gl, draw, size }) {
  const g = gl.getContext(), px = new Uint8Array(4), P = { rate: 60, every: 1, iv: 16.7, scale: 1, top: 1, picks: [] }
  const wait = () => { gl.setRenderTarget(null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px) }
  const cost = n => { wait(); const t = performance.now(); for (let i = 0; i < n; i++) draw(); wait(); return (performance.now() - t) / n }
  const set = s => size(P.scale = s, P.top), beat = () => { P.every = max(1, round(1000 / P.iv / P.rate)) }
  let n = 0, acc = 0, frames = 0, late = 0, at = 0, again = false
  const plan = () => {
    P.top = min(devicePixelRatio || 1, 2, sqrt(2.6e6 / (innerWidth * innerHeight))); set(P.top); cost(1); const a = cost(3); let b = 0
    if (a > 250) { P.rate = 20; set(P.top * LOW) } else { // the cost is a fixed part and a part for each point of the picture
      set(P.top * .6); cost(1); b = cost(3); const k = max(1e-3, (a - b) / (P.top * P.top * .64)), c = max(0, a - k * P.top * P.top), fits = r => sqrt(max(0, LOAD * 1000 / r - c) / k) / P.top
      P.rate = fits(60) >= .62 ? 60 : fits(30) >= LOW ? 30 : 20; set(P.top * clamp(fits(P.rate), LOW, 1))
    }
    P.picks.push([+a.toFixed(1), +b.toFixed(1), +P.scale.toFixed(2), P.rate]); if (P.picks.length > 6) P.picks.shift(); beat(); draw(); at = performance.now(); acc = frames = late = 0
  }
  const tempo = () => new Promise(ok => { const a = []; let p = 0; const f = t => { if (p) a.push(t - p); p = t; if (a.length < 13) requestAnimationFrame(f); else { a.sort((x, y) => x - y); P.iv = clamp(a[6], 3, 50); beat(); ok() } }; requestAnimationFrame(f) })
  return {
    P, async start() { plan(); await tempo() }, skip: () => ++n % P.every,
    seen(gap, now) {
      if (gap > 400) { acc = frames = 0; return } acc += gap; frames++; if (acc < 3000) return
      const real = acc / frames, goal = P.every * P.iv; acc = frames = 0; late = real > goal * 1.35 ? late + 1 : 0
      if (real < goal * .7) { P.iv = real / P.every; beat() }
      else if (late > 1 && now - at > 2e4) { if (cost(2) > goal * .8) plan(); else { P.iv = real / P.every; beat(); late = 0; at = now } } // a phone that saves power shows fewer pictures by itself: less sharpness would not help
      else if (!again && now - at > 2e4 && (P.rate < 60 || P.scale < P.top * .9)) { again = true; plan() } // at the start, a phone has much to do
    }
  }
}
