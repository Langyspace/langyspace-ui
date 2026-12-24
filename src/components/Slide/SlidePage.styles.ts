import {
  compactDialogue,
  compactQuestionPanels,
} from './CompactQuestionView.styles'
import { styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { presentationMedia } from '../../foundations/layout/presentationMedia'
import { regularVocabularyMaxWidth } from '../../foundations/layout/vocabularyGrid'
import {
  slideColumnWidth,
  slidePairedTracks,
} from '../../foundations/layout/slideColumns'
import { resolveSlideTheme } from '../../foundations/theme/resolveSlideTheme'
import type { SlidePageProps } from './SlidePage.types'

const recipe = resolveSlideTheme
const questionsDialogue =
  "[data-question-view='questions'] > [data-reference-panel] > [data-learning-dialogue]"
const gapDialogue =
  '[data-slide-native-scroll] > [data-learning-dialogue]:only-child [data-dialogue-gap]'

export const Root = styled.div.withConfig({
  componentId: 'lsui-sc-slide-page',
})<{ $tone: 'default' | 'inverse' }>`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: calc(
      ${(p) => recipe(p).headerHeight} + env(safe-area-inset-top, 0px) +
        ${theme.spacing[2]}
    )
    max(${theme.spacing[8]}, env(safe-area-inset-right, 0px))
    calc(${theme.spacing[8]} + env(safe-area-inset-bottom, 0px))
    max(${theme.spacing[8]}, env(safe-area-inset-left, 0px));
  color: ${(p) => (p.$tone === 'inverse' ? recipe(p).inverseForeground : recipe(p).foreground)};
  background: ${(p) => (p.$tone === 'inverse' ? recipe(p).inverseCanvas : recipe(p).canvas)};
  font-family: ${theme.typography.fontFamily.sans};
  line-height: ${(p) => recipe(p).pageLineHeight};
  @container (max-width: ${(p) => recipe(p).compactBreakpoint}) {
    padding: calc(
        ${(p) => recipe(p).headerHeight} + env(safe-area-inset-top, 0px) +
          ${theme.spacing[2]}
      )
      max(${theme.spacing[4]}, env(safe-area-inset-right, 0px))
      calc(${theme.spacing[4]} + env(safe-area-inset-bottom, 0px))
      max(${theme.spacing[4]}, env(safe-area-inset-left, 0px));
  }
  @container (max-height:${theme.viewportHeights.lg}) {
    padding-block: calc(
        ${(p) => recipe(p).headerHeight} + env(safe-area-inset-top, 0px) +
          ${theme.spacing[1]}
      )
      calc(${theme.spacing[3]} + env(safe-area-inset-bottom, 0px));
  }
  /* The deck reserves the fixed navigation bar outside the fitted content. */
  :where([data-slide-fit]) && {
    padding-block-start: ${theme.spacing[2]};
  }
  @container (width > ${(p) => recipe(p).compactBreakpoint}) {
    [data-slide-fit] &:has([data-inline-video]):has([data-question-panel]) {
      /* The questions end above the deck's floating page controls. */
      padding-block-end: calc(
        ${theme.spacing[16]} + ${theme.spacing[2]} +
          env(safe-area-inset-bottom, 0px)
      );
    }
  }
  @container (max-width: ${theme.breakpoints.sm}) {
    [data-slide-fit] &:has([data-question-view]) {
      justify-content: flex-start;
    }
    [data-slide-fit] &:has([data-question-view] [data-inline-video]) {
      justify-content: center;
    }
    [data-slide-fit]
      &:has(${compactDialogue}, ${questionsDialogue}, ${gapDialogue}) {
      min-height: 0;
      justify-content: center;
      [data-slide-body]:has(> ${gapDialogue}) > [data-slide-native-scroll],
      [data-question-view]:has(
          > [data-reference-panel] > [data-learning-dialogue]
        )
        > :is([data-reference-panel], [data-question-panel]) {
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        padding: ${theme.spacing[1]};
      }
      [data-slide-columns] {
        min-height: 0;
      }
      header {
        flex-shrink: 0;
      }
      [data-slide-body] {
        min-block-size: 0;
        grid-template-rows: minmax(0, 1fr);
      }
    }
  }
`

export const Content = styled.div<{
  $width: NonNullable<SlidePageProps['width']>
  $layout: NonNullable<SlidePageProps['layout']>
  $cover: boolean
  $columns?: SlidePageProps['columns']
}>`
  display: ${(p) => (p.$layout === 'split' ? 'grid' : 'flex')};
  flex-direction: column;
  grid-template-columns: minmax(0, 1fr) minmax(
      0,
      ${(p) => (p.$cover ? '1fr' : '1.875fr')}
    );
  align-items: ${(p) => (p.$layout === 'split' ? 'center' : 'stretch')};
  gap: ${(p) => (p.$layout === 'split' ? `clamp(${theme.spacing[6]}, 4cqw, ${theme.spacing[12]})` : '0')};
  width: 100%;
  min-width: 0;
  max-width: ${(p) => {
    const sizes = recipe(p)
    if (p.$columns) return slideColumnWidth(sizes, p.$columns)
    if (p.$layout === 'split') return sizes.introductionWidth
    if (typeof p.$width === 'object') {
      if ('vocabularyColumns' in p.$width)
        return regularVocabularyMaxWidth(p.$width.vocabularyColumns)
      const ratio = p.$width.mediaAspectRatio
      return Number.isFinite(ratio) && ratio > 0
        ? `min(${sizes.introductionWidth}, calc(${presentationMedia.viewportHeight} * ${ratio}), calc(${presentationMedia.maximumHeight} * ${ratio}))`
        : sizes.wideWidth
    }
    return p.$width === 'expanded'
      ? sizes.introductionWidth
      : p.$width === 'focused'
        ? sizes.focusedWidth
        : p.$width === 'standard'
          ? sizes.standardWidth
          : p.$width === 'reading'
            ? sizes.readingWidth
            : p.$width === 'exercise'
              ? sizes.exerciseWidth
              : p.$width === 'conversation'
                ? sizes.conversationWidth
                : sizes.wideWidth
  }};
  margin-inline: auto;
  > [data-slide-introduction] {
    min-width: 0;
    > header {
      margin-bottom: 0;
    }
  }
  @container (max-width: ${(p) => recipe(p).compactBreakpoint}) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const Lead = styled.div`
  min-width: 0;
  margin-bottom: clamp(${theme.spacing[2]}, 2cqh, ${theme.spacing[5]});
`

export const Cover = styled.img<{ $afterHeading: boolean; $split: boolean }>`
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: ${theme.radius.xl};
  margin-top: ${(p) => (p.$afterHeading && p.$split ? theme.spacing[5] : undefined)};
  margin-bottom: ${(p) => (p.$afterHeading ? '0' : theme.spacing[5])};
`

export const Header = styled.header<{ $lead: boolean; $compact: boolean }>`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${theme.spacing[3]} ${theme.spacing[4]};
  min-width: 0;
  margin-bottom: ${(p) => (p.$lead ? `clamp(${theme.spacing[2]}, 2.2cqh, ${theme.spacing[6]})` : p.$compact ? theme.spacing[6] : `calc(${theme.spacing[6]} + ${theme.spacing[1]})`)};
  @container (max-width: ${(p) => recipe(p).compactBreakpoint}) {
    margin-bottom: ${(p) => (p.$lead ? `clamp(${theme.spacing[2]}, 2.2cqh, ${theme.spacing[6]})` : theme.spacing[5])};
  }
  @container (max-height: ${theme.viewportHeights.lg}) {
    margin-bottom: ${theme.spacing[4]};
  }
`

export const Heading = styled.div`
  flex: 1 1 16rem;
  min-width: 0;
`

export const Eyebrow = styled.div<{ $tone: 'default' | 'inverse' }>`
  margin-bottom: ${theme.spacing[1]};
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  font-family: ${theme.typography.fontFamily.sans};
  line-height: 1.4;
  color: ${(p) => (p.$tone === 'inverse' ? recipe(p).indicator : recipe(p).accent)};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.bold};
  letter-spacing: 0.2em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
  &::before {
    content: '✦';
    font-size: 1em;
    letter-spacing: 0;
  }
  @container (max-width: ${(p) => recipe(p).compactBreakpoint}) {
    margin-bottom: 0;
  }
`

export const Title = styled.h2`
  margin: 0;
  color: inherit;
  font-family: ${(p) => recipe(p).displayFontFamily};
  font-size: clamp(
    ${theme.typography.fontSize['2xl']},
    4.4cqh,
    ${theme.typography.fontSize['4xl']}
  );
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1.15;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
  text-wrap: balance;
  @container (max-width: ${(p) => recipe(p).compactBreakpoint}) {
    font-size: 1.375rem;
  }
  @container (max-height:${theme.viewportHeights.lg}) {
    font-size: 1.625rem;
  }
`

export const Instruction = styled.div<{ $tone: 'default' | 'inverse' }>`
  margin-top: ${theme.spacing[2]};
  color: ${(p) => (p.$tone === 'inverse' ? recipe(p).inverseMuted : recipe(p).muted)};
  font-size: clamp(0.9375rem, 2.2cqh, ${theme.typography.fontSize.lg});
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: 1.4;
  overflow-wrap: anywhere;
  @container (max-width: ${(p) => recipe(p).compactBreakpoint}) {
    margin-top: ${theme.spacing[1]};
    font-size: ${theme.typography.fontSize.sm};
  }
`

export const Tools = styled.div`
  margin-inline-start: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${theme.spacing[2]};
  min-width: 0;
`

export const Body = styled.div<{ $columns?: SlidePageProps['columns'] }>`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$columns ?? 1}, minmax(0, 1fr));
  /* Only the outer exercise reserves the expanded footprint. Its cards still fit their content. */
  min-block-size: var(--slide-answer-space, 0px);
  align-content: start;
  [data-measuring-answers] & {
    min-block-size: 0;
  }
  min-width: 0;
  overflow-wrap: anywhere;
`

/** The exercise owns its internal card/field grid and occupies its declared page span. */
export const Exercise = styled.div`
  grid-column: 1 / -1;
  min-width: 0;
`

/** Dialogue and its comprehension stay together; neither column has an inner scrollbar. */
export const Conversation = styled.div<{
  $alignment: 'start' | 'center' | 'stretch'
}>`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: ${(p) => slidePairedTracks(recipe(p))};
  gap: ${theme.spacing[8]};
  align-items: ${(p) => p.$alignment};
  min-width: 0;
  @container (width > ${theme.breakpoints.md}) {
    &:has([data-inline-video]) {
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    }
  }
  @container (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${theme.spacing[5]};
  }
  ${compactQuestionPanels}
`
export const ConversationText = styled.div`
  min-width: 0;
`
export const Questions = styled.aside`
  min-width: 0;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
  > :last-child {
    flex: 1;
  }
  font-family: ${theme.typography.fontFamily.sans};
`
export const QuestionsTitle = styled(Eyebrow).attrs({
  as: 'h3',
  $tone: 'default' as const,
})`
  margin: 0;
  && {
    color: ${(p) => recipe(p).accent};
  }
`

export const QuestionsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing[2]};
  min-width: 0;
`
export const QuestionsPager = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  flex-shrink: 0;
`
export const QuestionsStep = styled.span`
  min-width: 2.5ch;
  color: ${(p) => recipe(p).muted};
  font-size: ${theme.typography.fontSize.sm};
  font-variant-numeric: tabular-nums;
  text-align: center;
`
export const QuestionsTrack = styled.div`
  display: grid;
  min-width: 0;
  touch-action: pan-y;
`
export const QuestionsSide = styled.div<{ $active: boolean }>`
  grid-area: 1 / 1;
  min-width: 0;
  visibility: ${(p) => (p.$active ? 'visible' : 'hidden')};
`
