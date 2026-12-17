import assert from 'node:assert/strict'
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'

import {
  functionLengthBaselinePath,
  listSources,
  measureFileFunctions,
  run,
} from './function-length.mjs'

const longComponent = (lines) =>
  `export function Page() {\n${Array.from({ length: lines - 2 }, (_, i) => `  use${i}()`).join('\n')}\n}\n`

const fixture = (context, files) => {
  const repoRoot = mkdtempSync(path.join(tmpdir(), 'ui-function-length-'))
  context.after(() => rmSync(repoRoot, { force: true, recursive: true }))
  for (const [file, content] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(repoRoot, file)), { recursive: true })
    writeFileSync(path.join(repoRoot, file), content)
  }
  return repoRoot
}

test('names components, hooks, callbacks and returned functions', () => {
  const content = [
    'export default function Page() {\n  const save = useCallback(async () => 1, [])\n  return null\n}',
    'export const useThing = () => () => 1',
  ].join('\n')
  assert.deepEqual(
    measureFileFunctions({ content, file: 'src/Page.tsx' }).map(
      ({ name }) => name,
    ),
    ['Page', 'Page.save.useCallback(0)', 'useThing', 'useThing.returned'],
  )
})

test('measures sources and skips tests, stories, mocks and declarations', (context) => {
  const repoRoot = fixture(context, {
    'src/pages/Page/index.tsx': '',
    'src/pages/Page/index.test.tsx': '',
    'src/pages/Page/Page.stories.tsx': '',
    'src/pages/Page/__mocks__/api.ts': '',
    'src/vite-env.d.ts': '',
  })
  assert.deepEqual(listSources(repoRoot), ['src/pages/Page/index.tsx'])
})

test('records today, then refuses growth and asks to lower a shrunk ceiling', (context) => {
  const repoRoot = fixture(context, {
    'scripts/.keep': '',
    'src/pages/Page/index.tsx': longComponent(320),
  })
  assert.throws(
    () => run(['--repo-root', repoRoot, '--write']),
    /function_length_growth_requires_acceptance/,
  )
  run(['--repo-root', repoRoot, '--write', '--accept-growth'])
  const baseline = JSON.parse(
    readFileSync(path.join(repoRoot, functionLengthBaselinePath), 'utf8'),
  )
  assert.deepEqual(baseline.functions, [
    { file: 'src/pages/Page/index.tsx', lines: 320, name: 'Page' },
  ])
  assert.equal(run(['--repo-root', repoRoot]).status, 'ok')

  writeFileSync(
    path.join(repoRoot, 'src/pages/Page/index.tsx'),
    longComponent(321),
  )
  assert.throws(
    () => run(['--repo-root', repoRoot]),
    /function_length_ceiling_exceeded:.*Page:321>320/,
  )

  writeFileSync(
    path.join(repoRoot, 'src/pages/Page/index.tsx'),
    `${longComponent(250)}export const Other = () => {\n${Array.from({ length: 300 }, () => '  x()').join('\n')}\n}\n`,
  )
  assert.throws(
    () => run(['--repo-root', repoRoot]),
    /function_length_new_blocking_function:.*Other:302>300/,
  )

  writeFileSync(
    path.join(repoRoot, 'src/pages/Page/index.tsx'),
    longComponent(310),
  )
  assert.throws(
    () => run(['--repo-root', repoRoot]),
    /function_length_baseline_stale:.*; run node scripts\/function-length\.mjs --write/,
  )
  assert.equal(run(['--repo-root', repoRoot, '--write']).status, 'written')
  assert.equal(run(['--repo-root', repoRoot]).status, 'ok')
})
