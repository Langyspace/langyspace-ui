import { styled } from 'styled-components'
import { theme } from '../../../src/foundations/theme/theme'

export const Scene = styled.img`
  display: block;
  width: min(100%, 340px);
  max-height: 300px;
  aspect-ratio: 1;
  object-fit: cover;
  margin-inline: auto;
  border-radius: ${theme.radius.xl};
`

export const FocusedScene = styled.figure`
  position: relative;
  margin: 0;

  > img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: ${theme.radius.xl};
  }
`

export const SceneFocus = styled.span<{ $x: number; $y: number }>`
  position: absolute;
  inset-inline-start: ${(p) => p.$x}%;
  top: ${(p) => p.$y}%;
  width: clamp(20px, 5%, 34px);
  aspect-ratio: 1;
  border: 3px solid ${theme.colors.palette.white};
  border-radius: ${theme.radius.circle};
  box-shadow: 0 0 0 2px ${theme.colors.palette.black};
  transform: translate(-50%, -50%);
  pointer-events: none;
`
