import babel from '@rolldown/plugin-babel'
import { inlineTheme } from './inline-theme.mjs'
import { foldStyleTokens } from './fold-style-tokens.mjs'
import { compactJSXAnnotations } from './compact-jsx-annotations.mjs'

// Keep authored CSS readable; only the distributed JavaScript is compacted.
// Public owners already declare stable componentId values.
export function styledComponentsBuild() {
  return [
    {
      name: 'es-library-production-minifier',
      // Use one ES library output format for the package and standalone
      // consumer entries. Vite retains pure annotations in library mode.
      config({ build }) {
        if (!build?.lib || (build.minify != null && build.minify !== true))
          return
        return {
          build: {
            minify: 'terser',
            terserOptions: { ecma: 2020, compress: { passes: 3 } },
          },
        }
      },
    },
    babel({
      include: /[/\\](?:src|stories)[/\\].*\.[jt]sx?$/,
      plugins: [
        inlineTheme,
        foldStyleTokens,
        [
          'babel-plugin-styled-components',
          {
            displayName: false,
            ssr: true,
            minify: true,
            transpileTemplateLiterals: true,
            pure: true,
          },
        ],
      ],
    }),
    {
      name: 'omit-build-region-markers',
      // Remove compiler file labels from distribution; retain licenses and pure annotations.
      renderChunk(code) {
        return {
          code: compactJSXAnnotations(code).replace(
            /^\/\/#(?:end)?region[^\n]*(?:\n|$)/gm,
            '',
          ),
          map: null,
        }
      },
    },
  ]
}
