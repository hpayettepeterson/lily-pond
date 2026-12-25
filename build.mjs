import { build } from 'esbuild'
import { writeFile, readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
await build({ entryPoints: ['src/main.js'], outfile: 'dist/pond.js', bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'inline' })
// One page for each view. All pages use the same program. The short code after the file name changes with the file, so that a browser never mixes an old file with a new page.
const page = await readFile('src/index.html', 'utf8'), pages = { index: '', line: 'Waterline', days: 'Any day since 1940', fishing: 'Fishing' }
const src = async f => `<script src="${f}?v=${createHash('sha256').update(await readFile('dist/' + f)).digest('hex').slice(0, 8)}"></script>`, pond = await src('pond.js'), weather = await src('weather.js')
for (const [k, name] of Object.entries(pages)) await writeFile(`dist/${k}.html`, page.replace('<html lang="en">', `<html lang="en"${name ? ` data-idea="${k}"` : ''}>`).replace('<title>Lily Pond</title>', `<title>Lily Pond${name ? ', ' + name : ''}</title>`).replace('<script src="pond.js"></script>', (k === 'days' ? weather + '\n' : '') + pond))
console.log('built')
