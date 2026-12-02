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

export const VocabularyCanvas = styled.div`
  position: relative;
  isolation: isolate;
  container-type: inline-size;

  /* Use this canvas for the scene's container queries and layer its controls above the artwork. */
  > section > div {
    container-type: normal;
  }

  > section button[aria-expanded] {
    z-index: 2;
  }
`

export const VocabularyLaptopArtwork = styled.img`
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  border-radius: ${theme.slides.panelRadius};
  pointer-events: none;
  mask-image:
    linear-gradient(
      to right,
      ${theme.colors.palette.black} 71.6%,
      transparent 73.2%
    ),
    linear-gradient(
      to bottom,
      transparent 59.6%,
      ${theme.colors.palette.black} 61.2%
    );
  mask-composite: intersect;
`

const vocabularyScreenInsets = {
  html: '65% 67.4% 18% 9%',
  css: '65% 34.8% 18% 41.2%',
}

export const VocabularyLaptopScreen = styled.div<{
  $kind: keyof typeof vocabularyScreenInsets
}>`
  position: absolute;
  inset: ${({ $kind }) => vocabularyScreenInsets[$kind]};
  z-index: 1;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: clamp(2px, 0.65cqw, ${theme.spacing[2]});
  pointer-events: none;
  color: ${theme.colors.text.primary};
  line-height: 1.15;

  > code {
    font-family: ${theme.typography.fontFamily.mono};
    font-size: clamp(0.53rem, 2.45cqw, ${theme.typography.fontSize.lg});
    white-space: nowrap;
  }

  > strong {
    color: ${theme.colors.text.info};
    font-size: clamp(
      ${theme.typography.fontSize.xs},
      3.55cqw,
      ${theme.typography.fontSize['2xl']}
    );
  }
`

export const VocabularyReference = styled.span`
  display: block;
  margin-top: ${theme.spacing[1]};
  color: ${(p) => resolveSlideTheme(p).muted};
`

export const SceneWithReference = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  align-items: center;
  gap: ${theme.spacing[3]};
`

const referenceBase = styled.div`
  display: grid;
  align-content: center;
  gap: ${theme.spacing[1]};
  min-width: 0;
  padding: clamp(${theme.spacing[2]}, 3vw, ${theme.spacing[4]});
  border: 1px solid ${theme.colors.border.default};
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.surface.raised};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.xs};
`

export const CodeReference = styled(referenceBase)`
  font-size: clamp(
    ${theme.typography.fontSize.xs},
    1.3vw,
    ${theme.typography.fontSize.md}
  );
  line-height: 1.5;

  > strong {
    margin-bottom: ${theme.spacing[1]};
    font-size: clamp(
      ${theme.typography.fontSize.sm},
      1.4vw,
      ${theme.typography.fontSize.lg}
    );
  }

  > code {
    overflow-wrap: anywhere;
    font-family: ${theme.typography.fontFamily.mono};
  }
`

export const SketchReference = styled(referenceBase)`
  line-height: 1.15;
`

export const PageField = styled.span`
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
  border: 1px solid ${theme.colors.border.default};
  border-radius: ${theme.radii.sm};
`

export const PageAction = styled.strong`
  justify-self: start;
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
  border-radius: ${theme.radii.sm};
  background: ${theme.colors.brand.primary};
  color: ${theme.colors.text.inverse};
`

export const ProfileOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${theme.spacing[2]};
`

export const PersonBadge = styled.div`
  box-sizing: border-box;
  display: grid;
  justify-items: center;
  align-content: start;
  gap: ${theme.spacing[1]};
  width: 100%;
  padding: clamp(${theme.spacing[2]}, 2cqw, ${theme.spacing[3]});
  border: 1px solid ${theme.colors.border.default};
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.surface.raised};
  color: ${theme.colors.text.primary};
  font-size: clamp(
    ${theme.typography.fontSize.xs},
    2.8vw,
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

export const NetworkingScene = styled.div`
  display: grid;
  gap: ${theme.spacing[3]};
`

export const RolePlayTargets = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing[3]};
`

export const PersonCard = styled(Button)`
  width: 100%;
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

  > :first-child {
    aspect-ratio: 3 / 2;
  }
`

export const NotesTitle = styled.summary`
  cursor: pointer;
  color: ${(p) => resolveSlideTheme(p).muted};
`
