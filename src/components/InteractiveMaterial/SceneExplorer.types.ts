import type { ComponentPropsWithRef, ReactNode } from 'react'
export interface SceneHotspot {
  id: string
  /** Coordinates in the original image, before object-fit cropping or letterboxing. */
  xPercent: number
  yPercent: number
  label: string
  prompt: ReactNode
  /** Short usage example shown with the vocabulary label, never as another question. */
  example?: ReactNode
  /** Short item metadata kept beside the name, separate from optional support. */
  summary?: ReactNode
  /** Optional compact controls beside the callout heading. */
  actions?: ReactNode
  answer?: ReactNode
  /** Original-image bounds kept clear of the callout and used for area interaction. */
  targetBounds?: {
    xPercent: number
    yPercent: number
    widthPercent: number
    heightPercent: number
  }
}
export interface SceneExplorerProps extends Omit<
  ComponentPropsWithRef<'section'>,
  'onSelect'
> {
  imageUrl: string
  imageAlt: string
  /** Fit the complete scene into a lesson viewport, preserving image-coordinate hotspots. */
  imageSizing?: 'natural' | 'presentation'
  hotspots: readonly SceneHotspot[]
  /** Select targetBounds without a dot; details float over the image. Defaults to point. */
  hotspotInteraction?: 'point' | 'area'
  /** Native relationship lines between hotspot IDs, in the same image geometry. */
  connections?: readonly { from: string; to: string }[]
  selectedId?: string
  visitedIds: readonly string[]
  onSelect: (id: string) => void
  /** Optional explicit close action for dense scenes and small-screen callouts. */
  onDismiss?: () => void
  /** Consumer owns playback and recording selection. No speech synthesis fallback. */
  onPlayHotspot?: (id: string) => void
  playingId?: string
  /** Audio-only labels, vocabulary callouts, or the default exploration with optional answers. */
  presentation?: 'explore' | 'labels' | 'vocabulary'
  /** In vocabulary scenes, keep dots visible or show word buttons from the start. Omit for reveal-on-visit. */
  vocabularyTrigger?: 'dot' | 'label'
  /** Keep named scene targets visible on compact frames when the activity depends on their names. */
  labelVisibility?: 'responsive' | 'always'
  answerVisible?: boolean
  onAnswerToggle?: () => void
  labels?: Partial<{
    initial: string
    show: string
    hide: string
    progress: string
    play: string
  }>
}

/** Pixel measurements from the scene viewport, independent of presentation props. */
export type SceneTargetRect = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>
export interface SceneImageGeometry extends SceneTargetRect {
  frameWidth: number
  frameHeight: number
}
export interface SceneCalloutLayout {
  left: number
  top: number
  gutter: number
  placement: 'above' | 'below' | 'left' | 'right'
  arrow: number
}

export interface ScenePanelLayout extends SceneCalloutLayout {
  bottom?: number
}
