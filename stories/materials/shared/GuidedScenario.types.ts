import type { LearningDialogueLine } from '@langyspace/ui'
import type { RolePlayExerciseProps } from '@langyspace/ui'

export interface GuidedScenarioCase {
  id: string
  label: string
  situation?: string
  image: { src: string; alt: string }
  facts: readonly { id: string; label: string; value: string }[]
  lines: readonly LearningDialogueLine[]
}
export interface GuidedScenarioProps {
  cases: readonly GuidedScenarioCase[]
  selectionLabel: string
  factLayout?: 'inline' | 'stacked'
  compactView?: RolePlayExerciseProps['compactView']
}
