import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import langyProfile from '../../../src/assets/brand/profile.png'
import videoPoster from '../DevFirstDay/assets/cover95.png'
import { handheldPhone } from './handheldPhone'
import * as S from './YouTubeVideoPreview.styles'

const illustration = {
  ...handheldPhone,
  alt: 'First-person view of Ana holding a smartphone',
}

export function YouTubeVideoPreview() {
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
            <img src={videoPoster} alt="Kim waves to the camera" />
          </S.Video>
          <S.Details>
            <S.VideoTitle>My morning routine</S.VideoTitle>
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
              <span>I do this too!</span>
            </S.Comment>
          </S.Details>
        </S.WatchPage>
      </S.Phone>
    </S.Scene>
  )
}
