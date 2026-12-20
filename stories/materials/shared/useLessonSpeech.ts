import { useRecordedAudio } from '@langyspace/ui/materials'
import type { PreparedRecording } from '@langyspace/ui/materials'

const EMPTY_RECORDINGS: readonly PreparedRecording[] = []

/** Legacy shell adapter; no browser-voice fallback when a recording is absent. */
export function useLessonSpeech(
  clips: readonly PreparedRecording[] = EMPTY_RECORDINGS,
) {
  return useRecordedAudio(clips)
}
