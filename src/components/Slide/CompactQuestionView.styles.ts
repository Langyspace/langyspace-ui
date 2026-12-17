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

// A dialogue can scroll without resizing the title, controls or question selector.
const pairedDialogue = '[data-reference-panel] > [data-learning-dialogue]'
export const gapDialogue =
  '[data-slide-native-scroll] > [data-learning-dialogue]:only-child [data-dialogue-gap]'
export const compactDialogue = `[data-question-view] > ${pairedDialogue}, ${gapDialogue}`
export const scrollableDialoguePanel = css`
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  padding: ${theme.spacing[1]};
`

// A shared grid row keeps the switch in place when the two panels differ in height.
const pairedLayout = `:is(:has([data-inline-video]), [data-listens] > *, :has(> ${pairedDialogue}))`

/** Keep both panels mounted for media, form values and revealed answers. */
export const compactQuestionPanels = css`
  @container (max-width: ${theme.breakpoints.sm}) {
    [data-slide-fit] &[data-question-view] {
      grid-template-columns: minmax(0, 1fr);
      align-items: start;
      align-content: start;
      gap: ${theme.spacing[3]};
      &${pairedLayout} {
        > [data-reference-panel],
        > [data-question-panel] {
          grid-area: 2 / 1;
          align-self: start;
        }
      }
      &:has(> ${pairedDialogue}) {
        grid-template-rows: auto minmax(0, 1fr);
        > [data-reference-panel],
        > [data-question-panel] {
          align-self: stretch;
          ${scrollableDialoguePanel}
        }
      }
      > ${Switch} {
        display: inline-flex;
        justify-self: center;
      }
    }
    [data-slide-fit]
      &[data-question-view]
      > [data-question-panel]
      > [data-section-label] {
      display: none;
    }
    [data-slide-fit] &[data-question-view='reference'] > [data-question-panel],
    [data-slide-fit]
      &[data-question-view='questions']
      > [data-reference-panel] {
      visibility: hidden;
      pointer-events: none;
    }
    [data-slide-fit]
      &:not(${pairedLayout})[data-question-view='reference']
      > [data-question-panel],
    [data-slide-fit]
      &:not(${pairedLayout})[data-question-view='questions']
      > [data-reference-panel] {
      display: none;
    }
  }
`
