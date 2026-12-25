import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'

const themeFile = resolve(
  import.meta.dirname,
  '../src/foundations/theme/theme.ts',
)
const themeImport = /(?:^|\/)theme\/theme$|^\.\/theme$/

// The theme is split by subject, so the sandbox also follows its sibling files.
function loadTokens(file) {
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  })
  const module = { exports: {} }
  const require = (path) => loadTokens(resolve(file, '..', `${path}.ts`))

  vm.runInNewContext(outputText, { exports: module.exports, module, require })

  return module.exports
}

// Components read `theme.a.b` for clarity; the package ships the resolved values
// so each component keeps only the tokens it uses instead of the whole theme.
export function inlineTheme({ types: t }) {
  const { theme } = loadTokens(themeFile)
  const alphaFile = resolve(themeFile, '../alpha.ts')
  const { alpha } = loadTokens(alphaFile)

  return {
    name: 'inline-langy-theme',
    visitor: {
      // Resolve only the owned pure helper with constant arguments. Components
      // computing opacity or reading live theme overrides keep the original call.
      CallExpression(path, state) {
        const { callee, arguments: args } = path.node
        if (
          !t.isIdentifier(callee) ||
          args.length !== 2 ||
          !t.isStringLiteral(args[0]) ||
          !t.isNumericLiteral(args[1])
        )
          return
        const binding = path.scope.getBinding(callee.name)?.path
        if (
          !binding?.isImportSpecifier() ||
          binding.node.imported.name !== 'alpha'
        )
          return
        const source = binding.parentPath.node.source.value
        if (
          !state.filename ||
          !source.startsWith('.') ||
          resolve(state.filename, '..', source + '.ts') !== alphaFile
        )
          return
        path.replaceWith(t.stringLiteral(alpha(args[0].value, args[1].value)))
      },
      ImportDeclaration(path, state) {
        if (!themeImport.test(path.node.source.value)) return
        if (state.filename === themeFile) return

        for (const specifier of path.get('specifiers')) {
          if (
            !specifier.isImportSpecifier() ||
            specifier.node.imported.name !== 'theme'
          )
            continue
          const binding = specifier.scope.getBinding(specifier.node.local.name)

          if (!binding) continue
          let inlinedAll = true

          for (const reference of binding.referencePaths) {
            let current = reference
            const keys = []

            while (
              current.parentPath.isMemberExpression({ object: current.node })
            ) {
              const { computed, property } = current.parentPath.node

              if (!computed && t.isIdentifier(property))
                keys.push(property.name)
              else if (
                computed &&
                (t.isStringLiteral(property) || t.isNumericLiteral(property))
              )
                keys.push(String(property.value))
              else break
              current = current.parentPath
            }
            if (keys.length === 0) {
              inlinedAll = false
              continue
            }
            const value = keys.reduce((node, key) => node?.[key], theme)

            if (value === undefined)
              throw current.buildCodeFrameError(
                `theme.${keys.join('.')} does not exist`,
              )
            current.replaceWith(t.valueToNode(value))
          }
          if (inlinedAll) specifier.remove()
        }
        if (path.node.specifiers.length === 0) path.remove()
      },
    },
  }
}
