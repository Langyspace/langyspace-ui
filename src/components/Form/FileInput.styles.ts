import { css, styled } from 'styled-components'
import { fieldControlStyles } from '../../foundations/fields'
import type { FieldControlStyleProps } from '../../foundations/fields'
import { theme } from '../../foundations/theme/theme'
import { resolveTheme } from '../../foundations/theme/resolveTheme'

export const Root = styled.input.withConfig({
  componentId: 'lsui-sc-file-input',
})<FieldControlStyleProps & { $overlay?: boolean }>`
  ${fieldControlStyles}
  min-height: ${theme.sizes.control.lg};
  padding-top: ${theme.spacing[2]};
  padding-bottom: ${theme.spacing[2]};
  ${({ $overlay }) =>
    $overlay &&
    css`
      position: absolute;
      z-index: 1;
      box-sizing: border-box;
      inset: 0;
      height: 100%;
      opacity: 0;
      cursor: pointer;
      &:disabled {
        cursor: default;
      }
    `}
  &::file-selector-button {
    font: inherit;
  }
  &:not(:disabled)::file-selector-button {
    cursor: pointer;
  }
`

export const Dropzone = styled.div.withConfig({
  componentId: 'lsui-sc-file-dropzone',
})<{
  $invalid: boolean
  $disabled: boolean
  $dragging: boolean
}>`
  position: relative;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: ${theme.spacing[3]};
  min-width: 0;
  padding: ${theme.spacing[6]} ${theme.spacing[4]};
  border: 1px dashed
    ${(p) =>
      p.$invalid
        ? (resolveTheme(p).colors?.feedback.danger ??
          theme.colors.feedback.danger)
        : p.$dragging
          ? (resolveTheme(p).semantic?.border.strong ??
            theme.semantic.border.strong)
          : (resolveTheme(p).semantic?.border.default ??
            theme.semantic.border.default)};
  border-radius: ${theme.radius.control};
  background: ${(p) =>
    p.$dragging
      ? (resolveTheme(p).colors?.accent.secondarySoft ??
        theme.colors.accent.secondarySoft)
      : (resolveTheme(p).semantic?.background.surfaceSubtle ??
        theme.semantic.background.surfaceSubtle)};
  color: ${(p) => resolveTheme(p).semantic?.foreground.muted ?? theme.semantic.foreground.muted};
  text-align: center;
  &:hover {
    border-color: ${(p) =>
      !p.$disabled && !p.$invalid
        ? (resolveTheme(p).semantic?.border.strong ??
          theme.semantic.border.strong)
        : undefined};
  }
  &:has(input:focus-visible) {
    box-shadow: ${(p) => resolveTheme(p).shadows?.focusHalo ?? theme.shadows.focusHalo};
    border-color: ${(p) =>
      p.$invalid
        ? (resolveTheme(p).colors?.feedback.danger ??
          theme.colors.feedback.danger)
        : (resolveTheme(p).semantic?.border.strong ??
          theme.semantic.border.strong)};
  }
  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0.6;
    `}
`

export const Description = styled.div`
  display: grid;
  gap: ${theme.spacing[1]};
  max-width: 100%;
  min-width: 0;
  pointer-events: none;
`
export const Title = styled.span<{ $selected: boolean }>`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: ${({ $selected }) => ($selected ? 'nowrap' : 'normal')};
  color: ${(p) =>
    p.$selected
      ? (resolveTheme(p).semantic?.foreground.default ??
        theme.semantic.foreground.default)
      : (resolveTheme(p).semantic?.foreground.muted ??
        theme.semantic.foreground.muted)};
  font-size: ${({ $selected }) => ($selected ? theme.typography.fontSize.sm : theme.typography.fontSize.xs)};
  font-weight: ${({ $selected }) => ($selected ? theme.typography.fontWeight.medium : theme.typography.fontWeight.regular)};
  line-height: ${theme.typography.lineHeight.relaxed};
`
