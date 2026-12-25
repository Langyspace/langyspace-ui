import type { ReactNode } from 'react'
import type {
  MeetingFrameProps,
  MeetingParticipant,
} from './MeetingFrame.types'

export type MeetingPosition = 'main' | 'inset'

export interface MeetingPersonProps {
  person: MeetingParticipant
  failed: boolean
  onImageError: (imageUrl: string) => void
  /** Shown while there is no picture, or when it did not load. */
  fallback: ReactNode
}

export type MeetingCaptionsProps = Pick<
  MeetingFrameProps,
  'caption' | 'learnerCaption'
>

export type MeetingSharedScreenProps = MeetingCaptionsProps &
  Pick<MeetingFrameProps, 'sharedContent' | 'sharedContentLabel'>

type StageTone = Required<Pick<MeetingFrameProps, 'stageTone'>>

export type MeetingGridStageProps = StageTone &
  MeetingSharedScreenProps &
  Pick<MeetingFrameProps, 'activeParticipantId'> & {
    participants: NonNullable<MeetingFrameProps['participants']>
    failedImages: readonly string[]
    onImageError: (imageUrl: string) => void
  }

export type MeetingPairStageProps = StageTone &
  MeetingCaptionsProps &
  Required<Pick<MeetingFrameProps, 'imageFit' | 'inset' | 'main'>> & {
    failedImages: Partial<Record<MeetingPosition, string>>
    onImageError: (position: MeetingPosition, imageUrl: string) => void
  }

export type MeetingSpotlightStageProps = MeetingPairStageProps &
  Required<Pick<MeetingFrameProps, 'insetPresentation'>> &
  Pick<MeetingFrameProps, 'activeParticipantId' | 'onParticipantImageError'>
