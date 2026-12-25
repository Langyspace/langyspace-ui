import type {
  DialogueSupportLevel,
  LearningDialogueLine,
  LearningDialogueProps,
} from './LearningDialogue.types'

export interface DialogueLearner {
  name: string
  avatarUrl: string
}

/** What every line of a dialogue shares, with the defaults already applied. */
export type DialogueLineOptions = Required<
  Pick<
    LearningDialogueProps,
    'bubbleWidth' | 'density' | 'presentation' | 'speakerLabels'
  >
> &
  Pick<
    LearningDialogueProps,
    | 'completedIds'
    | 'gapValues'
    | 'guidance'
    | 'onComplete'
    | 'onGapChange'
    | 'onPlay'
    | 'onRevealGap'
    | 'onTranslate'
    | 'playingId'
    | 'revealedGapIds'
    | 'sequentialGuidance'
    | 'translatedIds'
  > & {
    learner?: DialogueLearner
    onLearnerImageError: (imageUrl: string) => void
    /** Both columns share the rows of one grid. */
    turnGrid: boolean
  }

export interface DialogueLineProps {
  line: LearningDialogueLine
  nextLine?: LearningDialogueLine
  position: number
  translationId: string
  options: DialogueLineOptions
}

export interface DialogueLinePartProps {
  line: LearningDialogueLine
  options: DialogueLineOptions
}

export interface DialogueGuidedTextProps {
  line: LearningDialogueLine
  level: DialogueSupportLevel
  sequential: boolean
}

export interface DialoguePartsProps extends DialogueLinePartProps {
  parts: NonNullable<LearningDialogueLine['parts']>
  speaker: string
}

export interface DialogueMessageProps extends DialogueLinePartProps {
  level: DialogueSupportLevel
  position: number
  speaker: string
  translationId: string
}

export interface DialogueLineAudioProps {
  label: string
  playing: boolean
  onPlay: () => void
}

export interface DialogueLineGuidanceProps {
  guidance: NonNullable<LearningDialogueProps['guidance']>
  hasAudio: boolean
  level: DialogueSupportLevel
  line: LearningDialogueLine
}

export type DialogueSupportProps = Pick<
  LearningDialogueProps,
  'children' | 'guidance' | 'lines' | 'sequentialGuidance'
>

export interface SequentialSupportProps {
  guidance: NonNullable<LearningDialogueProps['sequentialGuidance']>
  lines: LearningDialogueProps['lines']
}
