import { readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

// Match exact package names. Never let a wildcard expose private UI modules.
const entries = new Map([
  [
    '@langyspace/ui',
    fileURLToPath(new URL('../src/index.ts', import.meta.url)),
  ],
  [
    '@langyspace/ui/materials',
    fileURLToPath(new URL('../src/materials.ts', import.meta.url)),
  ],
])
export const materialEntrypoints = Array.from(
  entries,
  ([name, replacement]) => ({
    find: new RegExp('^' + name + '$'),
    replacement,
  }),
)

materialEntrypoints.push({
  find: /^@langyspace\/material-opening$/,
  replacement: fileURLToPath(
    new URL('../packages/material-opening/index.mjs', import.meta.url),
  ),
})

// Resolve only declared exports, in lesson import order. Loading the entire
// barrel pulls unrelated brand files into the standalone reader and changes
// styled-components registration order. This optimization belongs to the UI
// source build only. A separate consumer uses the real package exports.
function bindings(file) {
  const result = new Map()
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  )
  for (const node of source.statements) {
    if (
      !ts.isExportDeclaration(node) ||
      !node.moduleSpecifier ||
      !node.exportClause
    )
      continue
    const owner = resolve(dirname(file), node.moduleSpecifier.text)
    if (ts.isNamespaceExport(node.exportClause)) {
      result.set(node.exportClause.name.text, { owner, imported: '*' })
    } else
      for (const spec of node.exportClause.elements) {
        result.set(spec.name.text, {
          owner,
          imported: (spec.propertyName ?? spec.name).text,
        })
      }
  }
  return result
}

export function lessonImports() {
  const surface = new Map(
    Array.from(entries, ([name, file]) => [name, bindings(file)]),
  )
  return {
    name: 'material-public-imports',
    enforce: 'pre',
    transform(code, id) {
      if (
        !id.includes('/stories/materials/') ||
        !/\.tsx?$/.test(id) ||
        !code.includes('@langyspace/ui')
      )
        return
      const source = ts.createSourceFile(id, code, ts.ScriptTarget.Latest, true)
      let result = code
      for (const node of [...source.statements].reverse()) {
        if (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node))
          continue
        const exports = surface.get(node.moduleSpecifier?.text)
        if (!exports) continue
        const clause = ts.isImportDeclaration(node)
          ? node.importClause?.namedBindings
          : node.exportClause
        if (
          !clause ||
          !(ts.isNamedImports(clause) || ts.isNamedExports(clause))
        )
          continue
        const prefix = code.slice(
          node.getStart(source),
          clause.getStart(source),
        )
        const lines = clause.elements.map((spec) => {
          const name = (spec.propertyName ?? spec.name).text
          const binding = exports.get(name)
          if (!binding)
            throw new Error('Unlisted UI export ' + name + ' in ' + id)
          const { owner, imported } = binding
          const local = spec.name.text
          const path = relative(dirname(id), owner).replaceAll('\\', '/')
          const value = imported === local ? local : imported + ' as ' + local
          const selector =
            imported === '*'
              ? value
              : '{ ' + (spec.isTypeOnly ? 'type ' : '') + value + ' }'
          return prefix + selector + " from '" + path + "'"
        })
        result =
          result.slice(0, node.getStart(source)) +
          lines.join('\n') +
          result.slice(node.end)
      }
      return result
    },
  }
}
