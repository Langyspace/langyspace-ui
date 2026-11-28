import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { Stack } from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import {
  Number,
  Prompt,
  PromptQuestion,
} from '../../../src/components/Exercise/PromptList.styles'
import { LessonHomeworkGallery } from './LessonHomeworkGallery'
import * as S from './LessonHomeworkClosing.styles'
import type { LessonExposureMission } from './LessonHomeworkClosing.types'

export function LessonHomeworkClosing({
  materialKey,
  active,
  exposureMission,
}: {
  materialKey: string
  active: boolean
  exposureMission?: LessonExposureMission
}) {
  if (exposureMission)
    return (
      <SlidePage
        layout="split"
        columns={2}
        lang="en"
        eyebrow="After class"
        title={exposureMission.title}
        instruction={
          <Stack>
            <span>{exposureMission.instruction}</span>
            {exposureMission.support ? (
              <span lang={exposureMission.support.lang}>
                {exposureMission.support.text}
              </span>
            ) : null}
            {exposureMission.steps?.items.length ? (
              <S.ExposureSteps role="list" lang={exposureMission.steps.lang}>
                {exposureMission.steps.items.map((step, index) => (
                  <Prompt key={step} $compact>
                    <PromptQuestion>
                      <Number aria-hidden="true">{index + 1}</Number>
                      <p>{step}</p>
                    </PromptQuestion>
                  </Prompt>
                ))}
              </S.ExposureSteps>
            ) : null}
          </Stack>
        }
      >
        {exposureMission.mediaFrame === 'youtube' ? (
          <S.VideoFrame>
            <S.VideoMasthead>
              <S.YouTubeMark aria-hidden="true">
                <SimulationIcon name="play" />
              </S.YouTubeMark>
              YouTube
            </S.VideoMasthead>
            <S.ExposureIllustration {...exposureMission.illustration} />
          </S.VideoFrame>
        ) : (
          <S.ExposureIllustration {...exposureMission.illustration} />
        )}
      </SlidePage>
    )

  return (
    <SlidePage
      columns={3}
      density="compact"
      eyebrow="After class"
      title="Class complete — your homework"
      instruction="Complete the two activities, then send Teacher a voice note about today’s topic"
    >
      <LessonHomeworkGallery materialKey={materialKey} active={active} />
    </SlidePage>
  )
}
