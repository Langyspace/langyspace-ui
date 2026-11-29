import { styled } from 'styled-components'
import { MobileFrame } from '../../../src/components/Device/MobileFrame'
import { theme } from '../../../src/foundations/theme/theme'

const palette = theme.colors.palette
const red = palette.extended.red600

export const Scene = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: ${theme.radius.xl};
  overflow: clip;
  background: ${palette.accent.aquaSoft};
`

export const Backdrop = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`

export const Phone = styled(MobileFrame)`
  position: absolute;
  top: 0;
  inset-inline-start: 22%;
  width: 60%;
  margin: 0;
  transform: rotate(-4deg);
  transform-origin: center 35%;
`

export const WatchPage = styled.div`
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  height: 100%;
  background: ${palette.white};
  color: ${palette.extended.ink};

  &::after {
    content: '';
    position: absolute;
    width: 25%;
    height: 1.5cqw;
    bottom: 3cqw;
    left: 37.5%;
    background: currentColor;
    border-radius: ${theme.radius.pill};
  }
`

export const Status = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4cqw 6cqw 0;
  font-size: 5.5cqw;
  font-weight: ${theme.typography.fontWeight.semibold};
`

export const Battery = styled.span`
  width: 9cqw;
  height: 4.6cqw;
  border: 1px solid currentColor;
  border-radius: 1.2cqw;
  background: linear-gradient(to right, currentColor 75%, transparent 75%);
`

export const AppBar = styled.div`
  display: flex;
  align-items: center;
  gap: 2cqw;
  padding: 4cqw 5cqw;
  font-size: 8cqw;
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1;
`

export const AppMark = styled.span`
  display: grid;
  place-items: center;
  width: 12cqw;
  height: 8cqw;
  border-radius: 2cqw;
  background: ${red};
  color: ${palette.white};

  > svg {
    width: 7cqw;
    height: 7cqw;
  }
`

export const Video = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  background: ${palette.neutral[900]};

  > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 1.5cqw;
    background: linear-gradient(
      to right,
      ${red} 54%,
      ${palette.neutral[400]} 54%
    );
  }
`

export const Details = styled.div`
  display: grid;
  gap: 5cqw;
  padding: 6cqw 5cqw;
`

export const VideoTitle = styled.h3`
  margin: 0;
  font-size: 8cqw;
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1.2;
`

export const Channel = styled.div`
  display: flex;
  align-items: center;
  gap: 3cqw;
  font-size: 6cqw;
  font-weight: ${theme.typography.fontWeight.semibold};

  > img {
    width: 13cqw;
    aspect-ratio: 1;
    border-radius: ${theme.radius.circle};
  }
`

export const Actions = styled.div`
  display: flex;
  gap: 3cqw;
  font-size: 5cqw;
  font-weight: ${theme.typography.fontWeight.semibold};

  > span {
    border-radius: ${theme.radius.pill};
    background: ${palette.neutral[200]};
    padding: 2cqw 5cqw;
  }
`

export const Comment = styled.div`
  display: grid;
  gap: 1cqw;
  padding: 4cqw 5cqw;
  border-radius: 4cqw;
  background: ${palette.neutral[200]};
  font-size: 5.5cqw;
  line-height: 1.5;
`

export const SavedHeading = styled.h3`
  margin: 0;
  padding: 6cqw 6cqw 4cqw;
  font-size: 9cqw;
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1.15;
`

export const SavedVideos = styled.ul`
  display: grid;
  gap: 6cqw;
  margin: 0;
  padding: 0 6cqw 8cqw;
  list-style: none;
`

export const SavedVideo = styled.li`
  display: grid;
  gap: 2cqw;
  font-size: 7cqw;
  line-height: 1.2;
`

export const ClipPoster = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 4cqw;

  > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const ClipPlay = styled.span`
  position: absolute;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  width: 15cqw;
  aspect-ratio: 1;
  border-radius: ${theme.radius.circle};
  background: ${palette.extended.ink};
  color: ${palette.white};

  > svg {
    width: 9cqw;
    height: 9cqw;
  }
`

export const Duration = styled.span`
  position: absolute;
  bottom: 2cqw;
  right: 2cqw;
  padding: 1cqw 2cqw;
  border-radius: 1.5cqw;
  background: ${palette.extended.ink};
  color: ${palette.white};
  font-size: 5.5cqw;
  font-weight: ${theme.typography.fontWeight.semibold};
`
