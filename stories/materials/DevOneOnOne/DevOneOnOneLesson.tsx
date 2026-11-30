import {
  classroomChoiceSlides,
  insertClassroomChoicesAfter,
} from '../shared/classroomChoiceSlides'
import choiceData from './classroom-choices.json'
import type { SlideDeckPage } from '../../../src/components/Slide/SlideDeck.types'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { MaterialSlideDeck } from '../shared/MaterialSlideDeck'
import { FreeConversationPage } from '../shared/FreeConversationPage'
import { MaterialVideoPage } from '../shared/MaterialVideoPage'
import { isUpcomingLessonPage } from '../shared/isUpcomingLessonPage'
import { LessonHomeworkClosing } from '../shared/LessonHomeworkClosing'
import { LessonNotes } from '../shared/LessonNotes'
import { LessonNotesTrigger } from '../shared/LessonNotesTrigger'
import { useLessonNotesPopup } from '../shared/useLessonNotesPopup'
import { useLessonPage } from '../shared/useLessonPage'
import * as Shell from '../shared/Lesson.styles'
import { materialKey } from './practice'
import { Vocabulary, VoiceNote, Guided } from './VocabularyAndAudio'
import { OneOnOneCall } from './OneOnOneCall'
import { WorkSamples, FeedbackPractice } from './evidence'
import cover from './assets/cover.webp'
import data from './content.json'

const choiceImages = import.meta.glob(
  './assets/extra-dev-one-on-one-choice-*.webp',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
) as Record<string, string>
const choicePages = classroomChoiceSlides(choiceData, choiceImages)

const basePageIds = [
  'cover',
  'vocabulary',
  'listening',
  'contribution',
  'guided',
  'one-on-one',
  'performance',
  'give-feedback',
  'next-step',
  'video',
  'free-conversation',
  'homework',
] as const
export const devOneOnOnePageIds = insertClassroomChoicesAfter<string>(
  basePageIds,
  choicePages.map((page) => page.id),
  'guided',
  (id) => id,
)

export function DevOneOnOneLesson({
  initialPageId,
}: {
  initialPageId?: string
}) {
  const [pageId, setPageId] = useLessonPage(
    initialPageId,
    materialKey,
    devOneOnOnePageIds,
  )
  const storageKey = 'langy-notes:' + materialKey,
    notes = useLessonNotesPopup(storageKey, pageId)
  const content = [
    <SlidePage
      eyebrow="B2 / C1 · Developer English · 06"
      {...data.pages[0]!}
      cover={{
        src: cover,
        alt: 'A developer sits across from Kim for their one-on-one',
      }}
      coverPlacement="after-heading"
      width={{ mediaAspectRatio: 16 / 9 }}
    />,
    <Vocabulary active={pageId === 'vocabulary'} />,
    <VoiceNote active={pageId === 'listening'} />,
    <WorkSamples />,
    <Guided active={pageId === 'guided'} />,
    <OneOnOneCall active={pageId === 'one-on-one'} />,
    <FeedbackPractice kind="performance" />,
    <FeedbackPractice kind="manager" />,
    <FeedbackPractice kind="next" />,
    <MaterialVideoPage
      content={data.video}
      active={pageId === 'video'}
      preload={isUpcomingLessonPage(devOneOnOnePageIds, pageId, 'video')}
    />,
    <FreeConversationPage instruction={data.pages[10]!.instruction} />,
    <LessonHomeworkClosing
      {...data.pages[11]!}
      materialKey={materialKey}
      active={pageId === 'homework'}
    />,
  ]
  return (
    <Shell.Stage>
      <MaterialSlideDeck
        materialKey={materialKey}
        label={'DEV.06 · ' + data.pages[0]!.title}
        pages={insertClassroomChoicesAfter<SlideDeckPage>(
          basePageIds.map((id, i) => ({
            id,
            label: data.pages[i]!.title,
            content: content[i],
          })),
          choicePages,
          'guided',
          (page) => page.id,
        )}
        pageId={pageId}
        onPageChange={setPageId}
        overlay={
          <LessonNotes
            storageKey={storageKey}
            open={notes.isOpen}
            popupWindow={notes.popup}
            preview={notes.preview}
            error={notes.error}
            onClose={notes.close}
          />
        }
        actions={
          <LessonNotesTrigger
            ref={notes.trigger}
            open={notes.isOpen}
            onClick={notes.open}
          />
        }
      />
    </Shell.Stage>
  )
}
