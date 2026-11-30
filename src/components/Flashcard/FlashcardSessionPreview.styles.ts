import { styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { FlashcardSession } from './FlashcardSession'
import * as Back from './FlashcardBack.styles'
import * as Front from './FlashcardFront.styles'
import * as ImagePanel from './FlashcardImagePanel.styles'
import * as RatingButton from './FlashcardRatingButton.styles'
import * as Session from './FlashcardSession.styles'
import * as Word from './FlashcardWord.styles'

/** Fit the portal session to the demo phone screen at its actual layout size. */
export const FlashcardSessionPreview = styled(FlashcardSession)`
  && {
    height: 100%;
    min-height: 0;
    --fc-stage-padding-block: ${theme.spacing[1]} ${theme.spacing[2]};
    --fc-stage-padding-inline: ${theme.spacing[1]};
    --fc-card-min-height: 0rem;
    --fc-card-fluid-height: 100%;
    --fc-card-max-height: 22rem;
    --fc-front-padding: ${theme.spacing[2]};
    --fc-back-padding: ${theme.spacing[2]};
    --fc-image-panel-size: clamp(6rem, 32svh, 9rem);
    --fc-word-zone-gap: ${theme.spacing[1]};
    --fc-word-zone-margin-top: 0;
    --fc-word-zone-offset-y: 0;
    --fc-footer-min-height: 0px;
    --fc-footer-padding-block: ${theme.spacing[1]};
    --fc-footer-padding-inline: ${theme.spacing[1]};
    --fc-rate-row-gap: ${theme.spacing[1]};
    --fc-rate-question-margin: ${theme.spacing[1]};
    --fc-word-font-size: ${theme.typography.fontSize['2xl']};
    --fc-back-translation-size: ${theme.typography.fontSize['2xl']};

    ${Session.Header} {
      gap: ${theme.spacing[2]};
      padding: ${theme.spacing[1]};
    }

    ${Session.BackButton} {
      width: ${theme.spacing[8]};
      height: ${theme.spacing[8]};
    }

    ${Front.Root}:has(${Session.PromptZone}) ${ImagePanel.Root} {
      height: clamp(7rem, 42svh, 13rem);
      min-height: 5rem;

      ${Session.Picture}, ${Session.RegionPicture} {
        width: 100%;
        height: 100%;
      }

      &::after {
        opacity: 0;
      }
    }

    ${Session.PromptText} {
      padding-inline: ${theme.spacing[1]};
      font-size: clamp(
        ${theme.typography.fontSize.lg},
        8vw,
        ${theme.typography.fontSize.xl}
      );
    }

    ${Back.Root} {
      gap: ${theme.spacing[2]};
    }

    ${Back.Term} {
      font-size: ${theme.typography.fontSize.lg};
      line-height: ${theme.typography.lineHeight.snug};
      overflow-wrap: anywhere;

      > button {
        flex: none;
      }
    }

    ${Back.Translation} {
      overflow-wrap: anywhere;
    }

    ${Back.Example}, ${Word.Example} {
      color: var(--fc-ink-2);
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeight.medium};
      line-height: 1.4;
    }

    ${RatingButton.Button} {
      min-height: ${theme.sizes.control.md};
      padding: ${theme.spacing[1]} 0;
    }

    @media (max-width: ${theme.breakpoints.phonePreview}) {
      --fc-stage-padding-block: 0 ${theme.spacing[1]};
      --fc-front-padding: ${theme.spacing[1]};
      --fc-back-padding: ${theme.spacing[1]};
      --fc-back-translation-size: ${theme.typography.fontSize.xl};
      --fc-footer-padding-block: 0 ${theme.spacing[1]};

      ${Session.Header} {
        padding-block: 0;
      }

      ${Back.Root} {
        gap: ${theme.spacing[1]};
      }

      ${RatingButton.Label} {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
`
