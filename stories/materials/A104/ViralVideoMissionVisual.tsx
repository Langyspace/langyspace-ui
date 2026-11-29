import { SavedShortVideosPreview } from '../A101/YouTubeVideoPreview'
import backdrop from './assets/mission-creator-breakfast.webp'
import breakfast from './assets/mission-short-breakfast.webp'
import dog from './assets/mission-short-dog.webp'

const videos = [
  { title: '30-second breakfast', poster: breakfast, duration: '0:30' },
  { title: 'My dog’s morning walk', poster: dog, duration: '0:24' },
]

export function ViralVideoMissionVisual() {
  return <SavedShortVideosPreview backdrop={backdrop} videos={videos} />
}
