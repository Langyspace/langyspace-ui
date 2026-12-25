import { Avatar } from '../Avatar/Avatar'
import { SimulationIcon } from '../InteractiveMaterial/SimulationIcon'
import { MeetingCaptions } from './MeetingCaptions'
import { MeetingPerson } from './MeetingPerson'
import * as S from './MeetingFrame.styles'
import type {
  MeetingGridStageProps,
  MeetingSharedScreenProps,
} from './MeetingStages.types'

function SharedScreen({
  caption,
  learnerCaption,
  sharedContent,
  sharedContentLabel,
}: MeetingSharedScreenProps) {
  return (
    <S.SharedScreen aria-label="Shared screen">
      <S.SharedScreenHeader>
        <SimulationIcon name="screen-share" />
        <span>{sharedContentLabel ?? 'Screen sharing'}</span>
      </S.SharedScreenHeader>
      <S.SharedScreenContent>
        <S.SharedApplication role="group" aria-label="Presented application">
          {sharedContent}
        </S.SharedApplication>
        <S.SharedCaptionStack>
          <MeetingCaptions caption={caption} learnerCaption={learnerCaption} />
        </S.SharedCaptionStack>
      </S.SharedScreenContent>
    </S.SharedScreen>
  )
}

/** Equal tiles for the whole roster, next to the shared screen when there is one. */
export function MeetingGridStage({
  activeParticipantId,
  caption,
  failedImages,
  learnerCaption,
  onImageError,
  participants,
  sharedContent,
  sharedContentLabel,
  stageTone,
}: MeetingGridStageProps) {
  const shared = Boolean(sharedContent)
  return (
    <S.GroupStage $shared={shared}>
      {shared ? (
        <SharedScreen
          caption={caption}
          learnerCaption={learnerCaption}
          sharedContent={sharedContent}
          sharedContentLabel={sharedContentLabel}
        />
      ) : null}
      <S.ParticipantGrid $shared={shared}>
        {participants.map((person) => (
          <S.ParticipantTile
            key={person.id}
            $tone={stageTone}
            $fit={shared ? 'contain' : 'cover'}
            $active={activeParticipantId === person.id}
            data-participant-id={person.id}
            data-speaking={activeParticipantId === person.id || undefined}
          >
            <MeetingPerson
              person={person}
              failed={failedImages.includes(person.imageUrl ?? '')}
              onImageError={onImageError}
              fallback={
                <Avatar
                  size={shared ? 'sm' : 'lg'}
                  initials={person.name.slice(0, 1)}
                />
              }
            />
            <S.Name title={person.name}>{person.name}</S.Name>
          </S.ParticipantTile>
        ))}
      </S.ParticipantGrid>
      {!shared && (caption || learnerCaption) ? (
        <S.CaptionStack $hasInset={false}>
          <MeetingCaptions caption={caption} learnerCaption={learnerCaption} />
        </S.CaptionStack>
      ) : null}
    </S.GroupStage>
  )
}
