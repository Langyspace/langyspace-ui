import { posix } from 'node:path'
import ts from 'typescript'

// Vite emits top-level URL initializers for ?no-inline imports in ES libraries.
// A downstream build may inline every image because it cannot prove that a
// URL constructor is safe to omit. Only qualify exact, local build outputs.
// Never mark an application URL, a dynamic expression or a missing file pure.
export function markPackageAssets(code, fileName, bundle) {
  if (!code.includes('new URL(')) return code
  const source = ts.createSourceFile(
    fileName,
    code,
    ts.ScriptTarget.Latest,
    false,
    ts.ScriptKind.JS,
  )
  if (source.parseDiagnostics.length)
    throw Error('Invalid emitted package module ' + fileName)
  const edits = []
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const { initializer } of statement.declarationList.declarations) {
      if (!initializer) continue
      const value = initializer.getText(source)
      const match =
        /^""\+new URL\("((?:\.\.\/|\.\/)?[\w-]+\.(?:webp|svg))",import\.meta\.url\)\.href$/.exec(
          value,
        )
      if (!match) continue
      const asset = posix.join(posix.dirname(fileName), match[1])
      if (asset.startsWith('../') || bundle[asset]?.type !== 'asset') continue
      edits.push([initializer.getStart(source), initializer.end, value])
    }
  }
  for (const [start, end, value] of edits.reverse())
    code =
      code.slice(0, start) +
      '/*#__PURE__*/(()=>' +
      value +
      ')()' +
      code.slice(end)
  return code
}

export function packageAssetUrls() {
  return {
    name: 'package-asset-urls',
    generateBundle(options, bundle) {
      if (options.format !== 'es' || options.sourcemap) return
      for (const entry of Object.values(bundle)) {
        if (entry.type === 'chunk')
          entry.code = markPackageAssets(entry.code, entry.fileName, bundle)
      }
    },
  }
}
