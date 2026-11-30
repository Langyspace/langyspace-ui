import styled from 'styled-components'
import { theme } from '../../../src/foundations/theme/theme'
import { SlidePage } from '../../../src/components/Slide/SlidePage'

export const Page = styled(SlidePage)`
  @container (max-width: ${theme.breakpoints.sm}) {
    justify-content: flex-start;
    article p {
      line-height: ${theme.typography.lineHeight.normal};
    }
  }
`
