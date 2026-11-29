import phone from './assets/a1-12-series-mission.webp'
import still from './assets/a1-12-friends-pilot.webp'
import * as S from './SeriesMissionVisual.styles'

export function SeriesMissionVisual() {
  return (
    <S.PhoneScene>
      <img src={phone} alt="" />
      <S.Screen>
        <img
          src={still}
          alt="An illustration of Rachel in her wedding dress at Central Perk"
        />
        <S.SeriesTitle>Friends · S1 E1</S.SeriesTitle>
      </S.Screen>
      <S.Subtitle>This is Rachel.</S.Subtitle>
    </S.PhoneScene>
  )
}
