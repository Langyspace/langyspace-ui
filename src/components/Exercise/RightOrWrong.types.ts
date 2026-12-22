import type { ComponentPropsWithRef, ReactNode } from 'react'

export type RightOrWrongChoice = 'right' | 'wrong'

export interface RightOrWrongItem {
  id: string
  /** Sentence the learner judges; shown exactly as written, mistakes included. */
  sentence: ReactNode
  /** Answer the product knows to be true for this sentence. */
  correctChoice: RightOrWrongChoice
  /** Model sentence shown after a correct judgement; omitted when the sentence is already right. */
  correction?: ReactNode
  /** Short explanation shown after a correct judgement; may be in the learner's language. */
  reason?: ReactNode
  /** Accessible name of the play button; omitted items show no audio control. */
  audioLabel?: string
}

export interface RightOrWrongLabels {
  right?: string
  wrong?: string
  /** Feedback after a wrong judgement; the item stays open for another try. */
  retry?: string
}

export interface RightOrWrongProps extends Omit<
  ComponentPropsWithRef<'ol'>,
  'children' | 'onPlay'
> {
  items: readonly RightOrWrongItem[]
  /** Latest judgement per item id, kept by the product. */
  choices: Readonly<Record<string, RightOrWrongChoice | undefined>>
  onChoose: (id: string, choice: RightOrWrongChoice) => void
  /** Plays the model sentence of a solved item; the product owns the recording. */
  onPlay?: (id: string) => void
  playingId?: string
  labels?: RightOrWrongLabels
  /** Optional closing card, such as a prompt about the learner's own sentence. */
  closing?: { title: ReactNode; text: ReactNode }
}
