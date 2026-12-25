import * as T from 'three'
import { FLOOR, rng } from './water.js'
const { exp, floor } = Math, mix = (a, b, t) => a + (b - a) * t, ss = T.MathUtils.smoothstep

const r0 = rng(99), grid = Float32Array.from({ length: 4096 }, () => r0())
export const n2 = (x, y) => { const i = floor(x), j = floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const q = (a, b) => grid[((b & 63) << 6) + (a & 63)]; return mix(mix(q(i, j), q(i + 1, j), u), mix(q(i, j + 1), q(i + 1, j + 1), u), v) }
export const floorY = (x, z) => {
  const out = ss(-z, 2, 9)
  let y = FLOOR - .95 * out + .16 * ss(-x, 1.2, 4) + .10 * ss(x, 2.2, 5)
  y += .20 * (n2(x * .55 + 9, z * .55) - .5) + .085 * (n2(x * 1.9, z * 1.9 + 5) - .5) + .02 * (n2(x * 7, z * 7) - .5)
  return y
}

// The fallen trunk: from the mud on the left up to the surface on the right.
export const LOG = { a: new T.Vector3(.05, -2.02, -3.55), b: new T.Vector3(3.35, .12, -2.15), r: .125 }
export const ROCKS = [[-2.15, -3.55, .52, .8], [-1.42, -3.95, .30, .7], [1.05, -1.92, .15, .62], [-.62, -4.9, .36, .6]]
