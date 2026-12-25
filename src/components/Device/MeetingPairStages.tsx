import { Avatar } from '../Avatar/Avatar'
import { MeetingCaptions } from './MeetingCaptions'
import { MeetingPerson } from './MeetingPerson'
import * as S from './MeetingFrame.styles'
import type {
  MeetingCaptionsProps,
  MeetingPairStageProps,
  MeetingSpotlightStageProps,
} from './MeetingStages.types'

export function MeetingSplitStage({
  failedImages,
  imageFit,
  inset,
  main,
  onImageError,
  stageTone,
}: MeetingPairStageProps) {
  const people = [
    ['main', main],
    ['inset', inset],
  ] as const
  return (
    <S.SplitStage>
      {people.map(([position, person]) => (
        <S.Tile key={position} $tone={stageTone} $fit={imageFit}>
          <MeetingPerson
            person={person}
            failed={person.imageUrl === failedImages[position]}
            onImageError={(url) => {
              onImageError(position, url)
            }}
            fallback={<Avatar size="xl" initials={person.name.slice(0, 1)} />}
          />
          <S.Name>{person.name}</S.Name>
        </S.Tile>
      ))}
    </S.SplitStage>
  )
}

function SpotlightCaptions({ caption, learnerCaption }: MeetingCaptionsProps) {
  if (learnerCaption)
    return (
      <S.CaptionStack>
        <MeetingCaptions caption={caption} learnerCaption={learnerCaption} />
      </S.CaptionStack>
    )
  return caption ? (
    <S.OverlayCaption aria-live="polite">{caption}</S.OverlayCaption>
  ) : null
}

/** One large picture with the other person in the corner. */
export function MeetingSpotlightStage({
  activeParticipantId,
  caption,
  failedImages,
  imageFit,
  inset,
  insetPresentation,
  learnerCaption,
  main,
  onImageError,
  onParticipantImageError,
  stageTone,
}: MeetingSpotlightStageProps) {
  const insetVideo = insetPresentation === 'video'
  return (
    <S.Stage $tone={stageTone} $fit={imageFit}>
      <MeetingPerson
        person={main}
        failed={main.imageUrl === failedImages.main}
        onImageError={(url) => {
          onImageError('main', url)
        }}
        fallback={<Avatar size="xl" initials={main.name.slice(0, 1)} />}
      />
      <S.Name>{main.name}</S.Name>
      <SpotlightCaptions caption={caption} learnerCaption={learnerCaption} />
      <S.Self
        $video={insetVideo}
        $fit={imageFit}
        $active={
          activeParticipantId !== undefined && activeParticipantId === inset.id
        }
      >
        <MeetingPerson
          person={inset}
          failed={!insetVideo || inset.imageUrl === failedImages.inset}
          onImageError={(url) => {
            onImageError('inset', url)
          }}
          fallback={
            <Avatar
              size="sm"
              imageUrl={insetVideo ? undefined : inset.imageUrl}
              initials={inset.name.slice(0, 1)}
              onImageError={(url) => onParticipantImageError?.('inset', url)}
            />
          }
        />
        <S.Name title={inset.name}>{inset.name}</S.Name>
      </S.Self>
    </S.Stage>
  )
}
