import type { ComponentPropsWithRef, ReactNode } from 'react'
export interface ExercisePanelProps extends Omit<
  ComponentPropsWithRef<'section'>,
  'title'
> {
  title?: ReactNode
  counter?: ReactNode
  /** Controlled sequence of short items; the consumer owns content, answers and retained attempts. */
  navigation?: {
    index: number
    count: number
    onChange: (index: number) => void
    labels?: { previous?: string; next?: string; region?: string }
  }
  /** Illustrative desktop chrome; labels are supplied by the exercise, never a simulated save. */
  workstationMeta?: { appLabel?: string; clock?: string; date?: string }
  media?: ReactNode
  /** Secondary visual cue over a warm-up image, such as the flag in a country question. */
  mediaBadge?: { src: string; alt: string }
  layout?: 'stacked' | 'split'
  /** Flow content by default in monitor mode; workstation keeps its compact form grid. */
  monitorLayout?: 'flow' | 'form'
  /** Optional screen proportion; tall content can grow instead of being clipped. */
  screenAspectRatio?: number
  /** Text alignment inside the screen only; the window bar keeps its native layout. */
  screenTextAlign?: 'start' | 'center'
  /** Bound a warm-up illustration to the presentation media scale; natural preserves its full-width framing. */
  warmupMediaSizing?: 'natural' | 'presentation'
  /** Match the external slide heading and the warm-up column when they use a wider presentation. */
  warmupWidth?: 'focused' | 'standard'
  /** Reading aloud places the scene beside equally wide answers on a wide slide. */
  warmupChoiceLayout?: 'stacked' | 'read-aloud'
  variant?: 'default' | 'warmup' | 'workstation' | 'monitor' | 'reading'
}

export type ExerciseMonitorProps = Pick<
  ExercisePanelProps,
  | 'title'
  | 'workstationMeta'
  | 'children'
  | 'screenAspectRatio'
  | 'screenTextAlign'
  | 'media'
> & { form: boolean }

export interface ExerciseNavigationProps {
  navigation: NonNullable<ExercisePanelProps['navigation']>
  current: number
  /** Shown between the buttons when the panel has no heading of its own. */
  counter?: ReactNode
}

/** The parts of a panel, ready to be placed by its layout. */
export interface ExercisePanelBodyProps extends Pick<
  ExercisePanelProps,
  'children' | 'media' | 'mediaBadge'
> {
  heading: ReactNode
  progress: ReactNode
  presentation: boolean
  readAloud: boolean
  reading: boolean
  split: boolean
}

export type ExercisePanelHeadingProps = Pick<ExercisePanelProps, 'title'> & {
  progress: ReactNode
  controlled: boolean
  warmup: boolean
}
