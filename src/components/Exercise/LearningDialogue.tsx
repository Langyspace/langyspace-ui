import { useId, useState } from 'react'
import { DialogueLine } from './DialogueLine'
import { getDialogueLearner } from './DialogueLine.logic'
import { DialogueSupport } from './DialogueSupport'
import * as Styled from './LearningDialogue.styles'
import type { LearningDialogueProps } from './LearningDialogue.types'

export function LearningDialogue({
  lines,
  footerAction,
  learnerIdentity,
  guidance,
  sequentialGuidance,
  density = 'regular',
  presentation = 'dialogue',
  bubbleWidth = 'content',
  speakerLabels = 'visible',
  translatedIds,
  playingId,
  onTranslate,
  onPlay,
  revealedGapIds,
  onRevealGap,
  gapValues,
  onGapChange,
  completedIds,
  onComplete,
  ...props
}: LearningDialogueProps) {
  const [failedLearnerAvatar, setFailedLearnerAvatar] = useState<string>()
  const dialogueId = useId()
  const levelGuidance = sequentialGuidance ? undefined : guidance
  const turnGrid =
    presentation === 'dialogue' &&
    density === 'compact' &&
    speakerLabels === 'visible' &&
    lines.some((line) => line.side !== lines[0]?.side)
  const DialogueLayout = turnGrid ? Styled.AlternatingDialogue : Styled.Dialogue
  const options = {
    bubbleWidth,
    completedIds,
    density,
    gapValues,
    guidance: levelGuidance,
    learner: getDialogueLearner(learnerIdentity, failedLearnerAvatar),
    onComplete,
    onGapChange,
    onLearnerImageError: setFailedLearnerAvatar,
    onPlay,
    onRevealGap,
    onTranslate,
    playingId,
    presentation,
    revealedGapIds,
    sequentialGuidance,
    speakerLabels,
    translatedIds,
    turnGrid,
  }
  return (
    <DialogueSupport
      guidance={levelGuidance}
      lines={lines}
      sequentialGuidance={sequentialGuidance}
    >
      <DialogueLayout
        {...props}
        data-learning-dialogue=""
        $paired={presentation === 'paired'}
        $turnCount={lines.length}
      >
        {lines.map((line, index) => (
          <DialogueLine
            key={line.id}
            line={line}
            nextLine={lines[index + 1]}
            options={options}
            position={index + 1}
            translationId={`${dialogueId}-translation-${index}`}
          />
        ))}
        {footerAction ? (
          <Styled.FooterAction role="group" aria-label="Conversation support">
            {footerAction}
          </Styled.FooterAction>
        ) : null}
      </DialogueLayout>
    </DialogueSupport>
  )
}
