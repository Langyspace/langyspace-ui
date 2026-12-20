import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { AccessibleName } from '../../foundations/accessibility'
import type { ActionSize } from '../../foundations/actions/types'

export type IconButtonVariant =
  | 'neutral'
  | 'subtle'
  | 'brand'
  | 'success'
  | 'danger'
  | 'disclosure'
  | 'inverse'

export type IconButtonSize = ActionSize

export type IconButtonShape = 'circle' | 'rounded'

type NativeIconButtonProps = Omit<
  ComponentPropsWithRef<'button'>,
  'aria-label' | 'aria-labelledby' | 'children' | 'color'
>

export type IconButtonProps = NativeIconButtonProps &
  AccessibleName & {
    children: ReactNode
    /** Optional interaction earcon, sharing the material's sound preference. */
    feedbackSound?: 'hint'
    loading?: boolean
    shape?: IconButtonShape
    size?: IconButtonSize
    variant?: IconButtonVariant
  }

/** Internal composition for controls that never play an earcon. */
export type IconButtonControlProps = IconButtonProps & { feedbackSound?: never }
