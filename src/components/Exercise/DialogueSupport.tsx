import { hasDialogueSupport } from './DialogueLine.logic'
import * as Styled from './LearningDialogue.styles'
import { VocabularyControls } from './VocabularyControls'
import type {
  DialogueSupportProps,
  SequentialSupportProps,
} from './DialogueLine.types'
import type { VocabularyControlsProps } from './VocabularyControls.types'

/** Reveals one line at a time, first its tip and then its model. */
function getSequentialControls({
  guidance,
  lines,
}: SequentialSupportProps): VocabularyControlsProps {
  const { hintedLineIds, onRevealHint, onRevealModel, revealedLineIds } =
    guidance
  const waiting = lines.filter((line) => !revealedLineIds.includes(line.id))
  const nextModel = waiting.at(0)
  const nextHint = waiting.find((line) => !hintedLineIds.includes(line.id))
  const hintsVisible = waiting.some((line) => hintedLineIds.includes(line.id))
  const getProgress = (line: (typeof lines)[number]) =>
    `(${lines.indexOf(line) + 1}/${lines.length})`
  const modelLabel = nextModel
    ? `Show next model ${getProgress(nextModel)}`
    : 'Hide models'
  const spentLabel = hintsVisible ? 'Hide tips' : 'Models are already shown'

  return {
    interaction: 'progressive',
    showInitial: hintsVisible,
    showAll: waiting.length < lines.length,
    hintDisabled: !nextHint && !hintsVisible,
    onToggleInitial: () => {
      onRevealHint(nextHint?.id)
    },
    onToggleAll:
      onRevealModel &&
      (() => {
        onRevealModel(nextModel?.id)
      }),
    labels: {
      hint: nextHint ? `Show next tip ${getProgress(nextHint)}` : spentLabel,
      showAll: modelLabel,
      hideAll: modelLabel,
    },
  }
}

/** Changes every line at once. */
function getLevelControls({
  level,
  onChange,
}: NonNullable<DialogueSupportProps['guidance']>): VocabularyControlsProps {
  return {
    showInitial: level === 'hint',
    showAll: level === 'full',
    onToggleInitial: () => {
      onChange(level === 'hint' ? 'cue' : 'hint')
    },
    onToggleAll: () => {
      onChange(level === 'full' ? 'cue' : 'full')
    },
    labels: {
      hint: level === 'hint' ? 'Hide tips' : 'Show tips',
      showAll: 'Show model dialogue',
      hideAll: 'Hide model dialogue',
    },
  }
}

function getSupportControls({
  guidance,
  lines,
  sequentialGuidance,
}: Omit<DialogueSupportProps, 'children'>) {
  const supportedLines = lines.filter(hasDialogueSupport)
  if (sequentialGuidance && supportedLines.length)
    return getSequentialControls({
      guidance: sequentialGuidance,
      lines: supportedLines,
    })
  return guidance && guidance.placement !== 'line'
    ? getLevelControls(guidance)
    : undefined
}

/** Controls below the dialogue for the support its lines offer. */
export function DialogueSupport({
  children,
  ...support
}: DialogueSupportProps) {
  const controls = getSupportControls(support)
  return controls ? (
    <Styled.DialogueSection>
      {children}
      <VocabularyControls {...controls} />
    </Styled.DialogueSection>
  ) : (
    children
  )
}
