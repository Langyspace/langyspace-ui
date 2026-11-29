import type { ReactNode } from 'react'
import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import langyProfile from '../../../src/assets/brand/profile.png'
import videoPoster from '../DevFirstDay/assets/cover95.png'
import { handheldPhone } from './handheldPhone'
import * as S from './YouTubeVideoPreview.styles'

const illustration = {
  ...handheldPhone,
  alt: 'First-person view of Ana holding a smartphone',
}

const morningRoutine = {
  title: 'My morning routine',
  poster: videoPoster,
  posterAlt: 'Kim waves to the camera',
  comment: 'I do this too!',
}

function YouTubePhonePreview({
  children,
  label,
  backdrop,
}: {
  children: ReactNode
  label: string
  backdrop?: string
}) {
  return (
    <S.Scene>
      {backdrop && <S.Backdrop src={backdrop} alt="" />}
      <S.Phone illustration={illustration} aria-label={label}>
        <S.WatchPage>
          <S.Status aria-hidden="true">
            <span>9:41</span>
            <S.Battery />
          </S.Status>
          <S.AppBar>
            <S.AppMark>
              <SimulationIcon name="play" />
            </S.AppMark>
            YouTube
          </S.AppBar>
          {children}
        </S.WatchPage>
      </S.Phone>
    </S.Scene>
  )
}

export function YouTubeVideoPreview({
  video = morningRoutine,
}: {
  video?: typeof morningRoutine
}) {
  return (
    <YouTubePhonePreview label="Illustrated YouTube video page">
      <S.Video>
        <img src={video.poster} alt={video.posterAlt} />
      </S.Video>
      <S.Details>
        <S.VideoTitle>{video.title}</S.VideoTitle>
        <S.Channel>
          <img src={langyProfile} alt="" />
          <span>Langy</span>
        </S.Channel>
        <S.Actions aria-hidden="true">
          <span>Like</span>
          <span>Share</span>
        </S.Actions>
        <S.Comment>
          <strong>Comments</strong>
          <span>{video.comment}</span>
        </S.Comment>
      </S.Details>
    </YouTubePhonePreview>
  )
}

export function YouTubeCreatorPreview({
  backdrop,
  channels,
}: {
  backdrop: string
  channels: readonly { title: string; poster: string }[]
}) {
  return (
    <YouTubePhonePreview
      label="Illustrated YouTube channel suggestions"
      backdrop={backdrop}
    >
      <S.CreatorHeading>Channels</S.CreatorHeading>
      <S.CreatorFeed role="list">
        {channels.map(({ title, poster }) => (
          <S.CreatorRow key={title}>
            <img src={poster} alt="" />
            <S.CreatorInfo>
              <strong>{title}</strong>
              <S.Subscribe>Subscribe</S.Subscribe>
            </S.CreatorInfo>
          </S.CreatorRow>
        ))}
      </S.CreatorFeed>
    </YouTubePhonePreview>
  )
}
