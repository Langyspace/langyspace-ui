import { styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { resolveSlideTheme as recipe } from '../../foundations/theme/resolveSlideTheme'

export const Eyebrow = styled.div<{ $tone: 'default' | 'inverse' }>`
  margin-bottom: ${theme.spacing[1]};
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  font-family: ${theme.typography.fontFamily.sans};
  line-height: 1.4;
  color: ${(p) => (p.$tone === 'inverse' ? recipe(p).inverseAccent : recipe(p).accent)};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.bold};
  letter-spacing: 0.2em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
  &::before {
    content: '✦';
    font-size: 1em;
    letter-spacing: 0;
  }
  @container (max-width: ${(p) => recipe(p).compactBreakpoint}) {
    margin-bottom: 0;
  }
`

export const SectionHeading = styled(Eyebrow).attrs({
  as: 'h3',
  $tone: 'default' as const,
})`
  margin: 0;
  && {
    color: ${(p) => recipe(p).accent};
  }
`
