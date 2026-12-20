import type { useFrontendAudio } from './useFrontendAudio'
import type { PreviewCover } from '../shared/LessonBookends.types'
export interface FrontendLessonProps {
  previewCover?: PreviewCover
  initialPageId?: string
  studentPortalOrigin?: string
}
export interface AudioProps {
  media: Omit<ReturnType<typeof useFrontendAudio>, 'audioRef' | 'events'>
}
export interface IndexedAudioProps extends AudioProps {
  index: number
}
