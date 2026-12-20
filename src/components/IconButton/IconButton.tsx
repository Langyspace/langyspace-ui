import { playHint } from '../../internal/feedbackSounds'
import { IconSlot } from '../../internal/IconSlot/IconSlot'
import { Spinner } from '../Spinner/Spinner'
import * as Styled from './IconButton.styles'
import type {
  IconButtonControlProps,
  IconButtonProps,
} from './IconButton.types'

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
  shape,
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
      $iconVariant={variant}
      $shape={shape}
      $size={size}
      $variant={
        variant === 'danger' || variant === 'subtle'
          ? 'tertiary'
          : variant === 'disclosure' || variant === 'neutral'
            ? 'secondary'
            : variant
      }
      data-loading={loading ? 'true' : undefined}
      data-size={size}
    >
      <IconSlot icon={loading ? <Spinner /> : children} />
    </Styled.IconButton>
  )
}
