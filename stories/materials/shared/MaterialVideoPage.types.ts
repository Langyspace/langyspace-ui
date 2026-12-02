import type { VideoExerciseProps } from '../../../src/components/InteractiveMaterial/VideoExercise.types'
import type { PromptExerciseProps } from './LessonExercises.types'

export interface MaterialVideoPageContent {
  title: string
  instruction: string
  eyebrow?: string
  video: NonNullable<VideoExerciseProps['youtube']>
  items: readonly (Omit<PromptExerciseProps['items'][number], 'action'> & {
    /** Verified second in the original video that contains the answer. */
    answerSeconds?: number
  })[]
}

export interface MaterialVideoPageProps {
  content: MaterialVideoPageContent
  active: boolean
  preload?: boolean
}
