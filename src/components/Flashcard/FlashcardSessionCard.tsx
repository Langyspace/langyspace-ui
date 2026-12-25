import { PictureImage } from '../../internal/PictureImage'
import { FlipHintIcon } from '../../internal/PracticeSession/BackIcon'
import { FlashcardFront } from './FlashcardFront'
import { FlashcardBack } from './FlashcardBack'
import { FlashcardImagePanel } from './FlashcardImagePanel'
import { FlashcardWord } from './FlashcardWord'
import { FlashcardAudioButton } from './FlashcardAudioButton'
import { FlashcardFlipButton } from './FlashcardFlipButton'
import { FlashcardFlipHint } from './FlashcardFlipHint'
import type {
  FlashcardSessionBackProps,
  FlashcardSessionFrontProps,
} from './FlashcardSession.types'
import * as S from './FlashcardSession.styles'

function FrontPicture({
  front: { image },
  onImageError,
}: Pick<FlashcardSessionFrontProps, 'front' | 'onImageError'>) {
  if (!image) return null
  const { alt = '', region, src } = image
  return region ? (
    <S.RegionPicture>
      <PictureImage src={src} alt={alt} region={region} />
    </S.RegionPicture>
  ) : (
    <S.Picture
      src={src}
      alt={alt}
      aria-hidden={!alt || undefined}
      onError={onImageError}
    />
  )
}

function FrontAudio({
  audio,
  disabled,
  front,
}: Pick<FlashcardSessionFrontProps, 'audio' | 'disabled' | 'front'>) {
  if (!audio) return null
  return (
    <FlashcardAudioButton
      placement={front.promptOnly ? 'term' : 'image'}
      label={audio.label}
      playing={audio.playing}
      onClick={audio.onFrontPlay}
      disabled={disabled}
    />
  )
}

function FrontText({
  audio,
  card,
  disabled,
  front,
}: Pick<FlashcardSessionFrontProps, 'audio' | 'card' | 'disabled' | 'front'>) {
  if (card.frontPrompt != null)
    return (
      <S.PromptZone>
        <S.PromptText>{card.frontPrompt}</S.PromptText>
        {front.promptOnly ? (
          <FrontAudio audio={audio} disabled={disabled} front={front} />
        ) : null}
      </S.PromptZone>
    )
  if (front.visualOnly) return null
  return (
    <FlashcardWord phonetic={card.phonetic} example={card.example}>
      {card.word}
    </FlashcardWord>
  )
}

/** The question side: a picture, a symbol or a sentence to complete. */
export function FlashcardSessionFront({
  audio,
  card,
  disabled,
  flipButtonRef,
  front,
  labels,
  onFlip,
  onImageError,
}: FlashcardSessionFrontProps) {
  const { image, promptOnly, symbol, visualOnly } = front
  return (
    <FlashcardFront data-prompt-only={promptOnly || undefined}>
      <FlashcardFlipButton
        ref={flipButtonRef}
        label={labels.flip}
        onClick={onFlip}
        disabled={disabled}
      />
      {!promptOnly && (
        <FlashcardImagePanel
          data-visual-only={visualOnly || undefined}
          emoji={!image && !symbol ? (card.emoji ?? '💬') : undefined}
        >
          {symbol && <S.CardSymbol>{symbol}</S.CardSymbol>}
          <FrontPicture front={front} onImageError={onImageError} />
          <FrontAudio audio={audio} disabled={disabled} front={front} />
        </FlashcardImagePanel>
      )}
      <FrontText audio={audio} card={card} disabled={disabled} front={front} />
      <FlashcardFlipHint aria-hidden="true">
        <FlipHintIcon />
        {labels.flipHint}
      </FlashcardFlipHint>
    </FlashcardFront>
  )
}

export function FlashcardSessionBack({
  audio,
  card,
  disabled,
}: FlashcardSessionBackProps) {
  return (
    <FlashcardBack
      term={
        <>
          {audio && (
            <FlashcardAudioButton
              placement="term"
              label={audio.label}
              playing={audio.playing}
              onClick={audio.onBackPlay}
              disabled={disabled}
            />
          )}
          {card.word}
        </>
      }
      phonetic={card.phonetic}
      translation={card.translation}
      example={card.backExample}
    />
  )
}
