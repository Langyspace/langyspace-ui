import { compactQuestionPanels } from '../Slide/questionPanels'
import { css, styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { resolveTheme } from '../../foundations/theme/resolveTheme'
import { resolveSlideTheme } from '../../foundations/theme/resolveSlideTheme'
import { Pressable } from '../Pressable'
import * as Common from './Material.shared.styles'
import type {
  RolePlayExerciseProps,
  RolePlayStepStyleProps,
} from './RolePlayExercise.types'

type ThemeProps = Parameters<typeof resolveTheme>[0]
const splitTracks = css`
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
`
export const Root = styled(Common.Columns).withConfig({
  componentId: 'lsui-sc-role-play-exercise',
})<{ $layout?: RolePlayExerciseProps['layout'] }>`
  font-family: ${theme.typography.fontFamily.sans};
  color: ${(p) => Common.recipe(p).foreground};
  ${(p) =>
    p.$layout === 'split'
      ? splitTracks
      : p.$layout === 'stacked'
        ? css`
            grid-template-columns: minmax(0, 1fr);
          `
        : null}
  @media (max-width: ${theme.breakpoints.md}) {
    ${(p) => (p.$layout === 'split' ? splitTracks : null)}
  }
  ${compactQuestionPanels}
`
export const Scene = styled(Common.Surface)<{
  $plain?: boolean
  $compact?: boolean
  $imageFit: 'contain' | 'cover'
}>`
  ${(p) =>
    p.$compact
      ? css`
          padding: ${theme.spacing[3]};
          gap: ${theme.spacing[2]};
        `
      : undefined}
  ${(p) =>
    p.$plain
      ? css`
          padding: 0;
          border: 0;
          background: transparent;
        `
      : undefined}
  > img {
    width: 100%;
    max-height: ${(p) => (p.$compact ? 'clamp(8rem, 24cqh, 12rem)' : '300px')};
    object-fit: ${(p) => p.$imageFit};
    border-radius: ${theme.radius.xl};
  }
  > p {
    font-size: ${theme.typography.fontSize.lg};
    margin: 0;
  }
`
const successTone = (p: ThemeProps) =>
  resolveTheme(p).semantic?.status.success ?? theme.semantic.status.success

/** The next step stands out, then the finished ones; the others stay quiet. */
const stepColor = (
  p: ThemeProps & Pick<RolePlayStepStyleProps, '$current' | '$done'>,
  quiet: 'border' | 'muted',
) => {
  if (p.$current) return resolveSlideTheme(p).indicator
  return p.$done ? successTone(p).foreground : resolveSlideTheme(p)[quiet]
}

export const Step = styled(Pressable)<RolePlayStepStyleProps>`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  border: 1.5px solid
    ${(p) => (p.$done ? successTone(p).foreground : Common.recipe(p).border)};
  border-radius: ${theme.radius.xl};
  padding: ${(p) => (p.$compact ? theme.spacing[2] : theme.spacing[3])}
    ${theme.spacing[4]};
  background: ${(p) => (p.$done ? successTone(p).background : Common.recipe(p).surface)};
  color: ${(p) => (p.$done ? successTone(p).foreground : Common.recipe(p).foreground)};
  font: inherit;
  font-size: ${(p) => (p.$compact ? theme.typography.fontSize.sm : 'inherit')};
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  min-height: 48px;
  &:focus-visible {
    outline: 3px solid ${(p) => Common.recipe(p).accent};
    outline-offset: 3px;
  }
  ${(p) =>
    p.$tracker
      ? css`
          min-height: 44px;
          padding: ${theme.spacing[2]} ${theme.spacing[3]};
          border-radius: ${(p) => resolveSlideTheme(p).panelRadius};
          font-weight: ${theme.typography.fontWeight.semibold};
          border-color: ${stepColor(p, 'border')};
          > span:first-child {
            width: ${theme.spacing[6]};
            height: ${theme.spacing[6]};
            border: 2px solid ${stepColor(p, 'border')};
            border-radius: ${theme.radius.sm};
            background: transparent;
            color: ${stepColor(p, 'muted')};
          }
        `
      : undefined}
`
export const TrackerHeader = styled(Common.Row)`
  > p:first-child {
    flex: 1;
  }
  > [role='status'] {
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${(p) => resolveSlideTheme(p).foreground};
  }
`

export const Instructions = styled.ol`
  display: grid;
  gap: ${theme.spacing[4]};
  list-style: none;
  margin: 0;
  padding: 0;
  li {
    display: flex;
    align-items: center;
    gap: ${theme.spacing[3]};
    font-weight: ${theme.typography.fontWeight.semibold};
  }
`
