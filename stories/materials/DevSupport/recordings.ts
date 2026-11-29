import type { PreparedRecording } from '../../../src/internal/useRecordedAudio.types'
import request from './audio-request.json'

const audioFiles = import.meta.glob<string>('./assets/audio/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const supportRecordings: PreparedRecording[] = request.flatMap(
  ({ id, text }) => {
    const src = audioFiles['./assets/audio/' + id + '.mp3']
    return src ? [{ id, text, src }] : []
  },
)
