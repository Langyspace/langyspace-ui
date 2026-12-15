import { Suspense, useState, type ComponentProps } from 'react'
import {
  Number,
  Prompt,
  PromptQuestion,
} from '../../../src/components/Exercise/PromptList.styles'
import { Stack } from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { getExposureMission } from './exposureMissions'
import {
  LessonHomeworkGallery,
  OptionalGrammarQuiz,
} from './LessonHomeworkGallery'
import { ExposureSteps } from './LessonHomeworkClosing.styles'

export function LessonHomeworkClosing({
  materialKey,
  active,
  mode = 'assign',
  previousLessonTitle,
  title = 'Class complete — your homework',
  instruction = 'Complete the two activities, then send Teacher a voice note about today’s topic',
}: ComponentProps<typeof LessonHomeworkGallery> & {
  previousLessonTitle?: string
  title?: string
  instruction?: string
}) {
  const review = mode === 'review'
  const [visitedMaterial, setVisitedMaterial] = useState<string>()
  if (review && active && visitedMaterial !== materialKey) {
    setVisitedMaterial(materialKey)
  }
  const showActivity = !review || active || visitedMaterial === materialKey
  const eyebrow = review ? previousLessonTitle || 'Last lesson' : 'After class'
  const reviewInstruction = materialKey.startsWith('a1-')
    ? 'Choose one activity. Show me a question or say one word from it'
    : 'Which activities did you try? Share one thing you learned or found difficult'
  const mission = getExposureMission(materialKey)
  if (mission) {
    return (
      <SlidePage
        layout="split"
        columns={2}
        lang="en"
        eyebrow={eyebrow}
        title={review ? 'Homework review' : mission.title}
        instruction={
          <Stack>
            <span>
              {review ? mission.reviewInstruction : mission.instruction}
            </span>
            <ExposureSteps role="list" lang={mission.steps.lang}>
              {mission.steps.items.map((step, index) => (
                <Prompt key={step} $compact>
                  <PromptQuestion>
                    <Number aria-hidden="true">{index + 1}</Number>
                    <p>{step}</p>
                  </PromptQuestion>
                </Prompt>
              ))}
            </ExposureSteps>
            {!review && (
              <OptionalGrammarQuiz active={active} materialKey={materialKey} />
            )}
          </Stack>
        }
      >
        {showActivity && (
          <Suspense fallback={null}>
            <mission.Visual />
          </Suspense>
        )}
      </SlidePage>
    )
  }
  return (
    <SlidePage
      columns={3}
      density="compact"
      eyebrow={eyebrow}
      title={review ? 'Homework review' : title}
      instruction={review ? reviewInstruction : instruction}
    >
      {showActivity && (
        <LessonHomeworkGallery
          materialKey={materialKey}
          active={active}
          mode={mode}
        />
      )}
    </SlidePage>
  )
}
