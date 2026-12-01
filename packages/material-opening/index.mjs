import { createElement } from 'react'
import { keyframes, styled } from 'styled-components'

// Match the four-point mark and the canvas of the slide that is about to open.
const breathe = keyframes`
  from { opacity: 0.6; }
  to { opacity: 1; }
`

const Opening = styled.div.withConfig({
  componentId: 'langy-material-opening',
})`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 1rem;
  background: #0b0b0c;
  color: #f7f7f7;
  font:
    500 1rem/1.5 Montserrat,
    system-ui,
    sans-serif;
  text-align: center;

  &::before {
    content: '';
    width: 1.75rem;
    height: 1.75rem;
    flex: none;
    background: #ff1f5c;
    clip-path: polygon(
      50% 0,
      62% 38%,
      100% 50%,
      62% 62%,
      50% 100%,
      38% 62%,
      0 50%,
      38% 38%
    );
  }

  [data-material-theme='light'] & {
    background: #fff;
    color: #0b0b0c;
  }

  [data-material-theme='light'] &::before {
    background: #cc0f45;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      animation: ${breathe} 1.6s ease-in-out infinite alternate;
    }
  }

  @media (forced-colors: active) {
    &::before {
      background: CanvasText;
      forced-color-adjust: none;
    }
  }
`

export function MaterialOpening({
  children = 'Carregando material',
  className = '',
}) {
  return createElement(
    Opening,
    {
      role: 'status',
      className: ['langy-material-loading', className]
        .filter(Boolean)
        .join(' '),
    },
    children,
  )
}
