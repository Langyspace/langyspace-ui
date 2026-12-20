import styled from 'styled-components'
import { theme } from '@langyspace/ui'
import { SlidePage } from '@langyspace/ui'

export const Page = styled(SlidePage)`
  @container (max-width: ${theme.breakpoints.sm}) {
    justify-content: flex-start;
    article p {
      line-height: ${theme.typography.lineHeight.normal};
    }
  }
`
