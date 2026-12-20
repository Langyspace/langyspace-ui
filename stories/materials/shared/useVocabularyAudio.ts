import { useEffect } from 'react'
import { useRecordedAudio } from '@langyspace/ui/materials'
import type { PreparedRecording } from '@langyspace/ui/materials'

export function useVocabularyAudio(
  recordings: readonly PreparedRecording[],
  active: boolean,
) {
  const audio = useRecordedAudio(recordings)
  useEffect(() => {
    if (!active) audio.stop()
  }, [active, audio.stop])
  return audio
}
