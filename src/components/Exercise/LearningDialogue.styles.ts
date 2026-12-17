import { css, styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { revealContentMotion } from '../../foundations/motion/reveal'
import { resolveTheme } from '../../foundations/theme/resolveTheme'
import { recipe } from './Exercise.shared.styles'
import { Pressable } from '../Pressable'
import { resolveSlideTheme } from '../../foundations/theme/resolveSlideTheme'
import { slideColumnWidth } from '../../foundations/layout/slideColumns'

export const Dialogue = styled.div.withConfig({
  componentId: 'lsui-sc-learning-dialogue',
})<{ $paired?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${(p) => (p.$paired ? theme.spacing[2] : '6px')};
  min-width: 0;
  width: 100%;
  max-width: ${(p) => slideColumnWidth(resolveSlideTheme(p), 1)};
  margin-inline: auto;
  font-family: ${theme.typography.fontFamily.sans};
  @container (max-width: ${theme.breakpoints.md}) {
    gap: ${theme.spacing[2]};
  }
`
export const DialogueLine = styled.div<{
  $side: 'start' | 'end'
  $exchangeStart?: boolean
  $fill?: boolean
  $turn?: number
  $continuesOnOtherSide?: boolean
}>`
  ${(p) =>
    p.$turn &&
    css`
      --turn-row: ${p.$turn};
      --portrait-column: ${p.$side === 'start' ? 1 : 3};
      --compact-bubble-start: ${p.$side === 'start' ? 2 : 1};
      --portrait-rows: ${p.$continuesOnOtherSide ? 2 : 1};
      --bubble-align: ${p.$fill ? 'stretch' : p.$side};
      --bubble-limit: ${p.$fill ? '100%' : `calc(100% - ${theme.spacing[6]})`};
    `}
  margin-block-start: ${(p) => (p.$exchangeStart ? theme.spacing[4] : undefined)};
  display: flex;
  flex-direction: ${(p) => (p.$side === 'start' ? 'row' : 'row-reverse')};
  align-items: flex-start;
  justify-content: flex-start;
  gap: ${theme.spacing[3]};
  min-width: 0;
  width: ${(p) => (p.$fill ? '100%' : undefined)};
  max-width: 88%;
  align-self: ${(p) => (p.$side === 'start' ? 'flex-start' : 'flex-end')};
  @container (max-width: ${theme.breakpoints.md}) {
    max-width: 94%;
    gap: ${theme.spacing[2]};
  }
`
export const Speech = styled.div<{
  $playing: boolean
  $side: 'start' | 'end'
  $completed: boolean
  $hasAudio: boolean
  $compact?: boolean
  $inlineGuidance?: boolean
  $fill?: boolean
}>`
  display: grid;
  flex: ${(p) => (p.$fill ? '1 1 0%' : undefined)};
  grid-template-columns:
    minmax(0, 1fr)
    ${(p) => (p.$hasAudio ? 'auto' : '')} ${(p) => (p.$inlineGuidance ? 'auto' : '')};
  align-items: start;
  column-gap: ${theme.spacing[2]};
  row-gap: ${theme.spacing[1]};
  max-width: 100%;
  min-width: 0;
  --dialogue-audio-height: ${(p) => resolveTheme(p).sizes?.control.sm ?? theme.sizes.control.sm};
  --dialogue-text-padding: ${(p) => (p.$compact ? theme.spacing[1] : theme.spacing[3])};
  /* A single line and its padding still enclose the full audio hit target. */
  padding-block: max(
    var(--dialogue-text-padding),
    calc((var(--dialogue-audio-height) - 1lh) / 2)
  );
  padding-inline: ${(p) => (p.$compact ? theme.spacing[3] : theme.spacing[4])}
    ${(p) => (p.$compact ? theme.spacing[2] : theme.spacing[4])};
  border: 0;
  box-shadow: inset 0 0 0 1px ${(p) => recipe(p).border};
  border-radius: ${(p) => (p.$side === 'start' ? '6px 20px 20px 20px' : '20px 6px 20px 20px')};
  background: ${(p) => (p.$completed ? (resolveTheme(p).semantic?.status.success.background ?? theme.semantic.status.success.background) : p.$side === 'start' ? recipe(p).surface : `color-mix(in srgb, ${recipe(p).indicator} 12%, ${recipe(p).surface})`)};
  outline: ${(p) => (p.$playing ? `2px solid ${recipe(p).accent}` : 'none')};
  color: ${(p) => recipe(p).foreground};
  font-size: ${(p) => (p.$compact ? `clamp(${theme.typography.fontSize.md}, 2.6cqh, 1.0625rem)` : '1.0625rem')};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: 1.4;
  @container (max-width: ${theme.breakpoints.md}) {
    --dialogue-text-padding: ${(p) => (p.$compact ? theme.spacing[1] : theme.spacing[2])};
    padding-inline: ${theme.spacing[3]}
      ${(p) => (p.$compact ? theme.spacing[2] : theme.spacing[3])};
    font-size: ${theme.typography.fontSize.md};
  }
  > button {
    grid-column: 2;
    grid-row: 1;
    align-self: center;
    /* The audio target uses the bubble's padding without making the text row taller. */
    margin-block: calc(var(--dialogue-audio-height) / -2);
  }
`
export const Message = styled.div`
  grid-column: 1;
  grid-row: 1;
  display: flex;
  align-items: center;
  align-self: center;
  min-width: 0;
  overflow-wrap: anywhere;
  > * {
    flex: 1;
    min-width: 0;
  }
`
const textAction = css`
  border: 0;
  background: transparent;
  padding: 0;
  color: inherit;
  text-align: left;
  font: inherit;
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid ${(p) => recipe(p).accent};
    outline-offset: 3px;
  }
`
export const Translate = styled(Pressable)`
  ${textAction}
`
export const RichTranslate = styled.div`
  position: relative;
  isolation: isolate;
  > ${Translate} {
    position: absolute;
    inset: 0;
  }
  /* Keep the native action behind the prose and its independent controls. */
  > div {
    position: relative;
    pointer-events: none;
    :is(
      a[href],
      button,
      input,
      select,
      textarea,
      label,
      summary,
      [role='button'],
      [tabindex],
      [contenteditable]:not([contenteditable='false'])
    ) {
      pointer-events: auto;
    }
  }
`
export const Translation = styled.div`
  [data-measuring-answers] &[hidden] {
    display: block;
    visibility: hidden;
  }
  ${revealContentMotion}
  grid-column: 1;
  grid-row: 2;
  min-width: 0;
  contain: inline-size;
  font-size: ${theme.typography.fontSize.sm};
  color: ${(p) => recipe(p).muted};
`

export const DialogueSection = styled.div`
  display: grid;
  gap: ${theme.spacing[3]};
  min-width: 0;
  width: 100%;
  max-width: ${(p) => slideColumnWidth(resolveSlideTheme(p), 1)};
  margin-inline: auto;
`
export const GuidedText = styled.div`
  display: grid;
  min-width: 0;
`
export const GuidedLayer = styled.span<{
  $visible: boolean
  $collapseHidden?: boolean
}>`
  display: ${(p) => (!p.$visible && p.$collapseHidden ? 'none' : undefined)};
  grid-area: 1 / 1;
  align-self: center;
  min-width: 0;
  visibility: ${(p) => (p.$visible ? 'visible' : 'hidden')};
  pointer-events: ${(p) => (p.$visible ? 'auto' : 'none')};
  [data-measuring-answers] & {
    display: block;
  }
  /* The first layer is the initial cue; only hints and answers enter on reveal. */
  &:not(:first-child) {
    ${(p) => p.$visible && revealContentMotion}
  }
`

export const LineControls = styled.div<{ $afterAudio: boolean }>`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  grid-column: ${(p) => (p.$afterAudio ? 3 : 2)};
  grid-row: 1;
  align-self: center;
  min-width: 0;
`

/** Kept outside the message flow; fills the remaining paired-column space. */
export const FooterAction = styled.div`
  display: flex;
  justify-content: center;
  margin-block-start: auto;
  padding-block-start: ${theme.spacing[3]};
  min-width: 0;
`

// Keep the two portrait gutters clear. A name can occupy the next turn's
// unused gutter without adding its height to the gap between speech bubbles.
export const AlternatingDialogue = styled(Dialogue)<{ $turnCount: number }>`
  display: grid;
  grid-template-columns: fit-content(22%) minmax(0, 1fr) fit-content(22%);
  /* Keep turns content-sized; only the optional support row takes spare height. */
  grid-template-rows: repeat(${(p) => p.$turnCount}, max-content);
  grid-auto-rows: 1fr;
  column-gap: ${theme.spacing[3]};
  > ${DialogueLine} {
    display: contents;
    > :first-child {
      grid-column: var(--portrait-column);
      grid-row: var(--turn-row) / span var(--portrait-rows);
      align-self: start;
      justify-self: center;
      min-width: 0;
      max-width: 100%;
    }
    > ${Speech} {
      grid-column: 2;
      grid-row: var(--turn-row);
      justify-self: var(--bubble-align);
      align-self: start;
      max-width: var(--bubble-limit);
    }
  }
  > ${FooterAction} {
    grid-column: 1 / -1;
  }
  @container (max-width: ${theme.breakpoints.md}) {
    column-gap: ${theme.spacing[2]};
    > ${DialogueLine} > ${Speech} {
      max-width: 100%;
    }
  }
  @container (max-width: ${theme.breakpoints.phonePreview}) {
    grid-template-columns: fit-content(45%) minmax(0, 1fr) fit-content(45%);
    column-gap: ${theme.spacing[1]};
    > ${DialogueLine} {
      > :first-child {
        grid-row: var(--turn-row);
      }
      > ${Speech} {
        grid-column: var(--compact-bubble-start) / span 2;
        padding-inline: ${theme.spacing[1]};
      }
    }
  }
`
