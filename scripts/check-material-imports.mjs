import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, relative, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'

const root = resolve(import.meta.dirname, '..')
const baseline = resolve(root, 'quality/material-source-imports.json')
const relativeName = (base, file) => relative(base, file).split(sep).join('/')

function findImports(node, add) {
  if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
    const source = node.moduleSpecifier
    if (source && ts.isStringLiteral(source)) {
      const clause = ts.isImportDeclaration(node)
        ? node.importClause
        : undefined
      const bindings = ts.isImportDeclaration(node)
        ? clause?.namedBindings
        : node.exportClause
      if (clause?.name) add(source.text, 'default')
      if (
        bindings &&
        (ts.isNamedImports(bindings) || ts.isNamedExports(bindings))
      ) {
        for (const item of bindings.elements)
          add(source.text, (item.propertyName ?? item.name).text)
        if (!bindings.elements.length) add(source.text, '*')
      } else if (bindings || !clause?.name) add(source.text, '*')
    }
  } else if (
    ts.isImportTypeNode(node) &&
    ts.isLiteralTypeNode(node.argument) &&
    ts.isStringLiteral(node.argument.literal)
  ) {
    add(
      node.argument.literal.text,
      node.qualifier?.getText().split('.')[0] ?? '*',
    )
  } else if (
    ts.isCallExpression(node) &&
    (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
      (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
  ) {
    const value = node.arguments[0]
    if (value && ts.isStringLiteralLike(value)) add(value.text, '*')
  } else if (
    ts.isExternalModuleReference(node) &&
    ts.isStringLiteral(node.expression)
  ) {
    add(node.expression.text, '*')
  }
  ts.forEachChild(node, (child) => findImports(child, add))
}

export function sourceImports(file, code, base = root) {
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true)
  const found = []
  const consumer = relativeName(base, file)
  findImports(source, (path, name) => {
    const target = path.startsWith('@langyspace/ui/')
      ? path.slice('@langyspace/ui/'.length)
      : path.startsWith('.')
        ? relativeName(base, resolve(dirname(file), path))
        : path.startsWith('@/')
          ? 'src/' + path.slice(2)
          : path.replace(/^\//, '')
    const privatePackage =
      path.startsWith('@langyspace/ui/') &&
      !['@langyspace/ui/materials', '@langyspace/ui/form'].includes(path)
    const escapesLessons =
      path.startsWith('.') && !target.startsWith('stories/materials/')
    if (target.startsWith('src/') || privatePackage || escapesLessons)
      found.push(consumer + ' -> ' + target + '#' + name)
  })
  return found
}

function inventory(folder) {
  const result = []
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const file = resolve(folder, entry.name)
    if (entry.isDirectory()) result.push(...inventory(file))
    else if (/\.[cm]?[jt]sx?$/.test(file))
      result.push(...sourceImports(file, readFileSync(file, 'utf8')))
  }
  return result
}

export function additions(previous, current) {
  const allowed = new Set(previous)
  return current.filter((item) => !allowed.has(item))
}

function check() {
  const all = inventory(resolve(root, 'stories/materials'))
  const current = [...new Set(all)].sort()
  const previous = existsSync(baseline)
    ? JSON.parse(readFileSync(baseline, 'utf8'))
    : []
  const base = process.env.MATERIAL_IMPORT_BASE
  if (base && !/^0{40}$/.test(base)) {
    if (!/^[a-f0-9]{40}$/.test(base)) throw Error('Invalid base revision')
    const file = relativeName(root, baseline)
    const git = (...args) =>
      execFileSync('git', args, { cwd: root, encoding: 'utf8' })
    if (git('ls-tree', '--name-only', base, '--', file).trim()) {
      const original = JSON.parse(git('show', base + ':' + file))
      if (additions(original, previous).length)
        throw Error('The material import inventory may only shrink')
    }
  }
  const extra = additions(previous, current)
  if (extra.length)
    throw Error(
      'Use the published UI package for new material imports.\n' +
        extra.slice(0, 12).join('\n'),
    )
  if (process.argv.includes('--write'))
    writeFileSync(baseline, JSON.stringify(current, null, 2) + '\n')
  else if (additions(current, previous).length)
    throw Error(
      'Imports removed. Refresh with node scripts/check-material-imports.mjs --write',
    )
  console.log(
    current.length +
      ' distinct internal imports, ' +
      new Set(current.map((x) => x.split(' -> ')[1].split('#')[0])).size +
      ' modules',
  )
}
if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
)
  check()
