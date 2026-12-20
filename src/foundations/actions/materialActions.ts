import { css } from 'styled-components'
import { theme } from '../theme/theme'
import { resolveSlideTheme } from '../theme/resolveSlideTheme'
import { resolveTheme } from '../theme/resolveTheme'

// Private action variants for material surfaces. The host owns placement,
// the canonical Button or IconButton owns behavior and the base recipe.

export const groupChoice = css`
  font-family: ${theme.typography.fontFamily.sans};
  color: ${(p) => resolveSlideTheme(p).foreground};
  border-color: ${(p) => resolveSlideTheme(p).border};
  background: ${(p) => resolveSlideTheme(p).canvas};
  [data-preference='negative'] &&,
  [data-preference='negative'] &&:hover:not(:disabled) {
    background: ${theme.semantic.status.danger.background};
    border-color: ${theme.semantic.status.danger.foreground};
    color: ${theme.semantic.status.danger.foreground};
  }
  [data-preference='positive'] &&,
  [data-preference='positive'] &&:hover:not(:disabled) {
    background: ${theme.semantic.status.success.background};
    border-color: ${theme.semantic.status.success.foreground};
    color: ${theme.semantic.status.success.foreground};
  }
  &:disabled {
    opacity: 1;
  }
`

export const inlineAnswer = css<{ $revealed: boolean }>`
  && {
    position: relative;
    min-width: 0;
    width: max-content;
    min-height: ${theme.sizes.control.sm};
    padding: 0 ${theme.spacing[1]};
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    color: ${(p) => (p.$revealed ? (resolveTheme(p).semantic?.status.success.foreground ?? theme.semantic.status.success.foreground) : resolveSlideTheme(p).foreground)};
    font: inherit;
    font-weight: ${theme.typography.fontWeight.bold};
    vertical-align: baseline;
    text-decoration: none;
    white-space: nowrap;
    &::after {
      content: '';
      position: absolute;
      inset-inline: ${theme.spacing[1]};
      bottom: ${theme.spacing[1]};
      height: ${theme.borders.width.medium};
      background: currentColor;
      visibility: ${(p) => (p.$revealed ? 'hidden' : 'visible')};
      pointer-events: none;
    }
    &:hover,
    &:active {
      background: transparent;
      box-shadow: none;
      color: ${(p) => (p.$revealed ? (resolveTheme(p).semantic?.status.success.foreground ?? theme.semantic.status.success.foreground) : resolveSlideTheme(p).foreground)};
      text-decoration: none;
      transform: none;
    }
  }
`

export const wheelTrigger = css`
  border-radius: ${theme.radius.circle};
  width: ${theme.spacing[16]};
  height: ${theme.spacing[16]};
  min-height: ${theme.spacing[16]};
  padding: ${theme.spacing[1]};
  font-size: ${theme.typography.fontSize.sm};
  line-height: ${theme.typography.lineHeight.tight};
  white-space: normal;
  box-shadow:
    0 0 0 ${theme.spacing[1]} ${(p) => resolveSlideTheme(p).canvas},
    0 0 0 calc(${theme.spacing[1]} + 2px) ${(p) => resolveSlideTheme(p).border};
`

export const toolbarToggle = css`
  color: ${(p) => resolveSlideTheme(p).muted};
  background: transparent;
  &[aria-pressed='true'] {
    color: ${(p) => resolveSlideTheme(p).foreground};
  }
`

export const pageControl = css`
  border: 1px solid ${(p) => resolveSlideTheme(p).border};
  background: ${(p) => resolveSlideTheme(p).surface};
  color: ${(p) => resolveSlideTheme(p).foreground};
  &:focus-visible {
    outline: 3px solid ${(p) => resolveSlideTheme(p).accent};
    outline-offset: 2px;
  }
`

export const navigationBack = css`
  white-space: nowrap;
  font-family: ${theme.typography.fontFamily.sans};
  line-height: 1.4;
  height: 36px;
  min-height: 36px;
  padding: 0 14px 0 10px;
  gap: ${theme.spacing[1]};
  border: 1.5px solid ${(p) => resolveSlideTheme(p).border};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  &&:hover:not(:disabled),
  &&:active:not(:disabled) {
    transform: none;
    background: ${(p) => resolveSlideTheme(p).surface};
    border-color: ${(p) => resolveSlideTheme(p).foreground};
  }
  &:focus-visible {
    outline: 3px solid ${(p) => resolveSlideTheme(p).accent};
    outline-offset: 2px;
    box-shadow: none;
  }
  svg {
    width: 18px;
    height: 18px;
  }
  @media (max-width: ${(p) => resolveSlideTheme(p).compactBreakpoint}) {
    height: 32px;
    min-height: 32px;
    padding: 0 ${theme.spacing[3]} 0 ${theme.spacing[2]};
    font-size: 0.8125rem;
  }
`

export const panelAction = css`
  min-height: 32px;
  padding: ${theme.spacing[1]} ${theme.spacing[3]};
  border-width: 1.5px;
  border-color: ${(p) => resolveSlideTheme(p).border};
  color: ${(p) => resolveSlideTheme(p).foreground};
  background: ${(p) => resolveSlideTheme(p).surface};
  font-family: ${theme.typography.fontFamily.sans};
  font-size: 0.8125rem;
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 20px;
  &&:hover:not(:disabled),
  &&:active:not(:disabled) {
    transform: none;
    background: ${(p) => resolveSlideTheme(p).surface};
  }
  &:focus-visible {
    outline: 3px solid ${(p) => resolveSlideTheme(p).accent};
    outline-offset: 4px;
    box-shadow: none;
  }
`

export const multilineChoice = css`
  height: auto;
  justify-content: flex-start;
  min-height: 40px;
  white-space: normal;
  text-align: start;
`
