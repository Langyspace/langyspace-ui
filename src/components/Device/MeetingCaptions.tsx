import * as S from './MeetingFrame.styles'
import type { MeetingCaptionsProps } from './MeetingStages.types'

/** The recorded speaker's caption above the learner's own prompt. */
export function MeetingCaptions({
  caption,
  learnerCaption,
}: MeetingCaptionsProps) {
  return (
    <>
      {caption ? (
        <S.StackSpeakerCaption aria-live="polite">
          {caption}
        </S.StackSpeakerCaption>
      ) : null}
      {learnerCaption ? (
        <S.StackLearnerCaption aria-live="polite">
          {learnerCaption}
        </S.StackLearnerCaption>
      ) : null}
    </>
  )
}
