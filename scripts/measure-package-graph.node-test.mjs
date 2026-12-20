import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { gzipSync } from 'node:zlib'
import { measurePackageGraph } from './measure-package-graph.mjs'

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'ui-graph-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const files = {
    'index.js':
      "import 'react'; import './common.js'; export * from './form.js';",
    'form.js': "import { value } from './common.js'; export { value };",
    'materials.js':
      "import './index.js'; export const next = () => import('./late.js')",
    'common.js': "import './index.js'; export const value = 'Ação'",
    'late.js': 'export const more = true',
  }
  for (const [name, code] of Object.entries(files))
    writeFileSync(join(dir, name), code)
  return { dir, files }
}

test('counts unique static modules per entry and actual bytes of all output scripts', (t) => {
  const { dir, files } = fixture(t)
  const result = measurePackageGraph(dir)
  assert.deepEqual(result.entries['index.js'].modules, [
    'common.js',
    'form.js',
    'index.js',
  ])
  assert.deepEqual(result.combined.modules, [
    'common.js',
    'form.js',
    'index.js',
    'materials.js',
  ])
  assert.deepEqual(result.inventory.modules, Object.keys(files).sort())
  for (const graph of [
    ...Object.values(result.entries),
    result.combined,
    result.inventory,
  ]) {
    assert.equal(
      graph.rawBytes,
      graph.modules.reduce(
        (total, file) => total + Buffer.byteLength(files[file]),
        0,
      ),
    )
    assert.equal(
      graph.gzipBytes,
      graph.modules.reduce(
        (total, file) => total + gzipSync(files[file]).length,
        0,
      ),
    )
  }
})

test('fails on missing, invalid or out-of-package dependencies', (t) => {
  const { dir } = fixture(t)
  for (const specifier of ['missing.js', '../elsewhere.js']) {
    writeFileSync(
      join(dir, 'index.js'),
      "import '" +
        (specifier.startsWith('.') ? specifier : './' + specifier) +
        "'",
    )
    assert.throws(
      () => measurePackageGraph(dir),
      /ENOENT|Unexpected local module/,
    )
  }
  writeFileSync(join(dir, 'index.js'), 'export const x =')
  assert.throws(() => measurePackageGraph(dir), /Cannot parse/)
})
