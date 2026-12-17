import { reportMaterialAudioError } from './materialErrorReporting'
import { observeFeedbackMedia } from './feedbackSounds'
import type { PreparedAudioPlaybackOptions } from './playPreparedAudio.types'

// A newer play/resume call on the same element invalidates the previous promise as well.
const owners = new WeakMap<HTMLMediaElement, object>()

/** Cancel the playback request without discarding the native buffer or position. */
export function pausePreparedAudio(audio: HTMLMediaElement) {
  owners.delete(audio)
  audio.pause()
}

/** Recover once without replaying speech that already started. */
export function playPreparedAudio(
  audio: HTMLAudioElement,
  { isCurrent, onFailure, onStarted }: PreparedAudioPlaybackOptions,
) {
  observeFeedbackMedia(audio)
  const owner = {}
  owners.set(audio, owner)
  let attempt = 0
  let retried = false
  let failed = false
  let started = false
  const owns = () => !failed && owners.get(audio) === owner && isCurrent()
  const fail = (reason?: unknown) => {
    if (!owns() || (started && audio.ended)) return
    const name =
      reason && typeof reason === 'object' && 'name' in reason
        ? reason.name
        : undefined
    const code = audio.error?.code
    // Native preload interruption can reject the still-current first click. An explicit
    // pause also rejects with AbortError, but leaves the element paused without a load error.
    const interruptedLoad =
      code === 1 || (name === 'AbortError' && audio.paused === false)
    if (name === 'AbortError' && !interruptedLoad) {
      failed = true
      return
    }
    const recoverable =
      name !== 'NotAllowedError' &&
      (interruptedLoad ||
        [2, 3, 4].includes(code ?? 0) ||
        name === 'NetworkError' ||
        name === 'NotSupportedError')
    const position = audio.currentTime
    const restartPreload = recoverable && !started && position === 0
    const resumeNetworkFailure =
      code === 2 &&
      started &&
      !audio.seeking &&
      Number.isFinite(audio.duration) &&
      position > 0 &&
      position < audio.duration
    if (!retried && (restartPreload || resumeNetworkFailure)) {
      retried = true
      ++attempt
      try {
        // Keep the element that received the user gesture and its event/queue bindings.
        audio.load()
        // Before metadata, currentTime stores the starting position for the new load.
        if (resumeNetworkFailure) audio.currentTime = position
      } catch (error) {
        failed = true
        reportMaterialAudioError(
          audio,
          error instanceof Error ? error.name : name,
          retried,
          started,
        )
        onFailure()
        return
      }
      play()
      return
    }
    failed = true
    reportMaterialAudioError(
      audio,
      name,
      retried,
      started || audio.currentTime > 0,
    )
    onFailure()
  }
  const play = () => {
    if (!owns()) return
    const transport = ++attempt
    try {
      void audio.play().then(
        () => {
          if (transport === attempt && owns() && !started) {
            started = true
            onStarted?.()
          }
        },
        (reason: unknown) => {
          if (transport === attempt) fail(reason)
        },
      )
    } catch (reason) {
      if (transport === attempt) fail(reason)
    }
  }
  audio.onerror = () => {
    // load() clears MediaError. Ignore an already queued error from the old load.
    if (audio.error) fail()
  }
  play()
}
