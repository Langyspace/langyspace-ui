import { useState } from 'react'
import { Button } from '../../../src/components/Button/Button'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { SceneExplorer } from '../../../src/components/InteractiveMaterial/SceneExplorer'
import room from './assets/christmas-room.webp'
import { vocabulary } from './vocabulary'

export function ChristmasVocabulary() {
  const [visited, setVisited] = useState<string[]>([])
  const [selected, setSelected] = useState<string>()
  const [translated, setTranslated] = useState(false)
  return (
    <SlidePage
      width={{ mediaAspectRatio: 1672 / 941 }}
      eyebrow="Christmas vocabulary"
      title="What’s in the room?"
      instruction="Name a decoration. Tap a dot to check the word and read an example."
      tools={
        <span aria-live="polite">
          {visited.length} / {vocabulary.length}
        </span>
      }
    >
      <SceneExplorer
        imageSizing="presentation"
        presentation="vocabulary"
        vocabularyTrigger="dot"
        imageUrl={room}
        imageAlt="A decorated Christmas tree and a fireplace in a snowy New York apartment."
        selectedId={selected}
        visitedIds={visited}
        onSelect={(id) => {
          setSelected(selected === id ? undefined : id)
          setTranslated(false)
          setVisited((old) => (old.includes(id) ? old : [...old, id]))
        }}
        onDismiss={() => setSelected(undefined)}
        hotspots={vocabulary.map(({ translation, ...word }) => ({
          ...word,
          prompt: word.label,
          summary: translated ? (
            <span lang="pt-BR">{translation}</span>
          ) : undefined,
          actions: (
            <Button
              variant="text"
              size="sm"
              aria-label={'Translate ' + word.label}
              aria-pressed={translated}
              onClick={() => setTranslated((t) => !t)}
            >
              PT
            </Button>
          ),
        }))}
      />
    </SlidePage>
  )
}
