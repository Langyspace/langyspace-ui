import type { RightOrWrongChoice } from '@langyspace/ui'
import type { ReviewedSpeech } from '../shared/ReviewedLesson.types'

export interface A101RightOrWrongItem {
  id: string
  sentence: string
  correctChoice: RightOrWrongChoice
  correction?: string
  reason: string
  audioId: string
  audioText: string
}

export interface A101RightOrWrongProps {
  speech: ReviewedSpeech
}
