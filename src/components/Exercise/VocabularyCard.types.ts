import type {
  VocabularyGridProps,
  VocabularyItem,
} from './VocabularyGrid.types'

type ResolvedOption =
  | 'density'
  | 'imageVariant'
  | 'interaction'
  | 'layout'
  | 'markRevealed'
  | 'playLabel'
  | 'revealLabel'
  | 'revealOnHover'
  | 'revealVariant'
  | 'showAll'
  | 'showInitial'
  | 'surface'

/** What every card of a grid shares, with the defaults already applied. */
export type VocabularyCardOptions = Required<
  Pick<VocabularyGridProps, ResolvedOption>
> &
  Pick<
    VocabularyGridProps,
    | 'activeId'
    | 'imageAspectRatio'
    | 'imageFit'
    | 'onPlay'
    | 'onReveal'
    | 'revealedIds'
  > & {
    /** The examples of all cards share one footer instead of their labels. */
    sharedExample: boolean
  }

export interface VocabularyCardProps {
  item: VocabularyItem
  position: number
  options: VocabularyCardOptions
  hovered: boolean
  /** The shared caption, only for the card it describes. */
  captionId?: string
  onHoverChange: (id?: string) => void
  /** A card with its own balloon does not need to be kept in view. */
  onSelect: (id: string, cardToKeepInView?: HTMLButtonElement) => void
}

export interface VocabularyCardState {
  /** The person already opened this card. */
  opened: boolean
  revealed: boolean
  completed: boolean
  /** The caption sits below the picture instead of over it. */
  separateCaption: boolean
  balloonCaption: boolean
  showChip: boolean
  fullCaption: boolean
}

export interface VocabularyCardPartProps {
  item: VocabularyItem
  options: VocabularyCardOptions
  state: VocabularyCardState
}

export interface VocabularyCardCaptionProps extends VocabularyCardPartProps {
  hint: string
}
