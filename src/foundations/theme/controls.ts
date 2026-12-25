import { colors, palette, semantic } from './colors'
import {
  breakpoints,
  radius,
  sizes,
  spacing,
  transitions,
  typography,
} from './scales'
import { shadows } from './surfaces'

export const buttons = {
  base: {
    borderRadius: radius.pill,
    fontWeight: typography.fontWeight.semibold,
    lineHeight: typography.lineHeight.snug,
    transition: transitions.property.interactive,
    focusShadow: shadows.focus,
    disabledOpacity: 0.48,
    hoverTransform: 'translateY(-1px)',
    activeTransform: 'translateY(0)',
  },
  sizes: {
    sm: {
      minHeight: sizes.control.sm,
      paddingX: spacing[3],
      paddingY: '0px',
      gap: spacing[2],
      fontSize: typography.fontSize.sm,
      borderRadius: radius.pill,
    },
    md: {
      minHeight: sizes.control.md,
      paddingX: spacing[5],
      paddingY: '0px',
      gap: spacing[2],
      fontSize: typography.fontSize.md,
      borderRadius: radius.pill,
    },
    lg: {
      minHeight: sizes.control.lg,
      paddingX: spacing[6],
      paddingY: '0px',
      gap: spacing[3],
      fontSize: typography.fontSize.md,
      borderRadius: radius.pill,
    },
  },
  primary: {
    background: colors.action.primary,
    backgroundHover: colors.action.primaryHover,
    backgroundActive: colors.action.primaryActive,
    color: colors.action.primaryText,
    borderColor: colors.action.primaryBorder,
    border: `1px solid ${colors.action.primaryBorder}`,
    shadow: shadows.none,
    shadowHover: shadows.sm,
  },
  brand: {
    background: semantic.foreground.brand,
    backgroundHover: semantic.foreground.brandHover,
    backgroundActive: semantic.foreground.brandHover,
    color: semantic.foreground.inverse,
    borderColor: semantic.border.brand,
    border: `1px solid ${semantic.border.brand}`,
    shadow: shadows.none,
    shadowHover: shadows.sm,
  },
  secondary: {
    background: colors.action.secondary,
    backgroundHover: colors.action.secondaryHover,
    backgroundActive: colors.action.secondaryActive,
    color: colors.action.secondaryText,
    borderColor: colors.action.secondaryBorder,
    borderColorHover: palette.neutral[500],
    colorHover: colors.action.secondaryText,
    border: `1px solid ${colors.action.secondaryBorder}`,
    shadow: shadows.none,
    shadowHover: shadows.xs,
  },
  danger: {
    background: semantic.border.danger,
    backgroundHover: semantic.status.danger.foreground,
    backgroundActive: semantic.status.danger.foreground,
    color: semantic.foreground.inverse,
    borderColor: semantic.border.danger,
    border: `1px solid ${semantic.border.danger}`,
    shadow: shadows.none,
    shadowHover: shadows.sm,
  },
  tertiary: {
    background: 'transparent',
    backgroundHover: palette.neutral[100],
    backgroundActive: palette.neutral[200],
    color: palette.neutral[900],
    border: '1px solid transparent',
    shadow: shadows.none,
  },
  ghost: {
    background: 'transparent',
    backgroundHover: semantic.background.muted,
    backgroundActive: palette.neutral[200],
    color: semantic.foreground.default,
    borderColor: 'transparent',
    border: '1px solid transparent',
    shadow: shadows.none,
    shadowHover: shadows.none,
  },
  highlight: {
    background: colors.action.highlight,
    backgroundHover: colors.action.highlightHover,
    backgroundActive: colors.action.highlightHover,
    color: colors.action.highlightText,
    borderColor: colors.action.highlightBorder,
    border: `1px solid ${colors.action.highlightBorder}`,
    shadow: shadows.none,
    shadowHover: shadows.accent,
  },
} as const

export const chips = {
  pink: {
    background: palette.accent.pinkSoft,
    color: palette.accent.pink,
  },
  green: {
    background: palette.feedback.successSoft,
    color: palette.feedback.success,
  },
  amber: {
    background: palette.feedback.warningSoft,
    color: palette.feedback.warning,
  },
  grey: {
    background: palette.neutral[200],
    color: palette.neutral[600],
  },
  ink: {
    background: palette.neutral[900],
    color: palette.white,
  },
} as const

export const dialog = {
  widths: { sm: '24rem', md: '31rem', lg: '42.5rem' },
  mobileBreakpoint: breakpoints.sm,
  backdrop: {
    padding: spacing[5],
    background: semantic.background.overlay,
    filter: 'blur(2px)',
  },
  panel: {
    background: colors.palette.white,
    color: 'inherit',
    border: `1px solid ${semantic.border.default}`,
    radius: radius.card,
    mobileRadius: `${radius.card} ${radius.card} 0 0`,
    shadow: shadows.floating,
    maxHeight: 'calc(100dvh - 2.5rem)',
    mobileMaxHeight: `calc(100dvh - ${spacing[4]})`,
    fontFamily: 'inherit',
    fontSize: 'inherit',
    lineHeight: 'inherit',
  },
  header: {
    padding: spacing[5],
    mobilePaddingTop: `calc(${spacing[5]} + env(safe-area-inset-top))`,
    gap: spacing[4],
    borderBottom: `1px solid ${colors.border.subtle}`,
    textAlign: 'inherit',
    headingWidth: 'auto',
  },
  title: {
    color: colors.text.primary,
    fontFamily: 'inherit',
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.snug,
    letterSpacing: 'inherit',
  },
  description: {
    color: colors.text.muted,
    marginTop: spacing[1],
    fontSize: typography.fontSize.sm,
    lineHeight: typography.lineHeight.normal,
  },
  body: { padding: spacing[5], mobilePaddingBottom: spacing[5] },
  closeControl: { position: 'static', top: 'auto', right: 'auto' },
} as const

// Claude Design A1.01, inspected 2026-11-16: full-height snap pages, 600/1040px content.
// This module stays self-contained because the build evaluates it to inline theme leaves.
