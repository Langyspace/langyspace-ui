import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { CompactQuestionViewProps } from './CompactQuestionView.types'
import type { SlideAudioActionProps } from './SlideAudioAction.types'
import type { SlideColumns } from '../../foundations/layout/slideColumns'

export interface SlidePageProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'title'
> {
  title: ReactNode
  /** Recorded dialogue playback immediately beside a string title. */
  titleAudio?: SlideAudioActionProps
  eyebrow?: ReactNode
  instruction?: ReactNode
  tools?: ReactNode
  /** Comprehension beside the dialogue; stacks below it in narrow containers. */
  questions?: ReactNode
  questionsTitle?: ReactNode
  /** Compact paged decks can show the reference or its questions at full width. */
  compactReference?: {
    label: string
    active?: boolean
    selection?: Pick<CompactQuestionViewProps, 'view' | 'setView'>
  }
  /** Vertical alignment of paired content; existing pages remain top-aligned. */
  columnAlignment?: 'start' | 'center' | 'stretch'
  /** Optional introductory content before the exercise heading. */
  lead?: ReactNode
  /** Approved lesson artwork; split layout places review content alongside it. */
  cover?: { src: string; alt: string }
  /** Keep the visual and reading order together; defaults to artwork before the heading. */
  coverPlacement?: 'before-heading' | 'after-heading'
  /** Split introductions keep the lesson title and heading beside the exercise. Stacks on narrow screens. */
  layout?: 'stacked' | 'split'
  /** Exercise span: one focused column, two for paired content, three for expanded exercises.
   * Header and exercise share this grid. Questions always select two columns.
   * Card/field counts within an exercise remain owned by that component.
   */
  columns?: SlideColumns
  /** Legacy width presets remain compatible; prefer columns for exercise composition.
   * A media ratio keeps a single scene/cover and its header fitted to the same bounds.
   */
  width?:
    | 'focused'
    | 'standard'
    | 'wide'
    | 'reading'
    | 'exercise'
    | 'conversation'
    | 'expanded'
    /** Single presentation media: header and body share its fitted width. Split/questions layouts retain their total composition width. */
    | { mediaAspectRatio: number }
    /** Regular contextual vocabulary: heading and cards use the same height-aware bound. */
    | { vocabularyColumns: 2 | 3 | 4 }
  density?: 'regular' | 'compact' | 'dense'
  tone?: 'default' | 'inverse'
}

export type SlidePageHeadingProps = Pick<
  SlidePageProps,
  'eyebrow' | 'instruction' | 'title' | 'titleAudio'
> &
  Required<Pick<SlidePageProps, 'tone'>>

export type SlidePageConversationProps = Pick<
  SlidePageProps,
  'children' | 'questions' | 'questionsTitle'
> &
  Required<Pick<SlidePageProps, 'columnAlignment'>> & {
    panels: Pick<CompactQuestionViewProps, 'view' | 'setView'>
    reference: string
  }
