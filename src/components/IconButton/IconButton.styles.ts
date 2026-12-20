import { css, styled } from 'styled-components'
import type { ExecutionContext } from 'styled-components'
import { actionRecipe, actionStates } from '../../foundations/actions/recipe'
import { Pressable } from '../Pressable'
import type {
  ActionRecipeStyleProps,
  ActionShape,
} from '../../foundations/actions/types'
import type { IconButtonVariant } from './IconButton.types'
import { resolveTheme } from '../../foundations/theme/resolveTheme'
import { theme as defaultTheme } from '../../foundations/theme/theme'

interface IconButtonStyleProps extends ActionRecipeStyleProps {
  $iconVariant: IconButtonVariant
  $shape: ActionShape
}

const slideAccent = (context: ExecutionContext) =>
  resolveTheme(context).slides?.accent ?? defaultTheme.slides.accent

const controlSize = (context: IconButtonStyleProps & ExecutionContext) =>
  resolveTheme(context).sizes?.control[context.$size] ??
  defaultTheme.sizes.control[context.$size]

const intentStyles: Partial<Record<IconButtonVariant, ReturnType<typeof css>>> =
  {
    danger: css`
      &,
      &:active:not(:disabled) {
        border-color: transparent;
        color: ${(context) => resolveTheme(context).colors?.feedback.danger ?? defaultTheme.colors.feedback.danger};
        background-color: transparent;
      }

      &:hover:not(:disabled) {
        border-color: transparent;
        color: ${(context) => resolveTheme(context).semantic?.status.danger.foreground ?? defaultTheme.semantic.status.danger.foreground};
        background-color: ${(context) => resolveTheme(context).colors?.palette.neutral[200] ?? defaultTheme.colors.palette.neutral[200]};
      }
    `,
    disclosure: css`
      &[aria-expanded='true'] {
        color: ${slideAccent};
        border-color: ${slideAccent};
      }
    `,
    inverse: css`
      & {
        border-color: ${(context) => resolveTheme(context).semantic?.inverse.border ?? defaultTheme.semantic.inverse.border};
      }
    `,
  }

export const IconButton = styled(Pressable).withConfig({
  componentId: 'lsui-sc-icon-button',
})<IconButtonStyleProps>`
  ${actionRecipe}
  width: ${controlSize};
  height: ${controlSize};
  min-height: ${controlSize};
  padding: 0;
  max-width: none;
  flex-shrink: 0;

  ${({ $iconVariant }) => intentStyles[$iconVariant]}

  ${actionStates}
`
