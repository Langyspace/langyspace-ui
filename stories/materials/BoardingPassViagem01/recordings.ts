import type { PreparedRecording } from '../../../src/internal/useRecordedAudio.types'
import requests from './audio-request.json'

const files = import.meta.glob<string>('./assets/audio/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
})
/** Recordings listed in audio-request.json; a line without its file plays nothing yet. */
export const recordings: PreparedRecording[] = requests.flatMap(
  ({ id, text }) => {
    const src = files[`./assets/audio/${id}.mp3`]
    return src ? [{ id, text, src }] : []
  },
)
export const recordingFor = (id: string) =>
  recordings.find((clip) => clip.id === id)

export const vocabularyClips = recordings.filter((clip) =>
  clip.id.startsWith('V.'),
)
export const dialogueClips = recordings.filter((clip) =>
  clip.id.startsWith('D.'),
)
