import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { Stack } from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { LessonHomeworkGallery } from './LessonHomeworkGallery'
import { ExposureIllustration } from './LessonHomeworkClosing.styles'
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
        title={exposureMission.title}
        instruction={
          <Stack>
            <span>{exposureMission.instruction}</span>
            {exposureMission.support ? (
              <span lang={exposureMission.support.lang}>
                {exposureMission.support.text}
              </span>
            ) : null}
          </Stack>
        }
      >
        <ExposureIllustration {...exposureMission.illustration} />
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
