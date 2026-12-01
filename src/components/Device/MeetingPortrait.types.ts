import type { MeetingImageFrame } from './MeetingFrame.types'
export interface MeetingPortraitProps {
  src?: string
  alt?: string
  frame?: MeetingImageFrame
  onError?: () => void
}
