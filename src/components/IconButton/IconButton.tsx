import { playHint } from '../../internal/feedbackSounds'
import { IconSlot } from '../../internal/IconSlot/IconSlot'
import { Spinner } from '../Spinner/Spinner'
import * as Styled from './IconButton.styles'
import type {
  IconButtonControlProps,
  IconButtonProps,
  IconButtonVariant,
} from './IconButton.types'
import type { ActionVariant } from '../../foundations/actions/types'

const actionVariants = {
  brand: 'brand',
  danger: 'tertiary',
  disclosure: 'secondary',
  inverse: 'inverse',
  neutral: 'secondary',
  subtle: 'tertiary',
  success: 'success',
} as const satisfies Record<IconButtonVariant, ActionVariant>

export function IconButton({
  feedbackSound,
  onClick,
  ...props
}: IconButtonProps) {
  return (
    <IconButtonControl
      {...props}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented && feedbackSound) playHint()
      }}
    />
  )
}

// Silent owners can share the control without importing the synthesizer.
export function IconButtonControl({
  children,
  loading = false,
  shape = 'circle',
  size = 'md',
  type = 'button',
  variant = 'neutral',
  ...props
}: IconButtonControlProps) {
  return (
    <Styled.IconButton
      {...props}
      {...(loading && { 'aria-busy': true, disabled: true })}
      type={type}
      $density="regular"
      $fullWidth={false}
      $iconVariant={variant}
      $shape={shape === 'circle' ? 'pill' : 'rounded'}
      $size={size}
      $variant={actionVariants[variant]}
      data-loading={loading ? 'true' : undefined}
      data-size={size}
    >
      <IconSlot icon={loading ? <Spinner /> : children} />
    </Styled.IconButton>
  )
}
