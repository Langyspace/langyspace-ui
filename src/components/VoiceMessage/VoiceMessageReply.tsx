import * as Styled from './VoiceMessageExercise.styles'
import type { VoiceMessageReplyProps } from './VoiceMessageReply.types'

export function VoiceMessageReply({
  active,
  disabled,
  label,
  onClick,
}: VoiceMessageReplyProps) {
  return (
    <Styled.Reply
      aria-label={label}
      disabled={disabled || !active}
      onClick={onClick}
    >
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z" />
      </svg>
    </Styled.Reply>
  )
}
