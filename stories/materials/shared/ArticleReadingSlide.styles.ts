import styled from 'styled-components'
import { theme } from '../../../src/foundations/theme/theme'
import { SlidePage } from '../../../src/components/Slide/SlidePage'

export const Page = styled(SlidePage)`
  @container (max-width: ${theme.breakpoints.sm}) {
    justify-content: flex-start;
    article p {
      line-height: ${theme.typography.lineHeight.normal};
    }
    &[data-reading-section='text'] [data-guided-conversation] > aside {
      display: none;
    }
    &[data-reading-section='questions'] article,
    &[data-reading-section='questions']
      [data-guided-conversation]
      > aside
      > h3 {
      display: none;
    }
    &[data-reading-section='questions'] [data-reading-switch] {
      margin-block-end: 0;
    }
  }
`

export const Switch = styled.div`
  display: none;
  @container (max-width: ${theme.breakpoints.sm}) {
    display: flex;
    margin-block-end: ${theme.spacing[3]};
  }
`
