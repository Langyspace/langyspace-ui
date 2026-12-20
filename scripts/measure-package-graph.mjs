import { readFileSync, readdirSync } from 'node:fs'
import { dirname, relative, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'
import ts from 'typescript'

// Match the per-file compression used for the entry budget. Do not concatenate
// independent responses or count a shared dependency once per importer.
export function measurePackageGraph(directory) {
  const dist = resolve(directory)
  const files = new Map()
  function visit(file, graph) {
    if (graph.has(file)) return
    const name = relative(dist, file).split(sep).join('/')
    if (!name.endsWith('.js') || name.startsWith('../'))
      throw Error('Unexpected local module ' + name)
    graph.add(file)
    if (!files.has(file)) {
      const code = readFileSync(file, 'utf8')
      const module = ts.createSourceFile(
        file,
        code,
        ts.ScriptTarget.Latest,
        false,
        ts.ScriptKind.JS,
      )
      if (module.parseDiagnostics.length) throw Error('Cannot parse ' + name)
      const imports = []
      for (const statement of module.statements) {
        if (
          !ts.isImportDeclaration(statement) &&
          !ts.isExportDeclaration(statement)
        )
          continue
        const id = statement.moduleSpecifier?.text
        if (id?.startsWith('.')) imports.push(resolve(dirname(file), id))
      }
      files.set(file, {
        name,
        rawBytes: Buffer.byteLength(code),
        gzipBytes: gzipSync(code).length,
        imports,
      })
    }
    for (const dependency of files.get(file).imports) visit(dependency, graph)
  }
  function summarize(graph) {
    let rawBytes = 0,
      gzipBytes = 0
    const modules = []
    for (const file of graph) {
      const { name, rawBytes: raw, gzipBytes: gzip } = files.get(file)
      rawBytes += raw
      gzipBytes += gzip
      modules.push(name)
    }
    return { rawBytes, gzipBytes, modules: modules.sort() }
  }
  const entries = {}
  const combined = new Set()
  for (const entry of ['index.js', 'form.js', 'materials.js']) {
    const graph = new Set()
    visit(resolve(dist, entry), graph)
    entries[entry] = summarize(graph)
    for (const file of graph) combined.add(file)
  }
  const inventory = new Set()
  for (const name of readdirSync(dist, { recursive: true }).sort()) {
    if (name.endsWith('.js')) visit(resolve(dist, name), inventory)
  }
  return {
    node: process.version,
    entries,
    combined: summarize(combined),
    inventory: summarize(inventory),
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  console.log(
    JSON.stringify(
      measurePackageGraph(
        process.argv[2] ?? resolve(import.meta.dirname, '../dist'),
      ),
      null,
      2,
    ),
  )
