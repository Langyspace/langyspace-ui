import type { ComponentPropsWithRef, ReactNode, Ref } from 'react'
import type { PictureRegion } from '../../internal/PictureImage.types'
import type { FlashcardProgressProps } from './FlashcardProgress.types'
import type { FlashcardGrade } from './FlashcardRatingButton.types'
import type { FlashcardSwiperExit } from './FlashcardSwiper.types'

/** Display data only. Scheduling, media sources and persistence belong to the consumer. */
export interface FlashcardSessionCard {
  id: string
  word: ReactNode
  phonetic?: ReactNode
  translation: ReactNode
  example?: ReactNode
  backExample?: ReactNode
  /** A retrieval cue shown instead of the term, phonetic and revealing example on the front. */
  frontPrompt?: ReactNode
  /** Explicitly reviewed picture that supports a retrieval sentence without spelling out its answer. */
  imageSupportsPrompt?: boolean
  /** Keep the term and examples on the back when an image or symbol is the retrieval cue. */
  hideFrontText?: boolean
  image?: { src: string; alt?: string; region?: PictureRegion }
  /** A literal symbol to identify aloud, for example a digit. */
  symbol?: string
  emoji?: ReactNode
}

export interface FlashcardSessionProps extends Omit<
  ComponentPropsWithRef<'section'>,
  'onPlay'
> {
  progress: FlashcardProgressProps
  backAction: { label: string; onClick: () => void }
  card?: FlashcardSessionCard
  flipped?: boolean
  onFlip?: () => void
  flipButtonRef?: Ref<HTMLButtonElement>
  audio?: {
    label: string
    playing?: boolean
    onFrontPlay: () => void
    onBackPlay: () => void
  }
  labels: { flip: string; flipHint: string; rateQuestion: string }
  ratings?: readonly {
    grade: FlashcardGrade
    label: string
    interval: ReactNode
    ariaLabel?: string
  }[]
  onRate?: (grade: FlashcardGrade) => void
  selectedGrade?: FlashcardGrade
  firstRatingRef?: Ref<HTMLButtonElement>
  disabled?: boolean
  ratingDisabled?: boolean
  exit?: FlashcardSwiperExit | null
  obscured?: boolean
  feedback?: ReactNode
}

/** What the front of a card shows, after the picture had a chance to load. */
export interface FlashcardFrontContent {
  image?: FlashcardSessionCard['image']
  symbol?: string
  /** The picture alone is the question. */
  visualOnly: boolean
  /** The sentence alone is the question. */
  promptOnly: boolean
}

export type FlashcardSessionFrontProps = Required<
  Pick<FlashcardSessionProps, 'card' | 'disabled' | 'labels'>
> &
  Pick<FlashcardSessionProps, 'audio' | 'flipButtonRef' | 'onFlip'> & {
    front: FlashcardFrontContent
    onImageError: () => void
  }

export type FlashcardSessionBackProps = Required<
  Pick<FlashcardSessionProps, 'card' | 'disabled'>
> &
  Pick<FlashcardSessionProps, 'audio'>

export type FlashcardSessionRatingsProps = Required<
  Pick<FlashcardSessionProps, 'disabled' | 'ratings'>
> &
  Pick<FlashcardSessionProps, 'firstRatingRef' | 'onRate' | 'selectedGrade'> & {
    question: string
  }
