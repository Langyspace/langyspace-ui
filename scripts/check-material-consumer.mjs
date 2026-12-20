import { readFileSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'
import ts from 'typescript'

// Exercise the distributable declarations without the source aliases used by
// Vite. Resolve only the declared package entries and reject source leakage.
const root = resolve(import.meta.dirname, '..')
const json = (file) => JSON.parse(readFileSync(resolve(root, file), 'utf8'))
const ui = json('package.json')
const opening = json('packages/material-opening/package.json')
const config = ts.readConfigFile(
  resolve(root, 'tsconfig.json'),
  ts.sys.readFile,
)
if (config.error)
  throw new Error(
    ts.flattenDiagnosticMessageText(config.error.messageText, '\n'),
  )
const parsed = ts.parseJsonConfigFileContent(
  {
    ...config.config,
    include: [
      'stories/materials',
      'stories/integration/Material*.stories.tsx',
      '.storybook/vite-env.d.ts',
    ],
  },
  ts.sys,
  root,
)
const paths = {
  [ui.name]: [resolve(root, ui.exports['.'].types)],
  [ui.name + '/materials']: [resolve(root, ui.exports['./materials'].types)],
  [opening.name]: [
    resolve(root, 'packages/material-opening', opening.exports['.'].types),
  ],
}
const program = ts.createProgram(parsed.fileNames, { ...parsed.options, paths })
const files = program.getSourceFiles()
const leaks = files.filter((source) =>
  source.fileName.startsWith(resolve(root, 'src') + sep),
)
if (leaks.length)
  throw Error(
    'Lesson consumer imported UI source: ' +
      leaks.map((source) => relative(root, source.fileName)).join(', '),
  )
const errors = [...parsed.errors, ...ts.getPreEmitDiagnostics(program)]
if (errors.length) {
  console.error(
    ts.formatDiagnosticsWithColorAndContext(errors, {
      getCurrentDirectory: () => root,
      getCanonicalFileName: (name) => name,
      getNewLine: () => '\n',
    }),
  )
  process.exitCode = 1
} else {
  console.log(
    'Material consumer checked ' +
      parsed.fileNames.length +
      ' sources against built package declarations.',
  )
}
