import { styled } from 'styled-components'
import { PromptList, resolveSlideTheme } from '@langyspace/ui/materials'

export const ExposureSteps = styled(PromptList)`
  color: ${(p) => resolveSlideTheme(p).foreground};
`
