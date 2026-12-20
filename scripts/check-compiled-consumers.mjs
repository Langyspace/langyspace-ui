import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { build } from 'vite'

// Use real compiled entries in a second Vite build. The source budgets and
// the size of the package itself cannot detect retained images in this build.
const root = resolve(import.meta.dirname, '..')
const entry = resolve(root, 'dist/index.js')
const external = [
  'react',
  'react-dom',
  'react-hook-form',
  'react/jsx-runtime',
  'styled-components',
]
async function consume(names) {
  const id = resolve(root, 'compiled-ui-test-entry.js')
  const result = await build({
    root,
    configFile: false,
    logLevel: 'error',
    plugins: [
      {
        name: 'compiled-ui-consumer',
        resolveId(source) {
          if (source === id) return id
          if (source === '@langyspace/ui') return entry
        },
        load(source) {
          if (source === id)
            return 'export { ' + names.join(', ') + " } from '@langyspace/ui'"
        },
      },
    ],
    build: {
      lib: { entry: id, formats: ['es'] },
      minify: 'terser',
      terserOptions: { ecma: 2020, compress: { passes: 3 } },
      rollupOptions: { external, treeshake: { moduleSideEffects: false } },
      write: false,
    },
  })
  const outputs = Array.isArray(result)
    ? result.flatMap((item) => item.output)
    : result.output
  const chunks = outputs.filter((item) => item.type === 'chunk')
  assert.deepEqual(
    chunks
      .filter((chunk) => chunk.isEntry)
      .flatMap((chunk) => chunk.exports)
      .sort(),
    [...names].sort(),
  )
  assert.ok(chunks.some((chunk) => Object.hasOwn(chunk.modules, entry)))
  const code = chunks.map((item) => item.code).join('\n')
  console.log(
    names.join(', '),
    Buffer.byteLength(code),
    'bytes,',
    gzipSync(code).length,
    'gzip',
  )
  return code
}

const actions = await consume([
  'ActionLink',
  'Button',
  'IconButton',
  'Pressable',
  'Spinner',
  'AuthHeader',
  'AuthActions',
])
assert.doesNotMatch(
  actions,
  /data:image\/|silver-laptop\.webp|(?:star|stacked|horizontal)(?:-inverse)?\.svg/,
)
const illustrated = await consume([
  'BrandLogo',
  'ExercisePanel',
  'AuthBrandContent',
])
assert.match(illustrated, /data:image\/webp/)
assert.match(illustrated, /data:image\/svg/)
