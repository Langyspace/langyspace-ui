import { createRoot } from 'react-dom/client'
import { createGlobalStyle } from 'styled-components'
import { FontStyles } from '../Standalone/Standalone.styles'
import { DevTechEventLesson } from './DevTechEventLesson'

const Viewport = createGlobalStyle`
  body { margin: 0; }
`

const root = document.getElementById('material-root')
if (root) {
  createRoot(root).render(
    <>
      <FontStyles />
      <Viewport />
      <DevTechEventLesson />
    </>,
  )
}
