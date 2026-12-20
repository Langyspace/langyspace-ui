import { createHash } from 'node:crypto'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { relative, resolve } from 'node:path'
import ts from 'typescript'

const root = resolve(import.meta.dirname, '..')
const reportPath = resolve(root, 'quality/public-api.json')
const shouldWrite = process.argv.includes('--write')

async function collectDeclarations(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const path = resolve(directory, entry.name)
      if (entry.isDirectory()) return collectDeclarations(path)
      return entry.name.endsWith('.d.ts') ? [path] : []
    }),
  )

  return nested.flat()
}

async function collectExports(path) {
  const source = await readFile(resolve(root, path), 'utf8')
  const sourceFile = ts.createSourceFile(
    path,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  )
  const exportsByKind = { types: [], values: [] }

  for (const statement of sourceFile.statements) {
    if (!ts.isExportDeclaration(statement)) continue
    if (
      statement.exportClause &&
      ts.isNamespaceExport(statement.exportClause)
    ) {
      exportsByKind.values.push(statement.exportClause.name.text)
      continue
    }
    if (!statement.exportClause || !ts.isNamedExports(statement.exportClause))
      continue

    for (const element of statement.exportClause.elements) {
      const kind =
        statement.isTypeOnly || element.isTypeOnly ? 'types' : 'values'
      exportsByKind[kind].push(element.name.text)
    }
  }

  exportsByKind.types.sort()
  exportsByKind.values.sort()

  return exportsByKind
}

const exportsByKind = await collectExports('src/index.ts')
const formExports = await collectExports('src/form.ts')

const materialExports = await collectExports('src/materials.ts')
const declarationFiles = (
  await collectDeclarations(resolve(root, 'dist'))
).sort()
const declarations = {}

for (const file of declarationFiles) {
  const source = (await readFile(file, 'utf8')).replace(
    /\n\/\/# sourceMappingURL=.*$/,
    '',
  )
  declarations[relative(root, file)] = createHash('sha256')
    .update(source)
    .digest('hex')
}

const report = `${JSON.stringify(
  {
    declarations,
    entrypoint: exportsByKind,
    formEntrypoint: formExports,
    materialsEntrypoint: materialExports,
    schemaVersion: 3,
  },
  null,
  2,
)}\n`

if (shouldWrite) {
  await writeFile(reportPath, report)
  console.log(`Public API report written: ${relative(root, reportPath)}`)
} else {
  const expected = await readFile(reportPath, 'utf8')
  if (expected !== report) {
    throw new Error(
      'public_api_changed: review SemVer, then run pnpm run write:api and commit the report',
    )
  }
  console.log(
    `Public API report passed: ${exportsByKind.values.length} values, ${exportsByKind.types.length} types, ${declarationFiles.length} declarations.`,
  )
}
