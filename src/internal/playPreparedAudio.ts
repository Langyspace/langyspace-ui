import { reportMaterialAudioError } from './materialErrorReporting'
import { observeFeedbackMedia } from './feedbackSounds'
import type {
  PreparedAudioFailure,
  PreparedAudioPlaybackOptions,
} from './playPreparedAudio.types'

// A newer play/resume call on the same element invalidates the previous promise as well.
const owners = new WeakMap<HTMLMediaElement, object>()

/** Cancel the playback request without discarding the native buffer or position. */
export function pausePreparedAudio(audio: HTMLMediaElement) {
  owners.delete(audio)
  audio.pause()
}

const getErrorName = (reason: unknown) =>
  reason && typeof reason === 'object' && 'name' in reason
    ? reason.name
    : undefined

const isLoadFailure = (name: unknown, code = 0) =>
  [2, 3, 4].includes(code) ||
  name === 'NetworkError' ||
  name === 'NotSupportedError'

/** The network dropped in the middle of the speech, so it can go on from there. */
const isInterruptedSpeech = (audio: HTMLAudioElement) =>
  audio.error?.code === 2 &&
  !audio.seeking &&
  Number.isFinite(audio.duration) &&
  audio.currentTime > 0 &&
  audio.currentTime < audio.duration

function readFailure(
  audio: HTMLAudioElement,
  reason: unknown,
  started: boolean,
): PreparedAudioFailure {
  const name = getErrorName(reason)
  const code = audio.error?.code
  const position = audio.currentTime
  // Native preload interruption can reject the still-current first click. An explicit
  // pause also rejects with AbortError, but leaves the element paused without a load error.
  const interruptedLoad = code === 1 || (name === 'AbortError' && !audio.paused)
  const reloads =
    name !== 'NotAllowedError' && (interruptedLoad || isLoadFailure(name, code))
  const resumes = started && isInterruptedSpeech(audio)
  return {
    name,
    pausedOnPurpose: name === 'AbortError' && !interruptedLoad,
    position,
    recoverable: resumes || (reloads && !started && position === 0),
    resumes,
  }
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
  const giveUp = (name: unknown, spoke: boolean) => {
    failed = true
    reportMaterialAudioError(audio, name, retried, spoke)
    onFailure()
  }
  const retry = ({ name, position, resumes }: PreparedAudioFailure) => {
    retried = true
    ++attempt
    try {
      // Keep the element that received the user gesture and its event/queue bindings.
      audio.load()
      // Before metadata, currentTime stores the starting position for the new load.
      if (resumes) audio.currentTime = position
    } catch (error) {
      giveUp(error instanceof Error ? error.name : name, started)
      return
    }
    play()
  }
  const fail = (reason?: unknown) => {
    if (!owns() || (started && audio.ended)) return
    const failure = readFailure(audio, reason, started)
    if (failure.pausedOnPurpose) failed = true
    else if (failure.recoverable && !retried) retry(failure)
    else giveUp(failure.name, started || audio.currentTime > 0)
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
