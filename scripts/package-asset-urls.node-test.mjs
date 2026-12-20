import { test } from 'node:test'
import assert from 'node:assert/strict'
import { markPackageAssets, packageAssetUrls } from './package-asset-urls.mjs'
const asset = { type: 'asset' }
const ref = (name) => '""+new URL("' + name + '",import.meta.url).href'
const mark = (s) => '/*#__PURE__*/(()=>' + s + ')()'

test('marks only emitted static asset initializers, including adjacent declarations', () => {
  const a = ref('a.svg'),
    b = ref('b.webp')
  const bundle = { 'a.svg': asset, 'b.webp': asset }
  const before = 'var a=' + a + ',b=' + b + ';'
  const after = 'var a=' + mark(a) + ',b=' + mark(b) + ';'
  assert.equal(markPackageAssets(before, 'index.js', bundle), after)
  assert.equal(markPackageAssets(after, 'index.js', bundle), after)
  assert.equal(
    markPackageAssets('var a=' + ref('../a.svg'), 'chunks/lesson.js', bundle),
    'var a=' + mark(ref('../a.svg')),
  )
})
test('keeps unknown, external, missing, dynamic and application calls unchanged', () => {
  const bundle = { 'a.svg': asset, 'b.svg': { type: 'chunk' } }
  for (const expr of [
    ref('missing.svg'),
    ref('b.svg'),
    ref('https://example.test/a.svg'),
    ref('../a.svg'),
    'new URL(key,import.meta.url).href',
    ref('a.svg') + '+sideEffect()',
    '() => ' + ref('a.svg'),
    JSON.stringify(ref('a.svg')),
  ]) {
    const source = 'const x=' + expr
    assert.equal(markPackageAssets(source, 'index.js', bundle), source)
  }
})
test('leaves other formats and builds with source maps untouched', () => {
  const source = 'var a=' + ref('a.svg')
  const entry = { fileName: 'index.js', type: 'chunk', code: source }
  for (const options of [
    { format: 'cjs' },
    { format: 'es', sourcemap: true },
  ]) {
    packageAssetUrls().generateBundle(options, {
      'a.svg': asset,
      'index.js': entry,
    })
    assert.equal(entry.code, source)
  }
})
