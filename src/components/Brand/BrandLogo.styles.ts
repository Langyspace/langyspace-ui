import { styled } from 'styled-components'

export const Root = styled.img.withConfig({
  componentId: 'lsui-sc-brand-logo',
  shouldForwardProp: (prop) => prop !== 'orientation',
})`
  display: block;
  height: auto;
`
