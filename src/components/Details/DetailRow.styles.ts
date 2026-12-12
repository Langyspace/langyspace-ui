import { css, styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'

export const Root = styled.div.withConfig({
  componentId: 'lsui-sc-detail-row',
})<{ $compact: boolean }>`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 12px;
  border: 1px solid ${theme.semantic.border.default};
  border-radius: 12px;
  padding: 11px 12px;
  ${({ $compact }) =>
    $compact &&
    css`
      gap: ${theme.spacing[2]};
      border-width: 0 0 1px;
      border-radius: 0;
      padding: ${theme.spacing[1]} 0;

      &:last-child {
        border-bottom-width: 0;
      }
    `}
`

export const Icon = styled.span<{ $compact: boolean }>`
  display: inline-flex;
  width: ${({ $compact }) => ($compact ? theme.spacing[6] : theme.spacing[8])};
  height: ${({ $compact }) => ($compact ? theme.spacing[6] : theme.spacing[8])};
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: ${({ $compact }) => ($compact ? 'transparent' : theme.colors.palette.neutral[100])};
  color: ${theme.colors.text.muted};
`

export const Content = styled.div`
  flex: 1;
  min-width: 0;
`

export const Label = styled.div`
  color: ${theme.colors.text.muted};
  font-size: 11px;
  font-weight: ${theme.typography.fontWeight.semibold};
`

export const Value = styled.div`
  margin-top: 1px;
  font-size: 14px;
  font-weight: ${theme.typography.fontWeight.medium};
  overflow-wrap: anywhere;
`
