import { build } from 'esbuild'
import { writeFile, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
await build({ entryPoints: ['src/main.js'], outfile: 'dist/pond.js', bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'inline' })
await writeFile('dist/index.html', await readFile('src/index.html', 'utf8'))
console.log('built')
