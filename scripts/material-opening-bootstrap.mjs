import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createGlobalStyle, ServerStyleSheet } from 'styled-components'
import { MaterialOpening } from '../packages/material-opening/index.mjs'
import catalog from '../stories/materials/Standalone/catalog.json' with { type: 'json' }

// The route lives in the URL fragment. Native fragment targeting selects lessons
// before scripts arrive, while the catalog, notes and unknown keys stay unmarked.
const OpeningViewport = createGlobalStyle`
  #material-root > [data-opening-key] ~ .langy-material-loading { display: none; }
  #material-root > [data-opening-key]:target ~ .langy-material-loading { display: flex; }
  body:has(> #material-root > [data-opening-key]:target) { margin: 0; }
  #material-root:has(> [data-opening-key]:target) {
    height: 100vh;
    height: 100dvh;
  }
`

export function materialOpeningBootstrap() {
  const sheet = new ServerStyleSheet()
  let markup, styles
  try {
    markup = renderToStaticMarkup(
      sheet.collectStyles(
        createElement(
          Fragment,
          null,
          createElement(OpeningViewport),
          catalog.map(({ key }) =>
            createElement('template', { key, id: key, 'data-opening-key': '' }),
          ),
          createElement(MaterialOpening),
        ),
      ),
    )
    styles = sheet.getStyleTags()
  } finally {
    sheet.seal()
  }
  const root = '<div id="material-root"></div>'
  return {
    name: 'standalone-material-opening',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (!html.includes(root)) return html
        return html
          .replace('</head>', styles + '\n  </head>')
          .replace(root, '<div id="material-root">' + markup + '</div>')
      },
    },
  }
}
