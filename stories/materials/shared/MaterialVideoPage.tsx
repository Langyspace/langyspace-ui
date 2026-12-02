import { useCallback, useRef, useState } from 'react'
import { IconButton } from '../../../src/components/IconButton/IconButton'
import { useQuestionView } from '../../../src/components/Slide/useQuestionView'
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
  const media = useRef<HTMLElement>(null)
  const panels = useQuestionView(active)
  const [playFrom, setPlayFrom] = useState<(seconds: number) => void>()
  const onPlayFromChange = useCallback(
    (action: ((seconds: number) => void) | undefined) => {
      setPlayFrom(() => action)
    },
    [],
  )
  const items = content.items.map(
    ({ id, prompt, answer, cue, answerSeconds }) => {
      const item = { id, prompt, answer, cue }
      if (
        answerSeconds === undefined ||
        !Number.isFinite(answerSeconds) ||
        answerSeconds < content.video.startSeconds ||
        answerSeconds >= content.video.endSeconds
      )
        return item
      const time = `${Math.floor(answerSeconds / 60)}:${String(Math.floor(answerSeconds % 60)).padStart(2, '0')}`
      const label = `Play from ${time}`
      return {
        ...item,
        action: (
          <IconButton
            size="sm"
            aria-label={`${label}: ${item.prompt}`}
            title={label}
            disabled={!active || !playFrom}
            onClick={() => {
              playFrom?.(answerSeconds)
              if (panels.view === 'questions') {
                panels.setView('reference')
                requestAnimationFrame(() =>
                  media.current?.focus({ preventScroll: true }),
                )
              }
            }}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </IconButton>
        ),
      }
    },
  )
  return (
    <SlidePage
      density="compact"
      compactReference={{ label: 'Video', active, selection: panels }}
      eyebrow={content.eyebrow ?? 'Watch and talk'}
      title={content.title}
      instruction={content.instruction}
      questions={<PromptExercise density="compact" items={items} />}
    >
      <VideoExercise
        ref={media}
        tabIndex={-1}
        aria-label="Video"
        title={null}
        presentation="inline"
        playbackControls="replay-only"
        labels={{ replay: 'Recomeçar' }}
        youtube={content.video}
        active={active}
        preload={preload}
        onPlayFromChange={onPlayFromChange}
      />
    </SlidePage>
  )
}
