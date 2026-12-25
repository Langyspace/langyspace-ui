import type { ComponentPropsWithRef, ReactNode } from 'react'
export interface RolePlayStep {
  id: string
  label: ReactNode
}
export interface RolePlayExerciseProps extends ComponentPropsWithRef<'section'> {
  situation: ReactNode
  image?: { src: string; alt: string }
  imageFit?: 'contain' | 'cover'
  roles?: readonly string[]
  support?: readonly string[]
  supportVisible?: boolean
  onSupportToggle?: () => void
  steps: readonly RolePlayStep[]
  completedIds: readonly string[]
  onStepToggle: (id: string) => void
  /** Consumer-owned summary or task information before the checklist. */
  tracker?: ReactNode
  /** Labels for a reference and its oral task when a paged slide has one narrow column. */
  compactView?: { reference: string; task: string }
  density?: 'regular' | 'compact'
  /** Split references keep two usable columns whenever both fit, independent of viewport breakpoints. */
  layout?: 'split' | 'stacked'
  /** Plain scene with support beside the checklist and an outlined next step. */
  presentation?: 'default' | 'tracker' | 'instructions'
  labels?: Partial<{
    show: string
    hide: string
    steps: string
    progress: string
    joiner: string
  }>
}

/** Every presentation receives its lists and defaults already resolved. */
export type RolePlayViewProps = RolePlayExerciseProps &
  Required<
    Pick<
      RolePlayExerciseProps,
      'density' | 'imageFit' | 'roles' | 'support' | 'supportVisible'
    >
  >

export interface RolePlayStepProps {
  compact: boolean
  /** The first step still to do, highlighted by the tracker. */
  current: boolean
  done: boolean
  guided: boolean
  onToggle: () => void
  position: number
  label: ReactNode
}

export interface RolePlayStepStyleProps {
  $done: boolean
  $compact: boolean
  $tracker?: boolean
  $current?: boolean
}
