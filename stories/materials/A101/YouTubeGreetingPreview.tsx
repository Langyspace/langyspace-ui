import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import langyProfile from '../../../src/assets/brand/profile.png'
import kimGreeting from '../DevFirstDay/assets/cover95.png'
import { handheldPhone } from './handheldPhone'
import * as S from './YouTubeGreetingPreview.styles'

const illustration = {
  ...handheldPhone,
  alt: 'First-person view of Ana holding a smartphone',
}

export function YouTubeGreetingPreview() {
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
            <img src={kimGreeting} alt="Kim waves hello" />
          </S.Video>
          <S.Details>
            <S.VideoTitle>Say hello in English</S.VideoTitle>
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
              <span>Hi, Kim!</span>
            </S.Comment>
          </S.Details>
        </S.WatchPage>
      </S.Phone>
    </S.Scene>
  )
}
