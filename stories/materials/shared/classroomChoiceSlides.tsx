import { SlidePage } from '../../../src/components/Slide/SlidePage'
import type { SlideDeckPage } from '../../../src/components/Slide/SlideDeck.types'
import { ChoiceExercise } from './LessonExercises'
import type { ClassroomChoice } from './classroomChoiceSlides.types'

export function classroomChoiceSlides(
  choices: readonly ClassroomChoice[],
  images: Record<string, string>,
  {
    width = 'focused',
    eyebrow = 'Speaking practice',
  }: {
    width?: 'focused' | 'standard'
    eyebrow?: string
  } = {},
): readonly SlideDeckPage[] {
  return choices.map((choice, index) => {
    const src = images[`./assets/${choice.image.src}.webp`]
    if (!src)
      throw new Error(`Missing choice illustration: ${choice.image.src}`)
    return {
      id: choice.id,
      label: choice.title,
      content: (
        <SlidePage
          columns={width === 'focused' ? 1 : undefined}
          width={width}
          density={width === 'standard' ? 'compact' : undefined}
          eyebrow={eyebrow}
          title={choice.title}
          instruction={choice.instruction}
        >
          <ChoiceExercise
            presentation="warmup"
            warmupWidth={width}
            counter={`${index + 1}/${choices.length}`}
            question={choice.title}
            options={choice.options}
            correctIndex={choice.correctIndex}
            image={{ ...choice.image, src }}
          />
        </SlidePage>
      ),
    }
  })
}

export function insertClassroomChoicesAfter<T>(
  items: readonly T[],
  choices: readonly T[],
  anchor: string,
  getId: (item: T) => string,
): T[] {
  const index = items.findIndex((item) => getId(item) === anchor)
  if (index < 0) throw new Error(`Missing classroom choice anchor: ${anchor}`)
  return [...items.slice(0, index + 1), ...choices, ...items.slice(index + 1)]
}
