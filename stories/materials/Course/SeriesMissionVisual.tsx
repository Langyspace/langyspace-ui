import scene from './assets/a1-12-series-mission.webp'
import * as S from './SeriesMissionVisual.styles'

export function SeriesMissionVisual() {
  return (
    <S.PhoneScene>
      <img src={scene} alt="Illustrated series scene on a landscape phone" />
      <S.Subtitle>Let’s meet at the park.</S.Subtitle>
    </S.PhoneScene>
  )
}
