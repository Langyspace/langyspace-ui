import logo from '../../assets/brand/logo.svg?no-inline'
import logoInverse from '../../assets/brand/logo-inverse.svg?no-inline'
import type { BrandLogoProps } from './BrandLogo.types'
import * as Styled from './BrandLogo.styles'

const sources = { default: logo, inverse: logoInverse }

export function BrandLogo({
  appearance = 'default',
  alt = 'Langy.space',
  ...props
}: BrandLogoProps) {
  return <Styled.Root {...props} alt={alt} src={sources[appearance]} />
}
