import { useState } from 'react'
import type {
  TranscriptOptions,
  TranscriptOverride,
} from './VoiceMessageRecording.types'

/** When the transcript opens by itself, and what the person chose about it. */
export function useTranscript({
  followUpStarted,
  playCount,
  transcriptReveal,
  transcriptToggle,
}: TranscriptOptions) {
  const [override, setOverride] = useState<TranscriptOverride>()
  const manual = transcriptReveal === 'manual-after-replay'
  const listensToUnlock = transcriptReveal === 'third-listen' ? 3 : 2
  const unlocked = playCount >= listensToUnlock && (!manual || followUpStarted)
  const automaticReveal = unlocked && !manual
  // A manual hide before the threshold never cancels the scheduled automatic reveal.
  // Once it has opened automatically, a teacher's Hide remains in effect on later plays.
  const outdated = automaticReveal && override?.beforeAutomaticReveal
  const visible = override && !outdated ? override.visible : automaticReveal
  return {
    visible,
    canToggle: transcriptToggle || (manual && unlocked),
    toggle: () => {
      setOverride({
        visible: !visible,
        beforeAutomaticReveal: !automaticReveal,
      })
    },
  }
}
