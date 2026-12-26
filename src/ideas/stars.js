import * as T from 'three'
import { rng } from '../water.js'
// Bright stars above Maine: right ascension (hours, minutes), declination (degrees, minutes), magnitude, colour (-1 blue, 0 white, 1 orange).
const S = `11 3.7 61 45 1.8 1;11 1.8 56 23 2.4 0;11 53.8 53 42 2.4 0;12 15.4 57 2 3.3 0;12 54 55 58 1.8 0;13 23.9 54 56 2.2 0;13 47.5 49 19 1.9 -1;2 31.8 89 16 2 0;14 50.7 74 9 2.1 1;15 20.7 71 50 3 0
0 40.5 56 32 2.2 1;0 9.2 59 9 2.3 0;0 56.7 60 43 2.5 -1;1 25.8 60 14 2.7 0;1 54.4 63 40 3.4 -1;20 41.4 45 17 1.3 0;20 22.2 40 15 2.2 0;20 46.2 33 58 2.5 1;19 45 45 8 2.9 -1;19 30.7 27 58 3.1 1
18 36.9 38 47 0 -1;18 50.1 33 22 3.5 -1;18 58.9 32 41 3.2 -1;19 50.8 8 52 .8 0;19 46.3 10 37 2.7 1;19 55.3 6 24 3.7 1;18 24.2 -34 23 1.9 -1;18 55.3 -26 18 2 -1;19 2.6 -29 53 2.6 0;18 21 -29 50 2.7 1;18 28 -25 25 2.8 1;18 45.7 -26 59 3.2 -1;18 5.8 -30 25 3 1;19 6.9 -27 40 3.3 1
16 29.4 -26 26 1 1;17 33.6 -37 6 1.6 -1;17 37.3 -43 0 1.9 0;16 .3 -22 37 2.3 -1;16 5.4 -19 48 2.6 -1;16 50.2 -34 18 2.3 1;17 42.5 -39 2 2.4 -1;15 58.9 -26 7 2.9 -1;16 21.2 -25 36 2.9 -1;16 35.9 -28 13 2.8 -1;17 30.8 -37 18 2.7 -1
15 17 -9 23 2.6 -1;14 50.9 -16 3 2.8 0;13 25.2 -11 10 1 -1;12 41.7 -1 27 2.7 0;13 2.2 10 58 2.8 1;14 15.7 19 11 0 1;14 45 27 4 2.4 1;13 54.7 18 24 2.7 0;14 32.1 38 19 3 0;15 1.9 40 23 3.5 1;15 34.7 26 43 2.2 0;16 30.2 21 29 2.8 1;16 41.3 31 36 2.8 0;17 15 36 49 3.2 1;16 42.9 38 55 3.5 1;17 .3 30 56 3.9 0
17 34.9 12 34 2.1 0;17 10.4 -15 43 2.4 0;16 37.2 -10 34 2.6 -1;16 14.3 -3 42 2.8 1;17 43.5 4 34 2.8 1;10 8.4 11 58 1.4 -1;11 49.1 14 34 2.1 0;10 20 19 51 2.1 1;11 14.1 20 31 2.6 0;11 14.2 15 26 3.3 0;9 45.9 23 46 3 0;7 45.3 28 2 1.1 1;7 34.6 31 53 1.6 0;6 37.7 16 24 1.9 0;6 22.9 22 31 2.9 1;6 43.9 25 8 3.1 1
7 39.3 5 13 .3 0;7 27.2 8 17 2.9 -1;6 45.1 -16 43 -1.5 -1;6 58.6 -28 58 1.5 -1;7 8.4 -26 24 1.8 0;6 22.7 -17 57 2 -1;7 24.1 -29 18 2.5 -1;5 14.5 -8 12 .1 -1;5 55.2 7 24 .5 1;5 25.1 6 21 1.6 -1;5 36.2 -1 12 1.7 -1;5 40.8 -1 57 1.8 -1;5 32 -0.3 0 2.2 -1;5 47.8 -9 40 2.1 -1;5 35.4 -5 55 2.8 -1
4 35.9 16 31 .9 1;5 26.3 28 36 1.7 -1;3 47.5 24 6 2.9 -1;3 44.9 24 7 3.7 -1;3 45.8 24 22 3.9 -1;3 49.2 24 3 3.6 -1;5 37.6 21 9 3 -1;5 16.7 46 0 .1 0;5 59.5 44 57 1.9 0;5 59.7 37 13 2.6 -1;4 57 33 10 2.7 1;3 24.3 49 52 1.8 0;3 8.2 40 57 2.1 -1;0 8.4 29 5 2.1 -1;1 9.7 35 37 2.1 1;2 3.9 42 20 2.3 1
23 4.8 15 12 2.5 -1;23 3.8 28 5 2.4 1;0 13.2 15 11 2.8 -1;21 44.2 9 53 2.4 1;2 7.2 23 28 2 1;1 54.6 20 48 2.6 0;0 43.6 -17 59 2 1;3 2.3 4 5 2.5 1;22 57.7 -29 37 1.2 0;21 31.6 -5 34 2.9 0;22 5.8 -0.3 0 3 0;21 47 -16 8 2.9 0;20 21 -14 47 3.1 1;9 27.6 -8 40 2 1
12 15.8 -17 33 2.6 -1;12 34.4 -23 24 2.7 0;12 29.9 -16 31 3 0;12 10.1 -22 37 3 1;17 56.6 51 29 2.2 1;17 30.4 52 18 2.8 0;21 18.6 62 35 2.5 0;12 56 38 19 2.9 0;5 32.7 -17 49 2.6 0;5 28.2 -20 46 2.8 0;5 39.6 -34 4 2.6 -1;8 3.6 -40 0 2.3 -1;20 37.5 14 36 3.6 0;20 39.6 15 55 3.8 -1;5 7.8 -5 5 2.8 0`
const { sin, cos, PI, log10, sqrt, abs, floor } = Math, D = PI / 180
export const GAL = [[192.859, 27.128], [266.405, -28.936]].map(([a, d]) => new T.Vector3(cos(d * D) * cos(a * D), cos(d * D) * sin(a * D), sin(d * D))) // pole and centre of the Milky Way

// Points for all stars, in the frame of the sky; more faint ones along the Milky Way.
export function starField() {
  const r = rng(8), p = [], q = [], add = (v, m, c) => { p.push(v.x, v.y, v.z); q.push(m, c, r()) }
  for (const s of S.split(/[;\n]/)) { const [h, m, d, e, mag, c] = s.trim().split(' ').map(Number), a = (h + m / 60) * 15 * D, neg = d < 0 || Object.is(d, -0), b = (abs(d) + e / 60) * (neg ? -1 : 1) * D; add(new T.Vector3(cos(b) * cos(a), cos(b) * sin(a), sin(b)), mag, c) }
  for (let i = 0; i < 5200; i++) { const z = 2 * r() - 1, a = r() * 2 * PI, s = sqrt(1 - z * z), v = new T.Vector3(s * cos(a), s * sin(a), z), g = abs(v.dot(GAL[0])); if (r() > .42 + .58 * Math.exp(-((g / .22) ** 2))) continue; add(v, 6.2 + log10(.003 + .997 * r()) / .5 * .92, r() < .25 ? 1 : r() < .3 ? -1 : 0) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('st', new T.Float32BufferAttribute(q, 3)); return g
}
// The turn from the frame of the sky (first axis: right ascension 0) to the frame of the picture. "lst": sidereal time in radians, "view": azimuth of the picture from south to west.
export function turn(m, lst, lat, view) {
  const v = (ra, dec) => { const H = lst - ra, sd = sin(dec), cd = cos(dec), sa = sin(lat) * sd + cos(lat) * cd * cos(H), x = sin(H) * cd, y = cos(H) * cd * sin(lat) - sd * cos(lat); return [x * cos(view) - y * sin(view), sa, -(y * cos(view) + x * sin(view))] }
  const a = v(0, 0), b = v(PI / 2, 0), c = v(0, PI / 2); return m.set(a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2])
}

// The direction from the moon to the sun, as the eye sees it in the sky: x to the right, y up. The bright side of the moon points there.
const side = new T.Vector3(), high = new T.Vector3()
export function limb(out, sun, moon) { if (!sun) return out; side.set(-moon.z, 0, moon.x).normalize(); high.crossVectors(side, moon); return out.set(sun.dot(side), sun.dot(high)).normalize() }
