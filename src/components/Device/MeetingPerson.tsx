import { MeetingPortrait } from './MeetingPortrait'
import type { MeetingPersonProps } from './MeetingStages.types'

/** The picture of a participant, or its fallback. */
export function MeetingPerson({
  failed,
  fallback,
  onImageError,
  person,
}: MeetingPersonProps) {
  const { imageUrl } = person
  if (!imageUrl || failed) return fallback
  return (
    <MeetingPortrait
      frame={person.imageFrame}
      motion={person.imageMotion}
      src={imageUrl}
      alt={person.imageAlt ?? person.name}
      onError={() => {
        onImageError(imageUrl)
      }}
    />
  )
}
