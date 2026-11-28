import { styled } from 'styled-components'
import { PromptList } from '../../../src/components/Exercise/PromptList.styles'
import { resolveSlideTheme } from '../../../src/foundations/theme/resolveSlideTheme'

export const ExposureSteps = styled(PromptList)`
  color: ${(p) => resolveSlideTheme(p).foreground};
`
