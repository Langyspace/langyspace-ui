import { LearningDialogue } from '@langyspace/ui'
import type { LearningDialogueProps } from '@langyspace/ui'
import { useMaterialLearner } from './MaterialLearnerContext'

/** Bind product context once; canonical UI remains independent of auth, scheduling and iframes. */
export function MaterialLearningDialogue({
  learnerIdentity,
  lines,
  ...props
}: LearningDialogueProps) {
  const learner = useMaterialLearner()
  return (
    <LearningDialogue
      {...props}
      learnerIdentity={learnerIdentity ?? learner}
      lines={lines.map((line) => ({
        ...line,
        participant:
          line.participant ??
          (/^you(?:\s*:.*)?$/iu.test(line.speaker.trim())
            ? 'learner'
            : undefined),
      }))}
    />
  )
}
