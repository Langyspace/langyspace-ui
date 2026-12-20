import assert from 'node:assert/strict'
import test from 'node:test'
import { transformSync } from '@babel/core'
import { inlineTheme } from './inline-theme.mjs'
import { foldStyleTokens } from './fold-style-tokens.mjs'

const transform = (source) =>
  transformSync(source, { plugins: [foldStyleTokens], configFile: false }).code

test('folds static style values and leaves the theme callback live', () => {
  const output = transform(
    "import {styled} from 'styled-components'; const Box = styled.div`color:${'red'};gap:${8}px;background:${p => p.theme.canvas};`;",
  )
  assert.match(output, /color:red;gap:8px;background:\$\{p => p.theme.canvas\}/)
})

test('preserves escape sequences and arbitrary tagged-template semantics', () => {
  const value = '` ${x} \\ path'
  const source =
    "import {css} from 'styled-components'; const a=css`content:${" +
    JSON.stringify(value) +
    "};`; const other=tag`color:${'red'};`;"
  const output = transform(source)
  assert.match(output, /const other = tag`color:\$\{'red'\};`/)
  assert.doesNotThrow(() => transform(output))
})

test('resolves constant alpha tokens but preserves live, unrelated and shadowed calls', () => {
  const compile = (origin) =>
    transformSync(
      "import {alpha as tint} from '" +
        origin +
        "';import {theme} from '../src/foundations/theme/theme';const a=tint(theme.colors.palette.white,0.5); const b=tint(color,0.5);function f(tint){return tint('red',1)}",
      {
        configFile: false,
        filename: import.meta.filename,
        plugins: [inlineTheme],
      },
    ).code
  const output = compile('../src/foundations/theme/alpha')
  assert.match(output, /rgba\(255, 255, 255, 0.5\)/)
  assert.match(output, /tint\(color, 0.5\)/)
  assert.match(output, /tint\('red', 1\)/)
  assert.doesNotMatch(compile('../other/alpha'), /rgba\(/)
})

test('keeps helper minification independent of styled import order', () => {
  const compile = (bindings) =>
    transformSync(
      'import { ' +
        bindings +
        ' } from "styled-components";export const action = css` display: flex; padding: 2px; `;export const fade = keyframes` to { opacity: 1; } `;',
      {
        configFile: false,
        plugins: [
          foldStyleTokens,
          [
            'babel-plugin-styled-components',
            {
              displayName: false,
              minify: true,
              transpileTemplateLiterals: true,
            },
          ],
        ],
      },
    ).code
  const result = compile('css, keyframes, styled')
  assert.equal(compile('styled, css, keyframes'), result)
  assert.match(result, /display:flex;padding:2px;/)
  assert.match(result, /to\{opacity:1;\}/)
})
