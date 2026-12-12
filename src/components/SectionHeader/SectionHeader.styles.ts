import { styled } from 'styled-components'
import type {
  SectionHeaderProps,
  SectionHeaderSpacing,
} from './SectionHeader.types'
import { theme } from '../../foundations/theme/theme'

type DensityProps = { $density: NonNullable<SectionHeaderProps['density']> }

export const Header = styled.div.withConfig({
  componentId: 'lsui-sc-section-header',
})<DensityProps & { $spacing: SectionHeaderSpacing }>`
  display: flex;
  width: 100%;
  min-width: 0;
  flex-wrap: wrap;
  align-items: ${({ $density }) => ($density === 'compact' ? 'center' : 'baseline')};
  justify-content: space-between;
  gap: ${({ $density }) => ($density === 'compact' ? theme.spacing[2] : theme.spacing[3])};
  margin-top: ${({ $spacing }) => ($spacing === 'flush' ? 0 : theme.spacing[8])};
  margin-bottom: ${({ $density }) => ($density === 'compact' ? theme.spacing[2] : theme.spacing[4])};
`

export const Title = styled.h2<DensityProps>`
  min-width: 0;
  flex: 1 1 ${({ $density }) => ($density === 'compact' ? '9rem' : '16rem')};
  margin: 0;
  color: ${theme.colors.text.primary};
  font-size: ${({ $density }) =>
    $density === 'compact'
      ? theme.typography.fontSize.lg
      : theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: ${theme.typography.lineHeight.snug};
  overflow-wrap: anywhere;
`

export const Aside = styled.div`
  display: inline-flex;
  min-width: 0;
  max-width: 100%;
  flex-wrap: wrap;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-left: auto;
`

export const Meta = styled.span`
  color: ${theme.colors.text.muted};
  font-size: ${theme.typography.fontSize.sm};
`
