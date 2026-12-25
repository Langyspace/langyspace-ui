import type {
  VocabularyCardOptions,
  VocabularyCardProps,
  VocabularyCardState,
} from './VocabularyCard.types'
import type { VocabularyItem } from './VocabularyGrid.types'

interface CardVisibility {
  hovered: boolean
  opened: boolean
  revealed: boolean
}

function isRevealed(
  { interaction, revealOnHover, showAll }: VocabularyCardOptions,
  { hovered, opened }: Omit<CardVisibility, 'revealed'>,
) {
  if (interaction === 'static' || showAll) return true
  return interaction !== 'listen' && (opened || (revealOnHover && hovered))
}

function isLabelOpen(
  id: string,
  {
    activeId,
    interaction,
    revealOnHover,
    revealVariant,
  }: VocabularyCardOptions,
  { hovered, revealed }: CardVisibility,
) {
  if (interaction === 'static') return true
  if (revealVariant === 'overlay') return revealed
  if (activeId !== undefined) return activeId === id && revealed
  return hovered && (revealOnHover || revealed)
}

/** A tooltip also shows the words already found and, on request, the first letters. */
function isTooltipOpen(
  { activeId, revealVariant, showAll, showInitial }: VocabularyCardOptions,
  { opened, revealed }: CardVisibility,
) {
  if (revealVariant !== 'tooltip') return false
  return (
    showAll || (activeId === undefined && opened) || (showInitial && !revealed)
  )
}

export function getVocabularyCardState(
  item: VocabularyItem,
  options: VocabularyCardOptions,
  hovered: boolean,
): VocabularyCardState {
  const opened = options.revealedIds.includes(item.id)
  const revealed = isRevealed(options, { hovered, opened })
  const visibility = { hovered, opened, revealed }
  const separateCaption =
    options.layout === 'cards' &&
    Boolean(item.imageUrl) &&
    item.visual === undefined &&
    item.symbol === undefined
  const balloonCaption = separateCaption && options.interaction === 'reveal'

  return {
    opened,
    revealed,
    completed: options.markRevealed && opened,
    separateCaption,
    balloonCaption,
    showChip:
      isLabelOpen(item.id, options, visibility) ||
      isTooltipOpen(options, visibility),
    fullCaption: balloonCaption || revealed,
  }
}

export function getVocabularyCardLabel(
  { item, options, position }: VocabularyCardProps,
  revealed: boolean,
) {
  const { imageAlt, translation, word } = item
  if (options.interaction === 'listen') {
    const answer = options.showAll ? `: ${word}` : ''
    return `${options.playLabel} ${imageAlt}${answer}`
  }
  if (!revealed) return `${options.revealLabel} ${position}: ${imageAlt}`
  return translation ? `${word}: ${translation}` : word
}

export function getVocabularyCardExpanded(
  id: string,
  { activeId, interaction, revealVariant, showAll }: VocabularyCardOptions,
  revealed: boolean,
) {
  if (interaction !== 'reveal') return undefined
  if (activeId === undefined || revealVariant !== 'tooltip') return revealed
  return showAll || (activeId === id && revealed)
}
