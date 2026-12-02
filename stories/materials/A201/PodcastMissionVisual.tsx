import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import phone from './assets/podcast-mission-phone.webp'
import cover from './assets/podcast-mission-cover.webp'
import * as S from './PodcastMissionVisual.styles'

const illustration = {
  src: phone,
  alt: 'Ana walking through a park with an earbud in',
  aspectRatio: 4 / 3,
  screen: { x: 53.6, y: 5.6, width: 32.8, height: 88 },
}

const morningPodcast = {
  cover,
  title: 'A walk before work',
  show: 'Everyday on Foot',
}

export function PodcastMissionVisual({
  episode = morningPodcast,
}: {
  episode?: typeof morningPodcast
}) {
  return (
    <S.Scene
      illustration={illustration}
      aria-label="Illustrated podcast episode on a phone"
    >
      <S.Screen>
        <S.Player>
          <S.PlayerLabel>Now playing</S.PlayerLabel>
          <S.Cover src={episode.cover} alt="" />
          <S.Episode>{episode.title}</S.Episode>
          <S.Show>{episode.show}</S.Show>
          <S.Playback aria-hidden="true">
            <span />
            <span>10:12</span>
            <span>18:30</span>
          </S.Playback>
          <S.PlayingMark aria-hidden="true">
            <SimulationIcon name="pause" />
          </S.PlayingMark>
        </S.Player>
      </S.Screen>
    </S.Scene>
  )
}
