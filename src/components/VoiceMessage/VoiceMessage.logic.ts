import type {
  VoiceMessageExerciseProps,
  VoiceMessageLabels,
} from './VoiceMessageExercise.types'
import type { RecordingProps } from './VoiceMessageRecording.types'

/** A message in a slide that is no longer active never looks like it is playing. */
export function getPlaybackStatus(
  status: RecordingProps['media']['status'],
  active: boolean,
) {
  const running = status === 'playing' || status === 'loading'
  return running && !active ? 'paused' : status
}

export function formatTime(seconds: number) {
  const value = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`
}

export function getVoiceMessageLabels(
  transcriptReveal: VoiceMessageExerciseProps['transcriptReveal'],
  overrides: VoiceMessageExerciseProps['labels'],
): VoiceMessageLabels {
  return {
    play: 'Ouvir áudio',
    pause: 'Pausar áudio',
    loading: 'Carregando áudio',
    replay: 'Ouvir novamente',
    speed: 'Velocidade',
    transcript: 'Transcrição',
    showTranscript: 'Mostrar transcrição',
    hideTranscript: 'Esconder transcrição',
    transcriptHidden:
      transcriptReveal === 'third-listen'
        ? 'Transcrição na terceira escuta'
        : 'Transcrição na segunda escuta',
    audioUnavailable: 'Áudio ainda não disponível.',
    audioError: 'Não foi possível reproduzir o áudio.',
    retry: 'Tentar novamente',
    correct: 'Correta',
    incorrect: 'Incorreta',
    questions: 'Perguntas sobre o áudio',
    conversation: 'Conversa',
    ...overrides,
  }
}

/** With several recordings, every control says which one it belongs to. */
export function getTrackLabels(
  labels: VoiceMessageLabels,
  position: number,
  count: number,
): RecordingProps['labels'] {
  if (count === 1) return labels
  const track = `(${position}/${count})`
  return {
    ...labels,
    play: `${labels.play} ${track}`,
    pause: `${labels.pause} ${track}`,
    replay: `${labels.replay} ${track}`,
    transcriptRegion: `${labels.transcript} ${track}`,
    showTranscript: `${labels.showTranscript} ${track}`,
    hideTranscript: `${labels.hideTranscript} ${track}`,
    speed: `${labels.speed} ${track}`,
  }
}
