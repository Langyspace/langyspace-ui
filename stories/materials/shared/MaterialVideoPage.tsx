import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { VideoExercise } from '../../../src/components/InteractiveMaterial/VideoExercise'
import { PromptExercise } from './LessonExercises'
import type { MaterialVideoPageProps } from './MaterialVideoPage.types'

/** Product composition only; the library owns layout, player and question interactions. */
export function MaterialVideoPage({
  content,
  active,
  preload = false,
}: MaterialVideoPageProps) {
  return (
    <SlidePage
      density="compact"
      columnAlignment="center"
      compactReference={{ label: 'Video', active }}
      eyebrow="Watch and talk"
      title={content.title}
      instruction={content.instruction}
      questions={
        <PromptExercise
          density="compact"
          items={content.items}
          data-slide-native-scroll="true"
        />
      }
    >
      <VideoExercise
        title={null}
        presentation="inline"
        playbackControls="replay-only"
        labels={{ replay: 'Recomeçar' }}
        youtube={content.video}
        active={active}
        preload={preload}
      />
    </SlidePage>
  )
}
