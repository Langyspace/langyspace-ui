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

export const SceneRegion = styled.div`
  display: grid;
  place-items: center;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border-radius: ${theme.radius.xl};

  > [role='img'] {
    width: min(100%, calc(100% * var(--picture-region-aspect-ratio) / 1.5));
  }
`
