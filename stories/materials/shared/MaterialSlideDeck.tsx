import type { SlideDeckProps } from '../../../src/components/Slide/SlideDeck.types'
import { MaterialTheme } from './MaterialTheme'
import { useMaterialThemeToggle } from './MaterialAppearanceContext'
import * as Styled from './LessonDeck.styles'
import { returnToMaterialCatalog } from './materialCatalogNavigation'
import { withFreeConversationEnding } from './freeConversationEnding'
import { withHomeworkReviewPages } from './homeworkReview'
import { MaterialStudentSelectionMenu } from './MaterialStudentSelection'

type MaterialDeckProps = SlideDeckProps & { materialKey?: string }

function ThemedDeck({ materialKey, ...props }: MaterialDeckProps) {
  const themeToggle = useMaterialThemeToggle()
  return (
    <Styled.MaterialDeck
      tabIndex={-1}
      feedbackSounds
      {...props}
      actions={
        <>
          <MaterialStudentSelectionMenu />
          {props.actions}
        </>
      }
      onBack={props.onBack ?? returnToMaterialCatalog}
      pages={withHomeworkReviewPages(
        materialKey,
        withFreeConversationEnding(props.pages),
        props.pageId,
      )}
      themeToggle={themeToggle}
      data-material-theme={themeToggle?.mode}
    />
  )
}

export function MaterialSlideDeck(props: MaterialDeckProps) {
  return (
    <MaterialTheme>
      <ThemedDeck {...props} />
    </MaterialTheme>
  )
}
