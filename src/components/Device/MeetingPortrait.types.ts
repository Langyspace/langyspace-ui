import type {
  MeetingImageFrame,
  MeetingParticipant,
} from './MeetingFrame.types'
export interface MeetingPortraitProps {
  src?: string
  alt?: string
  frame?: MeetingImageFrame
  motion?: MeetingParticipant['imageMotion']
  onError?: () => void
}
