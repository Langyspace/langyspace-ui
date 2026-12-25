import type {
  FlashcardFrontContent,
  FlashcardSessionCard,
} from './FlashcardSession.types'

/** Identifies the picture of one card, so a failure never hides the next one. */
export const getImageKey = ({ id, image }: FlashcardSessionCard) =>
  image ? `${id}:${image.src}` : undefined

export function getFrontContent(
  card: FlashcardSessionCard,
  failedImage: string | undefined,
): FlashcardFrontContent {
  const hasPrompt = card.frontPrompt != null
  const symbol = hasPrompt ? undefined : card.symbol
  const usesImage = hasPrompt ? card.imageSupportsPrompt : !symbol
  const image =
    usesImage && failedImage !== getImageKey(card) ? card.image : undefined
  const hasVisual = Boolean(image || symbol || card.emoji)

  return {
    image,
    symbol,
    visualOnly: !hasPrompt && Boolean(card.hideFrontText) && hasVisual,
    promptOnly: hasPrompt && !image,
  }
}
