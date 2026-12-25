import { VocabularyControls } from './VocabularyControls'
import { useId, useLayoutEffect, useRef, useState } from 'react'
import { VocabularyCard } from './VocabularyCard'
import * as Styled from './VocabularyGrid.styles'
import type { VocabularyGridProps } from './VocabularyGrid.types'
function useVocabularySelection(
  revealedIds: VocabularyGridProps['revealedIds'],
  showAll: boolean,
  controls: VocabularyGridProps['controls'],
) {
  const [hovered, setHovered] = useState<string>()
  const [selectedExampleId, setSelectedExampleId] = useState<string>()
  const clickedCardRef = useRef<HTMLButtonElement | null>(null)
  useLayoutEffect(() => {
    const card = clickedCardRef.current
    clickedCardRef.current = null
    const grid = card?.parentElement
    if (!card || !grid || grid.scrollHeight <= grid.clientHeight) return
    const picture = card.getBoundingClientRect()
    const viewport = grid.getBoundingClientRect()
    const scale = viewport.height / grid.offsetHeight
    if (!scale) return
    // Keep the new caption in view without scrolling the surrounding lesson or iframe.
    if (picture.top < viewport.top || picture.height >= viewport.height) {
      grid.scrollTop += (picture.top - viewport.top) / scale
    } else if (picture.bottom > viewport.bottom) {
      grid.scrollTop += (picture.bottom - viewport.bottom) / scale
    }
  }, [revealedIds, selectedExampleId, showAll])
  const vocabularyControls = controls ? (
    <VocabularyControls
      {...controls}
      onReset={
        controls.onReset
          ? () => {
              setHovered(undefined)
              setSelectedExampleId(undefined)
              controls.onReset?.()
            }
          : undefined
      }
    />
  ) : null

  return {
    hovered,
    setHovered,
    selectedExampleId,
    selectCard: (id: string, cardToKeepInView?: HTMLButtonElement) => {
      if (cardToKeepInView) clickedCardRef.current = cardToKeepInView
      setSelectedExampleId(id)
    },
    vocabularyControls,
  }
}

function renderExampleCaption(
  captionId: string,
  selectedExample: VocabularyGridProps['items'][number] | undefined,
) {
  return (
    <Styled.SelectedExample id={captionId} role="status" aria-live="polite">
      {selectedExample ? (
        <>
          <b>{selectedExample.word}</b>
          {selectedExample.example ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{selectedExample.example}</span>
            </>
          ) : null}
        </>
      ) : null}
    </Styled.SelectedExample>
  )
}
export function VocabularyGrid({
  items,
  controls,
  surface = 'card',
  interaction = 'reveal',
  layout = 'cards',
  revealedIds,
  onReveal,
  onPlay,
  showAll = false,
  showInitial = false,
  revealOnHover = false,
  imageVariant = 'isolated',
  imageFit,
  imageAspectRatio,
  columns,
  density = 'compact',
  examplePlacement = 'label',
  revealVariant = 'overlay',
  revealLabel = 'Mostrar palavra',
  playLabel = 'Listen to',
  activeId,
  markRevealed = false,
  ...props
}: VocabularyGridProps) {
  const {
    hovered,
    setHovered,
    selectedExampleId,
    selectCard,
    vocabularyControls,
  } = useVocabularySelection(revealedIds, showAll, controls)
  const captionId = useId()
  const sharedExample =
    examplePlacement === 'footer' && interaction === 'reveal'
  const imageCards = layout === 'cards' && items.some((item) => item.imageUrl)
  const fitInSlide = interaction === 'reveal' && items.length <= 6
  const selectedExample = sharedExample
    ? items.find(
        (item) =>
          item.id === selectedExampleId &&
          (showAll || revealedIds.includes(item.id)),
      )
    : undefined
  const options = {
    activeId,
    density,
    imageAspectRatio,
    imageFit,
    imageVariant,
    interaction,
    layout,
    markRevealed,
    onPlay,
    onReveal,
    playLabel,
    revealedIds,
    revealLabel,
    revealOnHover,
    revealVariant,
    sharedExample,
    showAll,
    showInitial,
    surface,
  }
  return (
    <Styled.VocabularySection>
      <Styled.Vocabulary
        {...props}
        data-vocabulary-image-grid={imageCards || undefined}
        data-slide-native-scroll={
          imageCards && !fitInSlide ? 'true' : undefined
        }
        $count={items.length}
        $native={items.some((item) => item.visual !== undefined)}
        $columns={columns}
        $reference={layout === 'reference'}
        $regularScene={imageVariant === 'scene' && density === 'regular'}
      >
        {items.map((item, index) => (
          <VocabularyCard
            key={item.id}
            item={item}
            position={index + 1}
            options={options}
            hovered={hovered === item.id}
            captionId={selectedExample?.id === item.id ? captionId : undefined}
            onHoverChange={setHovered}
            onSelect={selectCard}
          />
        ))}
      </Styled.Vocabulary>
      {sharedExample ? (
        <Styled.ExampleFooter
          $columns={columns}
          $regularScene={imageVariant === 'scene' && density === 'regular'}
        >
          {renderExampleCaption(captionId, selectedExample)}
          {vocabularyControls}
        </Styled.ExampleFooter>
      ) : (
        vocabularyControls
      )}
    </Styled.VocabularySection>
  )
}
