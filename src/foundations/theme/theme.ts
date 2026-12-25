import { colors, semantic } from './colors'
import { buttons, chips, dialog } from './controls'
import { exercises, simulations, slideRecipe, voiceMessage } from './practice'
import {
  breakpoints,
  radius,
  sizes,
  spacing,
  transitions,
  typography,
  viewportHeights,
} from './scales'
import { borders, gradients, shadows } from './surfaces'

export const theme = {
  simulations,
  exercises,
  voiceMessage,
  slides: slideRecipe,
  semantic,
  dialog,
  colors,
  typography,
  spacing,
  space: spacing,
  radius,
  radii: radius,
  borders,
  shadows,
  buttons,
  chips,
  gradients,
  sizes,
  breakpoints,
  viewportHeights,
  media: {
    xs: `(min-width: ${breakpoints.xs})`,
    sm: `(min-width: ${breakpoints.sm})`,
    md: `(min-width: ${breakpoints.md})`,
    lg: `(min-width: ${breakpoints.lg})`,
    xl: `(min-width: ${breakpoints.xl})`,
    '2xl': `(min-width: ${breakpoints['2xl']})`,
  },
  zIndex: {
    base: 0,
    // Shell notices stick below the mobile header and above page content.
    notice: 24,
    dropdown: 100,
    sticky: 200,
    overlay: 800,
    modal: 900,
    toast: 1000,
    tooltip: 1100,
    popover: 1200,
  },
  transitions,
  opacity: {
    disabled: 0.48,
    muted: 0.72,
    overlay: 0.64,
  },
} as const

export type LangyTheme = typeof theme
