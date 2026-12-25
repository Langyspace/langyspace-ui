import type { VoiceMessageExerciseProps } from './VoiceMessageExercise.types'

export type VoiceMessageReplyProps = NonNullable<
  VoiceMessageExerciseProps['replyAction']
> & { active: boolean }
