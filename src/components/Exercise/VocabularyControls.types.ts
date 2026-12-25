import type { ReactNode } from 'react'

export interface VocabularyControlsProps {
  interaction?: 'toggle' | 'progressive'
  hintDisabled?: boolean
  /** Compact controls for inline language support; regular preserves existing controls. */
  density?: 'regular' | 'compact'
  labels?: Partial<{
    hint: string
    showAll: string
    hideAll: string
    reset: string
    hideLast: string
  }>
  showInitial: boolean
  showAll?: boolean
  onToggleInitial: () => void
  /** Omit when the activity needs only its primary hint control. */
  onToggleAll?: () => void
  /** Restore the activity's hidden words/hints and stop its current playback. */
  onReset?: () => void
  /** Undo the most recently revealed word while preserving prior answers. */
  onHideLast?: () => void
}

export interface VocabularyControlProps {
  children: ReactNode
  disabled?: boolean
  label: string
  /** Omit for a control that does one thing instead of switching a state. */
  pressed?: boolean
  size: 'sm' | 'md'
  onClick: () => void
}
