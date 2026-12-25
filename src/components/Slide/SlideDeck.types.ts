import type { ComponentPropsWithRef, ReactNode, RefObject } from 'react'

export interface SlideGestureOptions {
  viewportRef: RefObject<HTMLDivElement | null>
  idsKey: string
  navigationMode: 'pages' | 'continuous'
  onStep: (direction: 1 | -1) => void
}

export interface SlideMovementTarget {
  pageId: string
  alignEnd: boolean
}

export interface SlideTouchGesture {
  id: number
  x: number
  y: number
  lastY: number
  axis?: 'vertical' | 'horizontal'
  direction?: 1 | -1
  consumedContent: boolean
  native: boolean
  moving: boolean
}

export interface SlideDeckPage {
  /** Stable lesson page identity; never use a position as the id. */
  id: string
  label: string
  content: ReactNode
}

export interface SlideDeckProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'onChange'
> {
  pages: readonly SlideDeckPage[]
  /** Requests a page. The onPageChange callback also reports pages reached by scrolling. */
  pageId?: string
  onPageChange?: (pageId: string) => void
  label: string
  /** Product-owned exit action. When supplied, Back stays visible on every page. */
  onBack?: () => void
  previousPageLabel?: string
  /** Accessible name for the persistent control that returns to the first page. */
  firstPageLabel?: string
  /** Page gestures by default; continuous mode keeps native document scrolling without page controls. */
  navigationMode?: 'pages' | 'continuous'
  /** Product-owned actions such as fullscreen, without duplicating the slide layout. */
  actions?: ReactNode
  /** Show the shared answer-sound toggle; spoken lesson audio is independent. */
  feedbackSounds?: boolean
  feedbackSoundsLabel?: string
  /** Optional controlled appearance switch, placed immediately before the sound control. */
  themeToggle?: {
    mode: 'dark' | 'light'
    onToggle: () => void
  }
  /** Nonmodal material overlays, such as controlled notes, within the deck's viewport. */
  overlay?: ReactNode
}

export interface SlideDeckPageProps {
  page: SlideDeckPage
  current: boolean
  /** One page at a time, instead of a continuous document. */
  paged: boolean
}

export interface SlideDeckBackProps {
  atFirst: boolean
  children: ReactNode
  onBack?: () => void
  onStepBack: () => void
}

export type SlideThemeToggleProps = NonNullable<SlideDeckProps['themeToggle']>

export interface SlideSoundToggleProps {
  label: string
}

export interface SlidePageControlsProps {
  count: number
  firstPageLabel: string
  index: number
  onGoToIndex: (index: number) => void
  onStep: (direction: 1 | -1) => void
  paged: boolean
}

export interface SlideJumpOptions {
  behavior?: ScrollBehavior
  /** Stop at the very end of the last page, not at its beginning. */
  alignEnd?: boolean
}

export type SlideObserverOptions = Pick<
  SlideGestureOptions,
  'idsKey' | 'navigationMode' | 'viewportRef'
> & {
  activeRef: RefObject<string | undefined>
  movementTargetRef: RefObject<SlideMovementTarget | undefined>
  requestedRef: RefObject<string | undefined>
  onProgress: (progress: number) => void
  onPageReached: (pageId: string | undefined) => void
}
