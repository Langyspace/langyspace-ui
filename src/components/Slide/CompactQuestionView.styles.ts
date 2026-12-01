import { css, styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { resolveSlideTheme } from '../../foundations/theme/resolveSlideTheme'
import { SegmentedControl } from '../SegmentedControl/SegmentedControl'

export const Switch = styled(SegmentedControl<'reference' | 'questions'>)`
  display: none;
  width: fit-content;
  border: 1px solid ${(p) => resolveSlideTheme(p).border};
  background: ${(p) => resolveSlideTheme(p).surface};
  button {
    color: ${(p) => resolveSlideTheme(p).foreground};
  }
  button[aria-pressed='true'] {
    background: ${(p) => resolveSlideTheme(p).foreground};
    color: ${(p) => resolveSlideTheme(p).canvas};
  }
`

/** Keep both panels mounted for media, form values and revealed answers. */
export const compactQuestionPanels = css`
  @container (max-width: ${theme.breakpoints.sm}) {
    [data-slide-fit] &[data-question-view] {
      grid-template-columns: minmax(0, 1fr);
      align-items: start;
      align-content: start;
      gap: ${theme.spacing[3]};
      > ${Switch} {
        display: inline-flex;
        justify-self: center;
      }
    }
    [data-slide-fit]
      &[data-question-view='questions']
      > [data-question-panel]
      > [data-section-label],
    [data-slide-fit] &[data-question-view='reference'] > [data-question-panel],
    [data-slide-fit]
      &[data-question-view='questions']
      > [data-reference-panel] {
      display: none;
    }
  }
`
