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

export function YouTubeVideoPreview({
  video = morningRoutine,
}: {
  video?: typeof morningRoutine
}) {
  return (
    <S.Scene>
      <S.Phone
        illustration={illustration}
        aria-label="Illustrated YouTube video page"
      >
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
        </S.WatchPage>
      </S.Phone>
    </S.Scene>
  )
}
