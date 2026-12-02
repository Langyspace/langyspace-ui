import { styled } from 'styled-components'
import { Button } from '../../../src/components/Button/Button'
import { theme } from '../../../src/foundations/theme/theme'
import { resolveSlideTheme } from '../../../src/foundations/theme/resolveSlideTheme'

export const Artwork = styled.img`
  display: block;
  width: 100%;
  height: auto;
  border-radius: ${theme.radii.lg};
`

export const Scene = styled.div`
  position: relative;
  width: 100%;
`

export const Cue = styled.div<{
  $position: 'room' | 'demo' | 'laptop' | 'paper'
}>`
  position: absolute;
  display: grid;
  gap: ${theme.spacing[1]};
  left: ${({ $position }) => ({ room: '50%', demo: '39%', laptop: '50%', paper: '50%' })[$position]};
  top: ${({ $position }) => ({ room: '14%', demo: '42%', laptop: '67%', paper: '48%' })[$position]};
  width: ${({ $position }) => ({ room: 'max-content', demo: '34%', laptop: '34%', paper: '33%' })[$position]};
  max-width: 90%;
  transform: translate(-50%, -50%);
  padding: clamp(${theme.spacing[1]}, 1.6cqw, ${theme.spacing[3]});
  border-radius: ${theme.radii.md};
  color: ${theme.colors.text.primary};
  background: ${theme.colors.surface.raised};
  font-size: clamp(
    ${theme.typography.fontSize.xs},
    2.8cqw,
    ${theme.typography.fontSize.sm}
  );
  line-height: 1.15;
  text-align: center;
  box-shadow: ${theme.shadows.sm};
`

export const PageField = styled.span`
  padding: ${theme.spacing[1]};
  border: 1px solid ${theme.colors.border.default};
  border-radius: ${theme.radii.sm};
  text-align: left;
`

export const PageAction = styled.strong`
  padding: ${theme.spacing[1]};
  border-radius: ${theme.radii.sm};
  background: ${theme.colors.brand.primary};
  color: ${theme.colors.text.inverse};
`

export const ScenePeople = styled.div`
  position: absolute;
  inset: auto ${theme.spacing[3]} 12%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  justify-items: center;
  gap: ${theme.spacing[2]};
`

export const PersonBadge = styled.div`
  display: grid;
  justify-items: center;
  align-content: center;
  width: 100%;
  max-width: 8rem;
  padding: ${theme.spacing[2]};
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.surface.raised};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.xs};
  text-align: center;
  line-height: 1.25;

  > span:last-child {
    margin-top: ${theme.spacing[1]};
  }
`

export const RolePlayLayout = styled.div`
  display: grid;
  align-items: start;
  gap: ${theme.spacing[4]};

  &[data-engaged='false'] {
    width: min(100%, 41rem);
    justify-self: center;
  }

  @media ${theme.media.md} {
    &[data-engaged='true'] {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    }
  }
`

export const RolePlayTargets = styled.div`
  position: absolute;
  inset: auto 16% 22%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  justify-items: center;
  gap: ${theme.spacing[3]};
`

export const PersonCard = styled(Button)`
  width: 100%;
  max-width: 9rem;
  min-width: 0;
  height: auto;
  padding: clamp(${theme.spacing[1]}, 1.7cqw, ${theme.spacing[3]});
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.surface.raised};
  color: ${theme.colors.text.primary};

  &[aria-pressed='true'] {
    background: ${theme.colors.brand.primary};
    color: ${theme.colors.brand.onPrimary};
    box-shadow: inset 0 0 0 2px ${theme.colors.border.focus};
  }
`

export const EventCards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing[3]};
`

export const Exhibit = styled.figure`
  display: grid;
  gap: ${theme.spacing[2]};
  min-width: 0;
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.semibold};
`

export const NotesTitle = styled.summary`
  cursor: pointer;
  color: ${(p) => resolveSlideTheme(p).muted};
`
