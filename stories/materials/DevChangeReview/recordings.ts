import { prepareMaterialRecordings } from '../shared/prepareMaterialRecordings'
import clips from './audio-request.json'

const assets = import.meta.glob<string>('./assets/audio/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const recordings = prepareMaterialRecordings(
  clips.map((clip) => ({ ...clip, file: 'assets/audio/' + clip.id + '.mp3' })),
  assets,
)
