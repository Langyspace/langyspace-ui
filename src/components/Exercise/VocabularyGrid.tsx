import type { MouseEvent } from 'react'
import { VocabularyControls } from './VocabularyControls'
import { Fragment, useId, useLayoutEffect, useRef, useState } from 'react'
import { PictureImage } from '../../internal/PictureImage'
import * as Styled from './VocabularyGrid.styles'
import { formatVocabularyHint } from './VocabularyGrid.utils'
import type { VocabularyGridProps } from './VocabularyGrid.types'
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
  const [hovered, setHovered] = useState<string>()
  const [selectedExampleId, setSelectedExampleId] = useState<string>()
  const clickedCardRef = useRef<HTMLButtonElement | null>(null)
  useLayoutEffect(() => {
    const card = clickedCardRef.current
    clickedCardRef.current = null
    const grid = card?.closest<HTMLElement>('[data-slide-native-scroll]')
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
  const captionId = useId()
  const sharedExample =
    examplePlacement === 'footer' && interaction === 'reveal'
  const imageCards = layout === 'cards' && items.some((item) => item.imageUrl)
  const stableCaptions =
    imageCards &&
    interaction !== 'listen' &&
    density === 'regular' &&
    examplePlacement === 'label' &&
    items.some((item) => item.example) &&
    items.every(
      (item) =>
        item.imageUrl && item.visual === undefined && item.symbol === undefined,
    )
  const Frame = stableCaptions ? Styled.VocabularyScroll : Fragment
  const selectedExample = sharedExample
    ? items.find(
        (item) =>
          item.id === selectedExampleId &&
          (showAll || revealedIds.includes(item.id)),
      )
    : undefined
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
  const vocabulary = (
    <Frame>
      <Styled.Vocabulary
        {...props}
        data-slide-native-scroll={
          imageCards && !stableCaptions ? 'true' : undefined
        }
        $imageCards={imageCards}
        $stableCaptions={stableCaptions}
        $count={items.length}
        $native={items.some((item) => item.visual !== undefined)}
        $columns={columns}
        $reference={layout === 'reference'}
        $regularScene={imageVariant === 'scene' && density === 'regular'}
      >
        {items.map((item, index) => {
          const separateCaption =
            layout === 'cards' &&
            Boolean(item.imageUrl) &&
            item.visual === undefined &&
            item.symbol === undefined
          const Artwork = separateCaption ? Styled.Artwork : Fragment
          const artworkProps = separateCaption
            ? {
                $scene: imageVariant === 'scene',
                $regular: density === 'regular',
                $imageAspectRatio: imageAspectRatio,
              }
            : {}
          const revealed =
            interaction === 'static' ||
            showAll ||
            (interaction !== 'listen' &&
              (revealedIds.includes(item.id) ||
                (revealOnHover && hovered === item.id)))
          const showLabel =
            interaction === 'static'
              ? true
              : revealVariant === 'overlay'
                ? revealed
                : activeId !== undefined
                  ? activeId === item.id && revealed
                  : hovered === item.id && (revealOnHover || revealed)
          const hint = item.initialHint ?? formatVocabularyHint(item.word)
          const showChip =
            showLabel ||
            (revealVariant === 'tooltip' &&
              (showAll ||
                (activeId === undefined && revealedIds.includes(item.id)) ||
                (showInitial && !revealed)))
          const showAnswer = showChip && revealed
          const hasAnswer = stableCaptions || revealed
          const answer = (
            <Styled.WordLabel
              $separateCaption={separateCaption}
              $native={item.visual !== undefined}
              $revealed={hasAnswer}
              $reference={layout === 'reference'}
              $hasExample={!sharedExample && hasAnswer && Boolean(item.example)}
              aria-hidden={stableCaptions && !showAnswer ? true : undefined}
              inert={stableCaptions && !showAnswer ? true : undefined}
            >
              <b>{hasAnswer ? item.word : hint}</b>
              {!sharedExample && hasAnswer && item.example ? (
                <Styled.WordExample>{item.example}</Styled.WordExample>
              ) : null}
              {hasAnswer && item.translation ? (
                <small>{item.translation}</small>
              ) : null}
            </Styled.WordLabel>
          )
          const preview = () => {
            if (
              interaction === 'reveal' &&
              revealOnHover &&
              !showAll &&
              !revealedIds.includes(item.id)
            )
              setHovered(item.id)
          }
          return (
            <Styled.Word
              as={interaction === 'static' ? 'figure' : 'button'}
              $native={item.visual !== undefined}
              $static={interaction === 'static'}
              $symbol={item.symbol !== undefined}
              $reference={layout === 'reference'}
              $separateCaption={separateCaption}
              $plain={surface === 'plain'}
              $completed={markRevealed && revealedIds.includes(item.id)}
              $scene={imageVariant === 'scene'}
              $regular={density === 'regular'}
              $imageAspectRatio={imageAspectRatio}
              key={item.id}
              data-selected-example={
                selectedExample?.id === item.id || undefined
              }
              aria-describedby={
                selectedExample?.id === item.id ? captionId : undefined
              }
              type={interaction === 'static' ? undefined : 'button'}
              aria-label={
                interaction === 'listen'
                  ? `${playLabel} ${item.imageAlt}${showAll ? `: ${item.word}` : ''}`
                  : revealed
                    ? item.translation
                      ? `${item.word}: ${item.translation}`
                      : item.word
                    : `${revealLabel} ${index + 1}: ${item.imageAlt}`
              }
              title={
                interaction === 'reveal' &&
                revealVariant === 'overlay' &&
                revealed &&
                onPlay
                  ? `${playLabel} ${item.word}`
                  : undefined
              }
              aria-expanded={
                interaction !== 'reveal'
                  ? undefined
                  : activeId !== undefined && revealVariant === 'tooltip'
                    ? showAll || (activeId === item.id && revealed)
                    : revealed
              }
              onPointerEnter={interaction === 'static' ? undefined : preview}
              onPointerLeave={() => {
                setHovered(undefined)
              }}
              onFocus={interaction === 'static' ? undefined : preview}
              onBlur={() => {
                setHovered(undefined)
              }}
              onClick={
                interaction === 'static'
                  ? undefined
                  : (event: MouseEvent<HTMLButtonElement>) => {
                      if (interaction === 'reveal') {
                        clickedCardRef.current = event.currentTarget
                        setSelectedExampleId(item.id)
                      }
                      if (interaction === 'reveal') onReveal?.(item.id)
                      onPlay?.(item.id)
                    }
              }
            >
              <Artwork {...artworkProps}>
                {item.visual ? (
                  <Styled.WordVisual>{item.visual}</Styled.WordVisual>
                ) : item.symbol !== undefined ? (
                  <Styled.WordSymbol aria-hidden="true">
                    {item.symbol}
                  </Styled.WordSymbol>
                ) : item.imageRegion && item.imageUrl ? (
                  <Styled.WordImageRegion
                    $scene={imageVariant === 'scene'}
                    $regular={density === 'regular'}
                    $aspect={
                      (item.imageRegion.sourceAspectRatio *
                        item.imageRegion.rows *
                        (item.imageRegion.columnSpan ?? 1)) /
                      (item.imageRegion.columns *
                        (item.imageRegion.rowSpan ?? 1))
                    }
                    aria-hidden="true"
                  >
                    <PictureImage
                      src={item.imageUrl}
                      alt=""
                      region={item.imageRegion}
                    />
                  </Styled.WordImageRegion>
                ) : (
                  <Styled.WordImage
                    $fit={imageFit}
                    $scene={imageVariant === 'scene'}
                    $regular={density === 'regular'}
                    src={item.imageUrl}
                    alt=""
                  />
                )}
                {item.badge ? (
                  <Styled.WordBadge $position={item.badgePosition}>
                    {item.badge}
                  </Styled.WordBadge>
                ) : null}
                {(interaction === 'reveal' && revealVariant === 'overlay') ||
                (markRevealed && revealedIds.includes(item.id)) ? (
                  <Styled.QuestionMark
                    $completed={markRevealed && revealedIds.includes(item.id)}
                    aria-hidden="true"
                  >
                    {markRevealed && revealedIds.includes(item.id) ? (
                      '✓'
                    ) : revealed ? (
                      onPlay ? (
                        <svg
                          data-vocabulary-replay="true"
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        >
                          <path d="M11 5 6 9H3v6h3l5 4zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />
                        </svg>
                      ) : (
                        '✓'
                      )
                    ) : showInitial ? (
                      (item.initialHint ?? item.word[0])
                    ) : (
                      '?'
                    )}
                  </Styled.QuestionMark>
                ) : null}
              </Artwork>
              {stableCaptions ? (
                <Styled.CaptionSlot>
                  {answer}
                  {showChip && !revealed ? (
                    <Styled.WordLabel $separateCaption $revealed={false}>
                      <b>{hint}</b>
                    </Styled.WordLabel>
                  ) : null}
                </Styled.CaptionSlot>
              ) : showChip ? (
                answer
              ) : null}
            </Styled.Word>
          )
        })}
      </Styled.Vocabulary>
    </Frame>
  )
  return (
    <Styled.VocabularySection>
      {vocabulary}
      {sharedExample ? (
        <Styled.ExampleFooter
          $columns={columns}
          $regularScene={imageVariant === 'scene' && density === 'regular'}
        >
          <Styled.SelectedExample
            id={captionId}
            role="status"
            aria-live="polite"
          >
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
          {vocabularyControls}
        </Styled.ExampleFooter>
      ) : controls ? (
        vocabularyControls
      ) : null}
    </Styled.VocabularySection>
  )
}
