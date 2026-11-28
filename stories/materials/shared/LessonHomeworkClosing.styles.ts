import { styled } from 'styled-components'
import { PromptList } from '../../../src/components/Exercise/PromptList.styles'
import { resolveSlideTheme } from '../../../src/foundations/theme/resolveSlideTheme'
import { theme } from '../../../src/foundations/theme/theme'

export const ExposureSteps = styled(PromptList)`
  color: ${(p) => resolveSlideTheme(p).foreground};
`

export const ExposureIllustration = styled.img`
  display: block;
  width: 100%;
  height: auto;
  border-radius: ${theme.radius.xl};
`

export const VideoFrame = styled.figure`
  margin: 0;
  padding-bottom: ${theme.spacing[3]};
  overflow: hidden;
  border: 1px solid ${(p) => resolveSlideTheme(p).border};
  border-radius: ${theme.radius.xl};
  background: ${theme.simulations.canvas};
  color: ${theme.simulations.foreground};

  > img {
    border-radius: 0;
  }

  &::after {
    content: '';
    display: block;
    height: ${theme.spacing[1]};
    margin: ${theme.spacing[2]} ${theme.spacing[4]} 0;
    border-radius: ${theme.radius.pill};
    background: linear-gradient(
      to right,
      ${theme.colors.palette.extended.red600} 28%,
      ${theme.simulations.controls} 28%
    );
  }
`

export const VideoMasthead = styled.figcaption`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1;
`

export const YouTubeMark = styled.span`
  display: grid;
  place-items: center;
  width: ${theme.spacing[8]};
  height: ${theme.spacing[5]};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.palette.extended.red600};
  color: ${theme.colors.palette.white};

  > svg {
    width: ${theme.spacing[4]};
    height: ${theme.spacing[4]};
  }
`
