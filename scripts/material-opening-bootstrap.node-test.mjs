import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import catalog from '../stories/materials/Standalone/catalog.json' with { type: 'json' }
import { materialOpeningBootstrap } from './material-opening-bootstrap.mjs'

test('ships the styled status for every lesson before external JavaScript executes', async () => {
  const template = await readFile(
    new URL('../stories/materials/Standalone/index.html', import.meta.url),
    'utf8',
  )
  const html = materialOpeningBootstrap().transformIndexHtml.handler(template)
  const { document } = new JSDOM(html).window
  assert.ok(document.head.querySelector('style[data-styled]'))
  assert.equal(document.querySelectorAll('[role="status"]').length, 1)
  assert.equal(
    document.querySelector('[role="status"]').textContent,
    'Carregando material',
  )
  const routes = [
    ...document.querySelectorAll('#material-root > [data-opening-key]'),
  ]
  assert.deepEqual(
    routes.map((element) => element.id),
    catalog.map((item) => item.key),
  )
  assert.ok(routes.every((element) => element.tagName === 'TEMPLATE'))
  assert.equal(document.querySelectorAll('script').length, 1)
  assert.ok(
    document.querySelector('script[type="module"][async][src="./main.tsx"]'),
  )
})
