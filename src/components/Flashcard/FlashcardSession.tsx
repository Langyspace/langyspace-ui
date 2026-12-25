import { useState } from 'react'
import { BackIcon } from '../../internal/PracticeSession/BackIcon'
import { FlashcardProgress } from './FlashcardProgress'
import { FlashcardStage } from './FlashcardStage'
import { FlashcardDeck } from './FlashcardDeck'
import { FlashcardGhost } from './FlashcardGhost'
import { FlashcardSwiper } from './FlashcardSwiper'
import { FlashcardFlip } from './FlashcardFlip'
import { FlashcardFace } from './FlashcardFace'
import { FlashcardRatingButton } from './FlashcardRatingButton'
import { getFrontContent, getImageKey } from './FlashcardSession.logic'
import {
  FlashcardSessionBack,
  FlashcardSessionFront,
} from './FlashcardSessionCard'
import type {
  FlashcardSessionProps,
  FlashcardSessionRatingsProps,
} from './FlashcardSession.types'
import * as S from './FlashcardSession.styles'

function SessionRatings({
  disabled,
  firstRatingRef,
  onRate,
  question,
  ratings,
  selectedGrade,
}: FlashcardSessionRatingsProps) {
  return (
    <S.Footer>
      <S.RateQuestion>{question}</S.RateQuestion>
      <S.RateRow>
        {ratings.map((rating, index) => (
          <FlashcardRatingButton
            key={rating.grade}
            ref={index === 0 ? firstRatingRef : undefined}
            grade={rating.grade}
            selected={selectedGrade === rating.grade}
            interval={rating.interval}
            aria-label={rating.ariaLabel}
            disabled={disabled}
            onClick={() => onRate?.(rating.grade)}
            type="button"
          >
            {rating.label}
          </FlashcardRatingButton>
        ))}
      </S.RateRow>
    </S.Footer>
  )
}

/** The Student session renderer. Products supply controlled data, audio and review actions. */
export function FlashcardSession({
  progress,
  backAction,
  card,
  flipped = false,
  onFlip,
  flipButtonRef,
  audio,
  labels,
  ratings,
  onRate,
  selectedGrade,
  firstRatingRef,
  disabled = false,
  ratingDisabled = false,
  exit,
  obscured,
  feedback,
  children,
  ...props
}: FlashcardSessionProps) {
  const [failedImage, setFailedImage] = useState<string>()
  const ghostsObscured = obscured ?? (flipped || Boolean(exit || feedback))
  return (
    <S.Root {...props} layout="session" data-ui-flashcard-session="true">
      <S.Header>
        <S.BackButton
          aria-label={backAction.label}
          onClick={backAction.onClick}
          type="button"
        >
          <BackIcon />
        </S.BackButton>
        <FlashcardProgress {...progress} />
      </S.Header>
      {card && (
        <>
          <FlashcardStage>
            <FlashcardDeck>
              {([2, 1] as const).map((layer) => (
                <FlashcardGhost
                  key={layer}
                  layer={layer}
                  obscured={ghostsObscured}
                  aria-hidden="true"
                />
              ))}
              <FlashcardSwiper
                key={card.id}
                exit={exit}
                aria-disabled={disabled || undefined}
              >
                <FlashcardFlip flipped={flipped}>
                  <FlashcardFace side="front">
                    <FlashcardSessionFront
                      audio={audio}
                      card={card}
                      disabled={disabled}
                      flipButtonRef={flipButtonRef}
                      front={getFrontContent(card, failedImage)}
                      labels={labels}
                      onFlip={onFlip}
                      onImageError={() => {
                        setFailedImage(getImageKey(card))
                      }}
                    />
                  </FlashcardFace>
                  <FlashcardFace side="back">
                    {flipped && (
                      <FlashcardSessionBack
                        audio={audio}
                        card={card}
                        disabled={disabled}
                      />
                    )}
                  </FlashcardFace>
                </FlashcardFlip>
              </FlashcardSwiper>
              {feedback}
            </FlashcardDeck>
          </FlashcardStage>
          {flipped && ratings && (
            <SessionRatings
              disabled={disabled || ratingDisabled}
              firstRatingRef={firstRatingRef}
              onRate={onRate}
              question={labels.rateQuestion}
              ratings={ratings}
              selectedGrade={selectedGrade}
            />
          )}
        </>
      )}
      {children}
    </S.Root>
  )
}
