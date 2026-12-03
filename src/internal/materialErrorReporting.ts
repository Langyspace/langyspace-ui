export type MaterialErrorCode =
  | 'audio_playback_failed'
  | 'audio_unavailable'
  | 'video_load_failed'
  | 'notes_open_failed'
  | 'homework_copy_failed'
  | 'homework_unavailable'

export interface MaterialRuntimeError {
  code: MaterialErrorCode
  asset?: string
  reason?: string
  mediaCode?: number
  readyState?: number
  networkState?: number
  retried?: boolean
  started?: boolean
}

let report: ((error: MaterialRuntimeError) => void) | undefined

export function setMaterialErrorReporter(
  next: (error: MaterialRuntimeError) => void,
) {
  report = next
  return () => {
    if (report === next) report = undefined
  }
}

export function reportMaterialError(error: MaterialRuntimeError) {
  try {
    report?.(error)
  } catch {
    // Diagnostics are independent of the lesson's own error handling.
  }
}

const audioReasons = [
  'AbortError',
  'NetworkError',
  'NotAllowedError',
  'NotSupportedError',
  'SecurityError',
  'InvalidStateError',
] as const

export function reportMaterialAudioError(
  audio: HTMLAudioElement,
  reason: unknown,
  retried: boolean,
  started: boolean,
) {
  if (!report) return
  const asset = (audio.currentSrc || audio.src || '').match(
    /\/interactive-materials\/assets\/([\w.-]{1,140}\.(?:mp3|wav|ogg|m4a|webm))(?:[?#]|$)/i,
  )?.[1]
  reportMaterialError({
    code: 'audio_playback_failed',
    asset,
    reason: audioReasons.find((allowed) => allowed === reason),
    mediaCode: audio.error?.code,
    networkState: audio.networkState,
    readyState: audio.readyState,
    retried,
    started,
  })
}
