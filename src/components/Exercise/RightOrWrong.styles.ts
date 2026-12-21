import { styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { answerRevealMotion } from '../../foundations/motion/reveal'
import { resolveTheme } from '../../foundations/theme/resolveTheme'
import { recipe } from './Exercise.shared.styles'
export { Marker } from './Exercise.shared.styles'

export const List = styled.ol.withConfig({
  componentId: 'lsui-sc-right-or-wrong',
})`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  color: ${(p) => recipe(p).foreground};
  font-family: ${theme.typography.fontFamily.sans};
  line-height: 1.5;
  @container (max-height: ${theme.viewportHeights.lg}) {
    gap: ${theme.spacing[2]};
  }
`

export const Item = styled.li<{ $solved: boolean }>`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas:
    'marker sentence'
    'marker support';
  column-gap: ${theme.spacing[3]};
  row-gap: ${theme.spacing[2]};
  align-items: start;
  min-width: 0;
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  border: 1.5px solid
    ${(p) =>
      p.$solved
        ? (resolveTheme(p).colors?.palette.feedback.success ??
          theme.colors.palette.feedback.success)
        : recipe(p).border};
  border-radius: ${theme.radius.xl};
  background: ${(p) => recipe(p).surface};
  transition: border-color 0.14s ease;
  @container (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[3]};
  }
`

export const ItemMarker = styled.div`
  grid-area: marker;
  display: flex;
  align-items: center;
  min-height: ${theme.spacing[12]};
  @container (max-width: ${theme.breakpoints.sm}) {
    min-height: ${theme.spacing[8]};
  }
`

export const SentenceRow = styled.div`
  grid-area: sentence;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing[2]} ${theme.spacing[4]};
  min-width: 0;
`

export const Sentence = styled.p`
  flex: 1 1 14rem;
  min-width: 0;
  margin: 0;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  overflow-wrap: anywhere;
`

export const Choices = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: ${theme.spacing[2]};
`

export const Support = styled.div`
  grid-area: support;
  display: grid;
  gap: ${theme.spacing[2]};
  min-width: 0;
  ${answerRevealMotion}
`

export const Solution = styled.div`
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: ${theme.spacing[1]} ${theme.spacing[3]};
  min-width: 0;
`

export const Model = styled.strong`
  font-size: ${theme.typography.fontSize.lg};
  overflow-wrap: anywhere;
`

export const Reason = styled.span`
  flex-basis: 100%;
  font-size: ${theme.typography.fontSize.sm};
`

export const Footer = styled.li`
  display: grid;
  gap: ${theme.spacing[1]};
  min-width: 0;
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  border: 1.5px dashed ${(p) => recipe(p).border};
  border-radius: ${theme.radius.xl};
  color: ${(p) => recipe(p).foreground};
  list-style: none;
`

export const FooterTitle = styled.strong`
  font-size: ${theme.typography.fontSize.lg};
`

export const FooterText = styled.p`
  margin: 0;
  color: ${(p) => recipe(p).muted};
  font-size: ${theme.typography.fontSize.md};
`
