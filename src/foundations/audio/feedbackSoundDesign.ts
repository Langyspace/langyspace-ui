export const hintNote = { frequency: 587.33, start: 0, duration: 0.15 } as const

/** Product earcons, not clinically optimized frequencies. See choice-feedback41/sound-study.md. */
export const feedbackSoundDesign = {
  volume: 0.4,
  peak: 0.16,
  attackSeconds: 0.006,
  releaseSeconds: 0.045,
  harmonicGain: 0.1,
  correct: [
    { frequency: 523.25, start: 0, duration: 0.13 },
    { frequency: 659.25, start: 0.11, duration: 0.17 },
  ],
  /** Quiet neutral acknowledgement: one soft note, no success/failure contour. */
  hintGain: 0.38,
  hint: [hintNote],
  /** Filtered air with a full bell-shaped fade, rather than a percussive note. */
  questionGain: 0.16,
  question: { duration: 0.18, highPassHz: 180, lowPassHz: 900 },
  /** Muted tactile detents, without a bell-like overtone or musical landing chord. */
  roulette: {
    gain: 0.36,
    tickSeconds: 0.028,
    highPassHz: 180,
    lowPassHz: 1_150,
    bodyHz: 240,
    bodyGain: 0.24,
    landingSeconds: 0.07,
  },
  wrong: [
    { frequency: 440, start: 0, duration: 0.095 },
    { frequency: 392, start: 0.105, duration: 0.12 },
  ],
} as const
