import type { MouseEvent } from 'react'
import { PictureImage } from '../../internal/PictureImage'
import {
  getVocabularyCardExpanded,
  getVocabularyCardLabel,
  getVocabularyCardState,
} from './VocabularyCard.logic'
import * as Styled from './VocabularyGrid.styles'
import { formatVocabularyHint } from './VocabularyGrid.utils'
import type {
  VocabularyCardCaptionProps,
  VocabularyCardPartProps,
  VocabularyCardProps,
} from './VocabularyCard.types'

function CardPicture({
  item,
  options,
}: Omit<VocabularyCardPartProps, 'state'>) {
  const { imageRegion, imageUrl, symbol, visual } = item
  const scene = options.imageVariant === 'scene'
  const regular = options.density === 'regular'
  if (visual) return <Styled.WordVisual>{visual}</Styled.WordVisual>
  if (symbol !== undefined)
    return <Styled.WordSymbol aria-hidden="true">{symbol}</Styled.WordSymbol>
  if (!imageRegion || !imageUrl)
    return (
      <Styled.WordImage
        $fit={options.imageFit}
        $scene={scene}
        $regular={regular}
        src={imageUrl}
        alt=""
      />
    )
  const { columnSpan = 1, columns, rowSpan = 1, rows } = imageRegion
  return (
    <Styled.WordImageRegion
      $scene={scene}
      $regular={regular}
      $aspect={
        (imageRegion.sourceAspectRatio * rows * columnSpan) /
        (columns * rowSpan)
      }
      aria-hidden="true"
    >
      <PictureImage src={imageUrl} alt="" region={imageRegion} />
    </Styled.WordImageRegion>
  )
}

function ReplayIcon() {
  return (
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
  )
}

function getMark({ item, options, state }: VocabularyCardPartProps) {
  if (state.completed) return '✓'
  if (state.revealed) return options.onPlay ? <ReplayIcon /> : '✓'
  return options.showInitial ? (item.initialHint ?? item.word[0]) : '?'
}

function CardArtwork(props: VocabularyCardPartProps) {
  const { item, options, state } = props
  const marked =
    state.completed ||
    (options.interaction === 'reveal' && options.revealVariant === 'overlay')
  const artwork = (
    <>
      <CardPicture item={item} options={options} />
      {item.badge ? (
        <Styled.WordBadge $position={item.badgePosition}>
          {item.badge}
        </Styled.WordBadge>
      ) : null}
      {marked ? (
        <Styled.QuestionMark $completed={state.completed} aria-hidden="true">
          {getMark(props)}
        </Styled.QuestionMark>
      ) : null}
    </>
  )
  return state.separateCaption ? (
    <Styled.Artwork
      $scene={options.imageVariant === 'scene'}
      $regular={options.density === 'regular'}
      $imageAspectRatio={options.imageAspectRatio}
    >
      {artwork}
    </Styled.Artwork>
  ) : (
    artwork
  )
}

function WordCaption({
  hint,
  item,
  options,
  state,
}: VocabularyCardCaptionProps) {
  const { balloonCaption, fullCaption, revealed, showChip } = state
  const hidden = (balloonCaption && !(showChip && revealed)) || undefined
  const example =
    !options.sharedExample && fullCaption ? item.example : undefined
  return (
    <Styled.WordLabel
      $separateCaption={state.separateCaption}
      $native={item.visual !== undefined}
      $revealed={fullCaption}
      $reference={options.layout === 'reference'}
      $hasExample={Boolean(example)}
      aria-hidden={hidden}
      inert={hidden}
    >
      <b>{fullCaption ? item.word : hint}</b>
      {example ? <Styled.WordExample>{example}</Styled.WordExample> : null}
      {fullCaption && item.translation ? (
        <small>{item.translation}</small>
      ) : null}
    </Styled.WordLabel>
  )
}

/** Both captions of a balloon stay mounted, so the card keeps its size when it opens. */
function CardCaptions(props: VocabularyCardPartProps) {
  const { item, state } = props
  const hint = item.initialHint ?? formatVocabularyHint(item.word)
  const hintHidden = !state.showChip || state.revealed || undefined
  return (
    <>
      {state.balloonCaption || state.showChip ? (
        <WordCaption {...props} hint={hint} />
      ) : null}
      {state.balloonCaption ? (
        <Styled.WordLabel
          $separateCaption
          $revealed={false}
          aria-hidden={hintHidden}
          inert={hintHidden}
        >
          <b>{hint}</b>
        </Styled.WordLabel>
      ) : null}
    </>
  )
}

/** One picture of the grid, with the word it hides. */
export function VocabularyCard(props: VocabularyCardProps) {
  const { captionId, hovered, item, options, onHoverChange, onSelect } = props
  const { interaction, onPlay, onReveal } = options
  const state = getVocabularyCardState(item, options, hovered)
  const { balloonCaption, revealed } = state
  const parts = { item, options, state }
  const preview = () => {
    const waiting = !options.showAll && !state.opened
    if (interaction === 'reveal' && options.revealOnHover && waiting)
      onHoverChange(item.id)
  }
  const endPreview = () => {
    onHoverChange(undefined)
  }
  const activate = (event: MouseEvent<HTMLButtonElement>) => {
    if (interaction === 'reveal') {
      onSelect(item.id, balloonCaption ? undefined : event.currentTarget)
      onReveal?.(item.id)
    }
    onPlay?.(item.id)
  }
  const replayable =
    interaction === 'reveal' &&
    options.revealVariant === 'overlay' &&
    revealed &&
    onPlay
  const element =
    interaction === 'static'
      ? ({ as: 'figure' } as const)
      : ({
          as: 'button',
          type: 'button',
          onPointerEnter: preview,
          onFocus: preview,
          onClick: activate,
        } as const)
  return (
    <Styled.Word
      {...element}
      $native={item.visual !== undefined}
      $static={interaction === 'static'}
      $symbol={item.symbol !== undefined}
      $reference={options.layout === 'reference'}
      $separateCaption={state.separateCaption}
      $plain={options.surface === 'plain'}
      $completed={state.completed}
      $scene={options.imageVariant === 'scene'}
      $regular={options.density === 'regular'}
      $imageAspectRatio={options.imageAspectRatio}
      data-vocabulary-balloon={balloonCaption || undefined}
      data-selected-example={captionId === undefined ? undefined : true}
      aria-describedby={captionId}
      aria-label={getVocabularyCardLabel(props, revealed)}
      title={replayable ? `${options.playLabel} ${item.word}` : undefined}
      aria-expanded={getVocabularyCardExpanded(item.id, options, revealed)}
      onPointerLeave={endPreview}
      onBlur={endPreview}
    >
      <CardArtwork {...parts} />
      <CardCaptions {...parts} />
    </Styled.Word>
  )
}
