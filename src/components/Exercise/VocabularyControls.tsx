import { IconButton } from '../IconButton/IconButton'
import { HintIcon } from './HintIcon'
import * as S from './VocabularyControls.styles'
import type {
  VocabularyControlProps,
  VocabularyControlsProps,
} from './VocabularyControls.types'

function VocabularyControl({
  children,
  disabled,
  label,
  onClick,
  pressed,
  size,
}: VocabularyControlProps) {
  return (
    <IconButton
      size={size}
      variant="neutral"
      aria-label={label}
      title={label}
      disabled={disabled}
      aria-pressed={pressed}
      onClick={onClick}
      feedbackSound="hint"
    >
      {children}
    </IconButton>
  )
}

export function VocabularyControls({
  labels,
  interaction = 'toggle',
  hintDisabled = false,
  density = 'regular',
  showInitial,
  showAll,
  onToggleInitial,
  onToggleAll,
  onHideLast,
  onReset,
}: VocabularyControlsProps) {
  const size = density === 'compact' ? 'sm' : 'md'
  const toggles = interaction === 'toggle'
  const text = {
    hint: 'Hint: first letter',
    showAll: 'Show all words',
    hideAll: 'Hide all words',
    hideLast: 'Hide last word',
    reset: 'Reset vocabulary',
    ...labels,
  }
  return (
    <S.Controls>
      <VocabularyControl
        size={size}
        label={text.hint}
        disabled={hintDisabled}
        pressed={toggles ? showInitial : undefined}
        onClick={onToggleInitial}
      >
        <HintIcon />
      </VocabularyControl>
      {onToggleAll ? (
        <VocabularyControl
          size={size}
          label={showAll ? text.hideAll : text.showAll}
          pressed={toggles ? showAll : undefined}
          onClick={onToggleAll}
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </VocabularyControl>
      ) : null}
      {onHideLast ? (
        <VocabularyControl
          size={size}
          label={text.hideLast}
          onClick={onHideLast}
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8l5-5m-5 5 5 5M3 8h11a6 6 0 0 1 0 12h-2" />
          </svg>
        </VocabularyControl>
      ) : null}
      {onReset ? (
        <VocabularyControl size={size} label={text.reset} onClick={onReset}>
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 5a7 7 0 1 1-6.6 9.3l1.9-.6A5 5 0 1 0 12 7H7.8l2.6 2.6L9 11 4 6l5-5 1.4 1.4L7.8 5H12Z" />
          </svg>
        </VocabularyControl>
      ) : null}
    </S.Controls>
  )
}
