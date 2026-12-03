export type FeedbackSoundOutcome = 'correct' | 'wrong'

export type FeedbackSoundKind =
  FeedbackSoundOutcome | 'hint' | 'question' | 'roulette'

export interface RouletteFeedbackSequence {
  ticks: readonly number[]
  duration: number
  requestedAt: number
}
