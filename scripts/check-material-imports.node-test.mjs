import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sourceImports, additions } from './check-material-imports.mjs'

const file = '/repo/stories/materials/A101/Lesson.tsx'
const read = (source) => sourceImports(file, source, '/repo')
const key = (name) =>
  'stories/materials/A101/Lesson.tsx -> src/components/Card#' + name

test('published APIs, lesson helpers and plain text are independent of UI source paths', () => {
  assert.deepEqual(
    read(`import { Button } from '@langyspace/ui'
 export { useForm } from '@langyspace/ui/form'
 import './local'
 const path = '../../../src/components/Card'`),
    [],
  )
})
test('counts original names, type queries, reexports and namespace imports', () => {
  assert.deepEqual(
    read(`import { Card as Front } from '../../../src/components/Card'
 export type { Label as CardLabel } from '../../../src/components/Card'
 type Data = import('../../../src/components/Card').Data
 import * as Helpers from '../../../src/components/Card'`),
    ['Card', 'Label', 'Data', '*'].map(key),
  )
})
test('handles aliases, dynamic imports, self references and require', () => {
  assert.deepEqual(
    read(`import { Card } from '@/components/Card'
 const more=import('../../../src/components/Card')
 const legacy = require('@langyspace/ui/src/components/Card')`),
    ['Card', '*', '*'].map(key),
  )
})
test('removing a dependency cannot pay for a new one', () => {
  assert.deepEqual(additions([key('Card')], []), [])
  assert.deepEqual(additions([key('Card')], [key('Label')]), [key('Label')])
})

test('keeps the lesson package portable across checkouts', () => {
  assert.deepEqual(
    read(`
    import { MaterialLayout } from '@langyspace/ui/materials'
    import { MaterialOpening } from '@langyspace/material-opening'
    import { page } from '../shared/page'
  `),
    [],
  )
  assert.equal(
    read("import { Button } from '@langyspace/ui/dist/index'").length,
    1,
  )
  assert.equal(read("import { example } from '../../fixtures'").length, 1)
  assert.equal(
    read("import { a } from '@langyspace/ui/materials/private'").length,
    1,
  )
})

test('source builds resolve only public bindings and preserve aliases and order', async () => {
  const { lessonImports } = await import('./material-entrypoints.mjs')
  const { transform } = lessonImports()
  const code = `import { Button as CTA, theme } from '@langyspace/ui'
export { MaterialLayout as Layout } from '@langyspace/ui/materials'
const copy = 'do not change @langyspace/ui'`
  const result = transform(code, file)
  assert.ok(result.includes('Button as CTA'))
  assert.ok(result.indexOf('Button as CTA') < result.indexOf('theme'))
  assert.ok(result.includes('export * as Layout'))
  assert.ok(result.includes("const copy = 'do not change @langyspace/ui'"))
  assert.throws(
    () => transform("import { Unknown } from '@langyspace/ui'", file),
    /Unlisted UI export/,
  )
  assert.equal(transform(code, '/repo/src/portal.tsx'), undefined)
})
