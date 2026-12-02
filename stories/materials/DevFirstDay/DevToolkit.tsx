import { useState } from 'react'
import { SceneExplorer } from '../../../src/components/InteractiveMaterial/SceneExplorer'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { usePracticePlayback } from '../shared/usePracticePlayback'
import { devRecordings } from './DevFirstDay.recordings'
import source from './DevFirstDay.content.json'
import scene from './assets/scene-work-toolkit-concepts.webp'

const recordingId = (id: string) =>
  id === 'V.0' ? 'ACCOUNT.VS.0' : id.replace('V.', 'VS.')
// Place each word just below the evidence inside its object.
const anchors = new Map<string, readonly [number, number]>([
  ['task', [20, 91]],
  ['access', [50, 91]],
  ['blocker', [52, 43]],
  ['deadline', [21, 43]],
  ['update', [84, 43]],
  ['feedback', [81, 91]],
] as const)
const hotspots = source.vocabulary.map((item) => {
  const [xPercent, yPercent] = anchors.get(item.word)!
  return {
    id: item.id,
    xPercent,
    yPercent,
    label: item.word,
    example: item.example,
    prompt: null,
  }
})

export function DevToolkit({ active }: { active: boolean }) {
  const [selectedId, select] = useState<string>()
  const audio = usePracticePlayback(active, devRecordings)
  return (
    <Common.Stack>
      <SceneExplorer
        imageUrl={scene}
        imageAlt="A developer’s desk with a flagged calendar date, a halted workflow, a progress message, a task board, an unlocked permission screen and an annotated login sketch"
        imageSizing="presentation"
        presentation="vocabulary"
        vocabularyTrigger="label"
        hotspots={hotspots}
        selectedId={selectedId}
        visitedIds={[]}
        playingId={
          audio.paused
            ? undefined
            : source.vocabulary.find(
                (item) => recordingId(item.id) === audio.playingId,
              )?.id
        }
        onSelect={select}
        onDismiss={() => select(undefined)}
        onPlayHotspot={(id) => {
          const clip = devRecordings.find(
            (item) => item.id === recordingId(id),
          )!
          audio.play(clip.id, clip.text)
        }}
        labels={{ initial: '', play: 'Listen again' }}
      />
      {audio.error && <Common.Hint role="alert">{audio.error}</Common.Hint>}
    </Common.Stack>
  )
}
