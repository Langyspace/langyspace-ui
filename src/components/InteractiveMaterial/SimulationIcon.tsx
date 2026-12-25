import * as Styled from './Material.shared.styles'
import { iconPaths } from './SimulationIcon.constants'
import type { SimulationIconProps } from './SimulationIcon.types'

export function SimulationIcon({ name }: SimulationIconProps) {
  return (
    <Styled.Icon viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconPaths[name]} />
    </Styled.Icon>
  )
}
