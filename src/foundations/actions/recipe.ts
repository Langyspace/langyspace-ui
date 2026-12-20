import { css } from 'styled-components'
import type { ExecutionContext } from 'styled-components'
import type { ActionRecipeStyleProps, ActionSize } from './types'
import { theme as defaultTheme } from '../theme/theme'
import { resolveButtonsTheme, resolveTheme } from '../theme/resolveTheme'

export const actionSizeHeights = {
  sm: defaultTheme.sizes.control.sm,
  md: defaultTheme.sizes.control.md,
  lg: defaultTheme.sizes.control.lg,
} satisfies Record<ActionSize, string>

const sizeStyles = (context: ExecutionContext & ActionRecipeStyleProps) => {
  const { $size, $density } = context
  const size = resolveButtonsTheme(context).sizes[$size]
  const compact = $density === 'compact'
  const { spacing, typography } = resolveTheme(context)
  const inset =
    compact && $size === 'md'
      ? (spacing?.[4] ?? defaultTheme.spacing[4])
      : compact && $size === 'lg'
        ? (spacing?.[5] ?? defaultTheme.spacing[5])
        : size.paddingX
  return css`
    min-height: ${size.minHeight};
    padding: ${size.paddingY} ${inset};
    gap: ${size.gap};
    font-size: ${compact && $size === 'md' ? (typography?.fontSize.sm ?? defaultTheme.typography.fontSize.sm) : size.fontSize};
  `
}

function variantStyles(context: ExecutionContext & ActionRecipeStyleProps) {
  const variant = context.$variant
  const buttons = resolveButtonsTheme(context)
  const { colors, semantic, shadows } = resolveTheme(context)
  const white = colors?.palette.white ?? defaultTheme.colors.palette.white
  if (variant === 'danger' || variant === 'success') {
    const danger = variant === 'danger'
    const color = danger
      ? (colors?.feedback.danger ?? defaultTheme.colors.feedback.danger)
      : (semantic?.status.success.foreground ??
        defaultTheme.semantic.status.success.foreground)
    const active = danger
      ? (semantic?.status.danger.foreground ??
        defaultTheme.semantic.status.danger.foreground)
      : (semantic?.foreground.successStrong ??
        defaultTheme.semantic.foreground.successStrong)
    return css`
      border-color: ${color};
      color: ${white};
      background-color: ${color};
      box-shadow: none;
      &:hover:not(:disabled):not([aria-disabled='true']) {
        border-color: ${active};
        background-color: ${active};
        box-shadow: ${shadows?.sm ?? defaultTheme.shadows.sm};
      }
      &:active:not(:disabled):not([aria-disabled='true']) {
        border-color: ${active};
        background-color: ${active};
      }
    `
  }
  if (variant === 'inverse') {
    const ink =
      colors?.palette.neutral[900] ?? defaultTheme.colors.palette.neutral[900]
    const pressed =
      colors?.palette.neutral[200] ?? defaultTheme.colors.palette.neutral[200]
    return css`
      border-color: transparent;
      color: ${white};
      background-color: transparent;
      box-shadow: none;
      &:hover:not(:disabled):not([aria-disabled='true']) {
        border-color: ${white};
        color: ${ink};
        background-color: ${white};
      }
      &:active:not(:disabled):not([aria-disabled='true']) {
        border-color: ${pressed};
        color: ${ink};
        background-color: ${pressed};
      }
    `
  }
  if (variant === 'tertiary') {
    const { tertiary } = buttons
    return css`
      border-color: transparent;
      color: ${tertiary.color};
      background-color: ${tertiary.background};
      box-shadow: none;
      &:hover:not(:disabled):not([aria-disabled='true']) {
        background-color: ${tertiary.backgroundHover};
      }
      &:active:not(:disabled):not([aria-disabled='true']) {
        background-color: ${tertiary.backgroundActive};
      }
    `
  }
  const value = buttons[variant]
  const secondary = variant === 'secondary'
  return css`
    border: ${value.border};
    border-color: ${value.borderColor};
    color: ${value.color};
    background-color: ${value.background};
    box-shadow: ${value.shadow};
    &:hover:not(:disabled):not([aria-disabled='true']) {
      ${
        secondary &&
        css`
          color: ${buttons.secondary.colorHover};
        `
      }
      border-color: ${secondary ? buttons.secondary.borderColorHover : value.backgroundHover};
      box-shadow: ${value.shadowHover};
      background-color: ${value.backgroundHover};
    }
    &:active:not(:disabled):not([aria-disabled='true']) {
      background-color: ${value.backgroundActive};
    }
  `
}

export const actionStates = css`
  &:disabled {
    opacity: ${(context) => resolveButtonsTheme(context).base.disabledOpacity};
    cursor: default;
  }
  &[data-loading='true'] {
    opacity: 1;
    cursor: wait;
  }
`

export const actionRecipe = css<ActionRecipeStyleProps>`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  border-style: solid;
  border-width: 1px;
  border-radius: ${(context) => (context.$shape === 'pill' ? (resolveTheme(context).radius?.pill ?? defaultTheme.radius.pill) : (resolveTheme(context).radius?.xl ?? defaultTheme.radius.xl))};
  appearance: none;
  font: inherit;
  && {
    font-family: ${(context) => resolveTheme(context).typography?.fontFamily.heading ?? defaultTheme.typography.fontFamily.heading};
  }
  font-weight: ${(context) => resolveButtonsTheme(context).base.fontWeight};
  line-height: ${(context) => resolveButtonsTheme(context).base.lineHeight};
  overflow-wrap: anywhere;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition-delay: 0s;
  transition-property:
    background-color, border-color, box-shadow, color, transform;
  transition-duration: ${(context) => resolveTheme(context).transitions?.duration.fast ?? defaultTheme.transitions.duration.fast};
  transition-timing-function: ${(context) => resolveTheme(context).transitions?.easing.standard ?? defaultTheme.transitions.easing.standard};

  ${({ $fullWidth }) => $fullWidth && 'width:100%;'}
  ${sizeStyles}
  ${variantStyles}

  &:hover:not(:disabled):not([aria-disabled='true']) {
    transform: ${(context) => resolveButtonsTheme(context).base.hoverTransform};
  }
  &:active:not(:disabled):not([aria-disabled='true']) {
    transform: ${(context) => resolveButtonsTheme(context).base.activeTransform};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${(context) => resolveTheme(context).shadows?.focusHalo ?? defaultTheme.shadows.focusHalo};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover:not(:disabled):not([aria-disabled='true']) {
      transform: none;
    }
  }
`
