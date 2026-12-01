import { styled } from 'styled-components'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import {
  Header,
  Heading,
  Instruction,
  Title,
} from '../../../src/components/Slide/SlidePage.styles'
import { readAloudPresentationType } from '../../../src/foundations/layout/presentationMedia'
import { theme } from '../../../src/foundations/theme/theme'

/** Keep the introduction and warm-up media/options on the same centered column. */
export const WarmupPage = styled(SlidePage).attrs({ columns: 1 as const })`
  ${Header} {
    margin-bottom: ${theme.spacing[3]};
  }
`

/** Keep the spoken task and replies readable in a shared desktop presentation. */
export const ReadAloudChoicePage = styled(SlidePage)`
  ${Instruction} {
    color: inherit;
    font-size: ${theme.typography.fontSize.lg};
    line-height: ${theme.typography.lineHeight.snug};
  }
  @container (min-width: ${theme.breakpoints.md}) {
    ${Heading} {
      max-inline-size: min(100%, 64cqw);
    }
    ${Title}, ${Instruction} {
      font-size: ${readAloudPresentationType};
      line-height: 1.12;
    }
  }
  @container (min-width: ${theme.breakpoints.lg}) and (min-height: 40rem) {
    padding-block-end: clamp(2rem, 15cqh, 8rem);
  }
`
