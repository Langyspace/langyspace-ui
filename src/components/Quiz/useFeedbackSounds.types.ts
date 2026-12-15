import type { FeedbackSoundOutcome } from '../../internal/feedbackSounds.types'

export type { FeedbackSoundOutcome } from '../../internal/feedbackSounds.types'

export interface FeedbackSoundsController {
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  /** Call in the trusted answer click, never from a render/effect or hover. */
  play: (outcome: FeedbackSoundOutcome) => void
  stop: () => void
}
