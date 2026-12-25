export interface PreparedAudioPlaybackOptions {
  /** The controller still owns this request and this native element. */
  isCurrent: () => boolean
  /** Called once, only after a persistent failure or a non-retryable rejection. */
  onFailure: () => void
  onStarted?: () => void
}

export interface PreparedAudioFailure {
  name: unknown
  /** The person paused it; nothing went wrong. */
  pausedOnPurpose: boolean
  position: number
  /** Worth loading once more. */
  recoverable: boolean
  /** Goes on from the position where the speech stopped. */
  resumes: boolean
}
