import type { ChoiceExerciseProps } from './LessonExercises.types'

export interface ClassroomChoice extends Pick<
  ChoiceExerciseProps,
  'correctIndex' | 'options'
> {
  id: string
  title: string
  instruction: string
  image: { src: string; alt: string }
}
