import { styled } from 'styled-components'
import { Button } from '../../../src/components/Button/Button'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { theme } from '../../../src/foundations/theme/theme'
import { resolveSlideTheme } from '../../../src/foundations/theme/resolveSlideTheme'

export const Artwork = styled.img`
  display: block;
  width: 100%;
  height: auto;
  border-radius: ${theme.radii.lg};
`

export const EventVocabularyGrid = styled(VocabularyGrid)`
  @media (min-width: 31rem), (min-width: 26.25rem) and (max-height: 40rem) {
    && {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
  }

  @media (max-height: 40rem) {
    && {
      gap: ${theme.spacing[2]};
    }

    && > button {
      padding: ${theme.spacing[1]};
    }

    && > button > span {
      gap: ${theme.spacing[1]};
      padding: ${theme.spacing[1]};
    }
  }
`

export const VocabularyClue = styled.span`
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 4.75rem;
  aspect-ratio: 3 / 2;

  @media (max-height: 40rem) {
    grid-template-rows: minmax(0, 1fr);
    min-height: 0;
    max-height: clamp(4rem, 13dvh, 6rem);
  }
`

export const VocabularyPhoto = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  border-radius: ${theme.radii.md};
  object-fit: contain;
`

export const VocabularyCode = styled.span`
  display: grid;
  gap: ${theme.spacing[2]};
  text-align: center;
  font-size: ${theme.typography.fontSize.sm};

  > code {
    font-family: ${theme.typography.fontFamily.mono};
    font-size: ${theme.typography.fontSize.xs};
  }

  > strong {
    font-size: ${theme.typography.fontSize.xl};
  }
`

export const StyledHeading = styled.strong`
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
  border-radius: ${theme.radii.sm};
  background: ${theme.colors.surface.raised};
  color: ${theme.colors.text.info};
`

export const VocabularyWord = styled.strong`
  display: grid;
  min-block-size: ${theme.spacing[6]};
  place-items: center;
  font-size: ${theme.typography.fontSize.sm};

  > svg {
    width: ${theme.spacing[4]};
    height: ${theme.spacing[4]};
    color: ${(p) => resolveSlideTheme(p).muted};
  }

  &[data-selected='true'] {
    text-decoration: underline;
    text-decoration-color: ${(p) => resolveSlideTheme(p).accent};
    text-decoration-thickness: 2px;
    text-underline-offset: ${theme.spacing[1]};
  }
`

export const VocabularyExample = styled.div`
  display: grid;
  align-content: center;
  gap: ${theme.spacing[1]};
  min-block-size: ${theme.spacing[12]};
  font-size: ${theme.typography.fontSize.sm};
  line-height: ${theme.typography.lineHeight.snug};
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

export const VocabularySignup = styled.span`
  display: grid;
  justify-self: stretch;
  gap: ${theme.spacing[1]};
  font-size: ${theme.typography.fontSize.xs};
  line-height: 1.15;
  text-align: left;

  @media (max-height: 40rem) {
    > * {
      padding-block: 2px;
    }
  }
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
