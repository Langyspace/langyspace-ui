export * from '../shared/Lesson.styles'
import { styled } from 'styled-components'
import { theme } from '@langyspace/ui'
import { resolveSlideTheme } from '../../../src/foundations/theme/resolveSlideTheme'
import { SlidePage } from '@langyspace/ui'
export const Page = styled(SlidePage)`
  h2 em {
    color: ${(p) => resolveSlideTheme(p).foreground};
    font-family: ${(p) => resolveSlideTheme(p).accentFontFamily};
    font-weight: ${theme.typography.fontWeight.regular};
  }
`
