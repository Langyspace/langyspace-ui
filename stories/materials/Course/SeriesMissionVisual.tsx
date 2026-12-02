import phone from './assets/a1-12-series-mission.webp'
import still from './assets/a1-12-friends-pilot.webp'
import * as S from './SeriesMissionVisual.styles'

const friendsEpisode = {
  still,
  stillAlt: 'An illustration of Rachel in her wedding dress at Central Perk',
  title: 'Friends · S1 E1',
  subtitle: 'This is Rachel.',
}

export function SeriesMissionVisual({
  episode = friendsEpisode,
}: {
  episode?: typeof friendsEpisode
}) {
  return (
    <S.PhoneScene>
      <img src={phone} alt="" />
      <S.Screen>
        <img src={episode.still} alt={episode.stillAlt} />
        <S.SeriesTitle>{episode.title}</S.SeriesTitle>
      </S.Screen>
      <S.Subtitle>{episode.subtitle}</S.Subtitle>
    </S.PhoneScene>
  )
}
