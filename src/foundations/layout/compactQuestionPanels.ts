import { css } from 'styled-components'
import { theme } from '../theme/theme'

// A recorded conversation can scroll in its own pane while the lesson controls stay visible.
export const compactDialogue =
  "[data-question-view='reference'] > [data-reference-panel] > [data-learning-dialogue]"

/** Keep both panels mounted for media, form values and revealed answers. */
export const compactQuestionPanels = css`
  @container (max-width: ${theme.breakpoints.sm}) {
    [data-slide-fit] &[data-question-view] {
      grid-template-columns: minmax(0, 1fr);
      align-items: start;
      align-content: start;
      gap: ${theme.spacing[3]};
      &[data-question-view='reference']:has(
          > [data-reference-panel] > [data-learning-dialogue]
        ) {
        grid-template-rows: auto minmax(0, 1fr);
        > [data-reference-panel] {
          align-self: stretch;
          min-height: 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-width: thin;
          padding: ${theme.spacing[1]};
        }
      }
      > [data-compact-question-switch] {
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
