import { css, styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { resolveSlideTheme } from '../../foundations/theme/resolveSlideTheme'
import { alpha } from '../../foundations/theme/alpha'

export const Row = styled.div<{
  $material?: boolean
  $compact?: boolean
  $stacked?: boolean
}>`
  display: flex;
  align-items: ${(p) => (p.$stacked ? 'stretch' : 'center')};
  flex-direction: ${(p) => (p.$stacked ? 'column' : 'row')};
  justify-content: space-between;
  ${(p) =>
    !p.$material &&
    !p.$stacked &&
    css`
      flex-wrap: wrap;
    `}
  min-height: ${(p) => (p.$compact ? theme.spacing[8] : '44px')};
  gap: ${(p) => (p.$stacked ? theme.spacing[1] : theme.spacing[4])};
  ${(p) =>
    !p.$material &&
    !p.$stacked &&
    css`
      row-gap: ${theme.spacing[1]};
    `}
  padding-bottom: ${(p) => (p.$compact ? theme.spacing[2] : theme.spacing[3])};
  border-bottom: 1px solid
    ${(p) => (p.$material ? resolveSlideTheme(p).border : alpha(theme.colors.palette.extended.ink, 0.08))};
  &:last-child {
    padding-bottom: 0;
    border: 0;
  }
`

export const Label = styled.span.withConfig({
  componentId: 'lsui-sc-key-value-label',
})<{ $material?: boolean }>`
  min-width: 0;
  color: ${(p) => (p.$material ? resolveSlideTheme(p).muted : alpha(theme.colors.palette.extended.ink, 0.62))};
  font-size: 14px;
  overflow-wrap: anywhere;
`

export const Value = styled.strong.withConfig({
  componentId: 'lsui-sc-key-value-value',
})<{ $material?: boolean; $compact?: boolean; $stacked?: boolean }>`
  flex-shrink: ${(p) => (p.$stacked ? 1 : 0)};
  min-width: 0;
  max-width: ${(p) => (p.$stacked || !p.$material ? '100%' : undefined)};
  overflow-wrap: ${(p) => (p.$stacked || !p.$material ? 'anywhere' : undefined)};
  color: ${(p) => (p.$material ? resolveSlideTheme(p).foreground : 'inherit')};
  font-size: ${(p) => (p.$compact ? theme.typography.fontSize.md : theme.typography.fontSize.xl)};
`

export const Root = styled.div.withConfig({
  componentId: 'lsui-sc-key-value-list',
})<{ $compact?: boolean; $reference?: boolean }>`
  display: grid;
  min-width: 0;
  ${(p) =>
    !p.$reference &&
    css`
      grid-template-columns: minmax(0, 1fr);
    `}
  gap: ${(p) => (p.$compact ? theme.spacing[2] : theme.spacing[3])};
  ${(p) =>
    p.$reference &&
    css`
      grid-template-columns: fit-content(45%) minmax(0, 1fr);
      column-gap: ${theme.spacing[4]};

      ${Row} {
        display: grid;
        grid-column: 1 / -1;
        grid-template-columns: subgrid;
        column-gap: inherit;
        align-items: baseline;
      }

      ${Label} {
        font-size: ${theme.typography.fontSize.lg};
      }

      ${Value} {
        font-size: ${theme.typography.fontSize['2xl']};
        line-height: ${theme.typography.lineHeight.snug};
        overflow-wrap: anywhere;
      }

      @container (max-width: 16rem) {
        grid-template-columns: minmax(0, 1fr);
        ${Row} {
          align-content: start;
          row-gap: ${theme.spacing[1]};
        }
        ${Label} {
          font-size: ${theme.typography.fontSize.md};
        }
        ${Value} {
          font-size: ${theme.typography.fontSize.lg};
        }
      }
    `}
`
