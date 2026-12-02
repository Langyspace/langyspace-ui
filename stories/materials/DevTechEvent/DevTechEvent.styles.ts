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

export const ChoiceArtwork = styled(Scene)`
  container-type: inline-size;
`

// Center the demo on its monitor and keep the form above the audience.
const artworkInsets = {
  demo: '11% 42% 60% 23%',
  laptop: '53% 34% 20% 29%',
  paper: '20% 25% 19% 23%',
}

export const SurfaceContent = styled.div<{
  $surface: keyof typeof artworkInsets
}>`
  position: absolute;
  inset: ${({ $surface }) => artworkInsets[$surface]};
  display: grid;
  align-content: center;
  gap: clamp(2px, 0.8cqw, ${theme.spacing[2]});
  color: ${theme.colors.text.primary};
  font-size: clamp(0.625rem, 3cqw, ${theme.typography.fontSize.sm});
  line-height: 1.15;
  text-align: center;

  &[data-surface='laptop'] > strong {
    font-size: clamp(0.875rem, 6cqw, ${theme.typography.fontSize['2xl']});
  }

  @container (max-width: 240px) {
    &[data-surface='demo'] {
      gap: 1px;

      > * {
        padding-block: 0;
      }

      > [data-screen-title] {
        display: none;
      }
    }
  }
`

export const PageField = styled.span`
  padding: clamp(1px, 0.7cqw, ${theme.spacing[1]})
    clamp(3px, 1cqw, ${theme.spacing[2]});
  border: 1px solid ${theme.colors.border.default};
  border-radius: ${theme.radii.sm};
  text-align: left;

  [data-surface='demo'] & {
    background: ${theme.colors.surface.raised};
  }

  [data-surface='paper'] & {
    border-color: currentColor;
  }
`

export const PageAction = styled.strong`
  padding: clamp(1px, 0.7cqw, ${theme.spacing[1]});
  border-radius: ${theme.radii.sm};
  background: ${theme.colors.brand.primary};
  color: ${theme.colors.text.inverse};

  [data-surface='paper'] & {
    justify-self: start;
    padding-inline: clamp(4px, 1.5cqw, ${theme.spacing[3]});
    color: inherit;
    background: transparent;
    border: 1px solid currentColor;
  }
`

export const RoomSign = styled.span`
  position: absolute;
  inset: 4.5% 4.3% 82% 68.5%;
  display: grid;
  place-items: center;
  transform: rotate(-2.5deg);
  color: ${theme.colors.text.primary};
  font-size: clamp(0.625rem, 3.8cqw, ${theme.typography.fontSize.lg});
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: 1;
  white-space: nowrap;

  @container (max-width: 150px) {
    font-size: 0.5625rem;
  }
`

export const ScenePeople = styled.div`
  position: absolute;
  inset: auto ${theme.spacing[3]} 20%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  justify-items: center;
  gap: ${theme.spacing[2]};
`

export const PersonBadge = styled.div`
  box-sizing: border-box;
  display: grid;
  justify-items: center;
  align-content: start;
  gap: ${theme.spacing[1]};
  width: 100%;
  max-width: 9.5rem;
  padding: clamp(${theme.spacing[2]}, 2cqw, ${theme.spacing[3]});
  border: 1px solid ${theme.colors.border.default};
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.surface.raised};
  color: ${theme.colors.text.primary};
  font-size: clamp(
    ${theme.typography.fontSize.xs},
    2.8cqw,
    ${theme.typography.fontSize.sm}
  );
  text-align: center;
  line-height: 1.25;
`

export const PersonName = styled.strong`
  font-size: ${theme.typography.fontSize.md};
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
