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

function IllustratedVideoPhone({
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
    <IllustratedVideoPhone label="Illustrated YouTube video page">
      <S.AppBar>
        <S.AppMark>
          <SimulationIcon name="play" />
        </S.AppMark>
        YouTube
      </S.AppBar>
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
    </IllustratedVideoPhone>
  )
}

export function SavedShortVideosPreview({
  backdrop,
  videos,
}: {
  backdrop: string
  videos: readonly { title: string; poster: string; duration: string }[]
}) {
  return (
    <IllustratedVideoPhone
      label="Illustrated phone showing two saved short videos"
      backdrop={backdrop}
    >
      <S.SavedHeading>Saved videos</S.SavedHeading>
      <S.SavedVideos role="list">
        {videos.map(({ title, poster, duration }) => (
          <S.SavedVideo key={title}>
            <S.ClipPoster>
              <img src={poster} alt="" />
              <S.ClipPlay>
                <SimulationIcon name="play" />
              </S.ClipPlay>
              <S.Duration>{duration}</S.Duration>
            </S.ClipPoster>
            <strong>{title}</strong>
          </S.SavedVideo>
        ))}
      </S.SavedVideos>
    </IllustratedVideoPhone>
  )
}
