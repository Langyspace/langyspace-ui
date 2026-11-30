import { createHash } from 'node:crypto'
import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createGlobalStyle, ServerStyleSheet } from 'styled-components'
import { MaterialOpening } from '../packages/material-opening/index.mjs'

// Scope the standalone viewport reset to the short interval before React mounts.
const OpeningViewport = createGlobalStyle`
  body:has(> #material-root > .langy-material-loading) { margin: 0; }
  #material-root:has(> .langy-material-loading) {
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
          createElement(MaterialOpening),
        ),
      ),
    )
    styles = sheet.getStyleTags()
  } finally {
    sheet.seal()
  }
  // All HTML is static, rendered above from the shared component, not from URL values.
  const source = `if(location.hash.length>1&&!new URLSearchParams(location.search).has("view")){document.head.insertAdjacentHTML("beforeend",${JSON.stringify(styles)});document.getElementById("material-root").insertAdjacentHTML("afterbegin",${JSON.stringify(markup)});}`
  const hash = createHash('sha256').update(source).digest('hex').slice(0, 16)
  const fileName = `assets/material-opening-${hash}.js`
  const root = '<div id="material-root"></div>'
  return {
    name: 'standalone-material-opening',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0]?.endsWith('/' + fileName)) {
          res.setHeader('Content-Type', 'text/javascript; charset=utf-8')
          res.end(source)
        } else next()
      })
    },
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace(
          root,
          root + `\n    <script src="./${fileName}"></script>`,
        )
      },
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName, source })
    },
  }
}
