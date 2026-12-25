import type { Ref } from 'react'
import type { useTranscript } from './useTranscript'
import type { useVoiceMessageAudio } from './useVoiceMessageAudio'
import type {
  VoiceMessageAudio,
  VoiceMessageExerciseProps,
  VoiceMessageLabels,
} from './VoiceMessageExercise.types'

export interface RecordingProps {
  audio: VoiceMessageAudio
  contact: VoiceMessageExerciseProps['contact']
  active: boolean
  media: ReturnType<typeof useVoiceMessageAudio>
  labels: VoiceMessageLabels & { transcriptRegion?: string }
  transcriptReveal: NonNullable<VoiceMessageExerciseProps['transcriptReveal']>
  transcriptToggle: boolean
  followUpStarted: boolean
  id: string
  onPlaybackStart?: (element: HTMLAudioElement) => void
}

export interface TranscriptOverride {
  visible: boolean
  beforeAutomaticReveal: boolean
}

export type TranscriptOptions = Pick<
  RecordingProps,
  'followUpStarted' | 'transcriptReveal' | 'transcriptToggle'
> &
  Pick<RecordingProps['media'], 'playCount'>

export type RecordingPlayerProps = Pick<
  RecordingProps,
  'active' | 'audio' | 'contact' | 'id' | 'labels' | 'media'
> & {
  duration: number
  playRef: Ref<HTMLButtonElement>
  transcriptVisible: boolean
}

export type RecordingTranscriptProps = Pick<
  RecordingProps,
  'active' | 'audio' | 'id' | 'labels'
> & {
  transcript: ReturnType<typeof useTranscript>
}
