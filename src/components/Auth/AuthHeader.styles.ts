import { styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'

export const Title = styled.h2.withConfig({
  componentId: 'lsui-sc-auth-title',
})`
  margin: 0;
  color: ${theme.colors.text.primary};
  font-size: 1.75rem;
  font-weight: ${theme.typography.fontWeight.bold};
  letter-spacing: 0;
  line-height: 1.1;

  @media (min-width: ${theme.breakpoints.md}) {
    font-size: 2.375rem;
  }
`

export const Accent = styled.span.withConfig({
  componentId: 'lsui-sc-auth-accent',
})`
  color: ${theme.colors.accent.primary};
`

export const Description = styled.p.withConfig({
  componentId: 'lsui-sc-auth-description',
})`
  max-width: 25rem;
  margin: 0;
  margin-top: clamp(${theme.spacing[2]}, 1.5svh, ${theme.spacing[3]});
  color: ${theme.colors.text.muted};
  font-size: ${theme.typography.fontSize.sm};
  line-height: 1.55;
`

export const BackAction = styled.div.withConfig({
  componentId: 'lsui-sc-auth-back-action',
})`
  display: contents;
  > button {
    margin-bottom: ${theme.spacing[5]};
    @media (min-width: ${theme.breakpoints.md}) {
      margin-bottom: ${theme.spacing[6]};
    }
  }
`
