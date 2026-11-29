import { YouTubeCreatorPreview } from '../A101/YouTubeVideoPreview'
import books from '../A201/assets/scene-reading.webp'
import breakfast from './assets/scene-breakfast79.webp'
import workout from './assets/scene-gym79.webp'
import backdrop from './assets/mission-creator-breakfast.webp'

const channels = [
  { title: 'Easy breakfasts', poster: breakfast },
  { title: 'Gym workouts', poster: workout },
  { title: 'Book reviews', poster: books },
]

export function CreatorMissionVisual() {
  return <YouTubeCreatorPreview backdrop={backdrop} channels={channels} />
}
