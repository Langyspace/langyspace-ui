import type { DialogueLearner, DialogueLineOptions } from './DialogueLine.types'
import type {
  DialogueSupportLevel,
  LearningDialogueLine,
  LearningDialogueProps,
} from './LearningDialogue.types'

/** A usable first name and a photo that loaded; one without the other is not an identity. */
export function getDialogueLearner(
  identity: LearningDialogueProps['learnerIdentity'],
  failedAvatar: string | undefined,
): DialogueLearner | undefined {
  const name = identity?.firstName.trim().split(/\s+/u)[0]
  const avatarUrl = identity?.avatarUrl.trim()
  return name && avatarUrl && failedAvatar !== avatarUrl
    ? { name, avatarUrl }
    : undefined
}

export function getDialogueSpeaker(
  line: LearningDialogueLine,
  learner: DialogueLearner | undefined,
) {
  if (line.participant !== 'learner')
    return {
      name: line.speaker,
      avatarUrl: line.avatarUrl,
      initials: line.initials ?? line.speaker.slice(0, 2),
    }
  return learner
    ? { ...learner, initials: learner.name.slice(0, 1) }
    : { name: 'You', avatarUrl: undefined, initials: 'Yo' }
}

export const hasDialogueSupport = (line: LearningDialogueLine) =>
  Boolean(line.cue || line.hint)

export function getDialogueSupportLevel(
  lineId: string,
  {
    guidance,
    sequentialGuidance,
  }: Pick<DialogueLineOptions, 'guidance' | 'sequentialGuidance'>,
): DialogueSupportLevel {
  if (sequentialGuidance) {
    if (sequentialGuidance.revealedLineIds.includes(lineId)) return 'full'
    return sequentialGuidance.hintedLineIds.includes(lineId) ? 'hint' : 'cue'
  }
  const waiting =
    guidance?.placement === 'line' && guidance.activeLineId !== lineId
  return waiting ? 'cue' : (guidance?.level ?? 'cue')
}

/** The same punctuation or connecting word may occur between several gaps. */
export function createTextKeys() {
  const occurrences = new Map<string, number>()
  return (text: string) => {
    const occurrence = (occurrences.get(text) ?? 0) + 1
    occurrences.set(text, occurrence)
    return `text:${occurrence}:${text}`
  }
}
