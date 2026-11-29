import { styled } from 'styled-components'
import { theme } from '../../../src/foundations/theme/theme'

export const PhoneScene = styled.figure`
  position: relative;
  container-type: inline-size;
  margin: 0;
  overflow: clip;
  border-radius: ${theme.radius.xl};

  > img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
  }
`

export const Subtitle = styled.figcaption`
  position: absolute;
  /* Align to the lower edge and midpoint of the screen in the supplied art. */
  inset-block-end: 31.5%;
  inset-inline-start: 46.6%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 70%;
  padding: 0.6cqw 1.3cqw;
  border-radius: ${theme.radius.sm};
  color: ${theme.colors.palette.white};
  background: ${theme.colors.palette.extended.ink};
  font-size: clamp(0.625rem, 3.3cqw, ${theme.typography.fontSize.md});
  font-weight: ${theme.typography.fontWeight.semibold};
  line-height: 1.15;
  text-align: center;
`
