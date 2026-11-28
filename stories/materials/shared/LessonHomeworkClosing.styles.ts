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
