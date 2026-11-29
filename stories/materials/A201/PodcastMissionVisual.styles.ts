import { styled } from 'styled-components'
import { MobileFrame } from '../../../src/components/Device/MobileFrame'
import { theme } from '../../../src/foundations/theme/theme'

const palette = theme.colors.palette

export const Scene = styled(MobileFrame)`
  width: 100%;
  overflow: clip;
  border-radius: ${theme.radius.xl};
`

export const Screen = styled.div`
  container-type: inline-size;
  min-width: 0;
  min-height: 0;
  color: ${palette.extended.ink};
`

export const Player = styled.div`
  display: grid;
  align-content: start;
  justify-items: center;
  gap: 4cqw;
  padding: 7cqw 8cqw 5cqw;
  text-align: center;
`

export const PlayerLabel = styled.span`
  font-size: 6cqw;
  font-weight: ${theme.typography.fontWeight.semibold};
`

export const Cover = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 5cqw;
`

export const Episode = styled.h3`
  margin: 0;
  font-size: 9cqw;
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1.05;
`

export const Show = styled.span`
  font-size: 6cqw;
  line-height: 1.1;
`

export const Playback = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2cqw;
  width: 100%;
  text-align: start;
  font-size: 4.8cqw;

  > :first-child {
    grid-column: 1 / -1;
    height: 1.6cqw;
    border-radius: ${theme.radius.pill};
    background: linear-gradient(
      to right,
      ${palette.extended.ink} 55%,
      ${palette.neutral[300]} 55%
    );
  }
`

export const PlayingMark = styled.span`
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  border-radius: ${theme.radius.circle};
  background: ${palette.extended.ink};
  color: ${palette.white};

  > svg {
    width: 10cqw;
    height: 10cqw;
  }
`
