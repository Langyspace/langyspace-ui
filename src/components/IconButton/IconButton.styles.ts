import { css, styled } from 'styled-components'
import {
  actionButtonStates,
  actionRecipe,
  iconActionSize,
} from '../../foundations/actions/recipe'
import { Pressable } from '../Pressable'
import type {
  ActionRecipeStyleProps,
  ActionShape,
} from '../../foundations/actions/types'
import type { IconButtonVariant } from './IconButton.types'
import { resolveTheme } from '../../foundations/theme/resolveTheme'
import { resolveSlideTheme } from '../../foundations/theme/resolveSlideTheme'
import { theme as defaultTheme } from '../../foundations/theme/theme'

interface IconButtonStyleProps extends ActionRecipeStyleProps {
  $iconVariant: IconButtonVariant
  $shape: ActionShape
}

const intentStyles = {
  brand: css``,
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
      color: ${(context) => resolveSlideTheme(context).accent};
      border-color: ${(context) => resolveSlideTheme(context).accent};
    }
  `,
  inverse: css`
    & {
      border-color: ${(context) => resolveTheme(context).semantic?.inverse.border ?? defaultTheme.semantic.inverse.border};
    }
  `,
  neutral: css``,
  subtle: css``,
  success: css``,
} satisfies Record<IconButtonStyleProps['$iconVariant'], ReturnType<typeof css>>

export const IconButton = styled(Pressable).withConfig({
  componentId: 'lsui-sc-icon-button',
})<IconButtonStyleProps>`
  ${actionRecipe}
  ${iconActionSize}

  ${({ $iconVariant }) => intentStyles[$iconVariant]}

  ${actionButtonStates}
`
