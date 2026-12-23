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
import {
  Warmup,
  Vocabulary,
  VoiceNote,
  Guided,
  Grammar,
  Mission,
} from './BoardingPassViagem01Pages'
import cover from '../Course/assets/a1-07-cover81.webp'
import data from './content.json'

export const boardingPassViagem01PageIds = [
  'cover',
  'warmup',
  'vocabulary',
  'listening',
  'guided',
  'grammar',
  'mission',
  'video',
  'free-conversation',
  'homework',
] as const

export function BoardingPassViagem01Lesson({
  initialPageId,
}: {
  initialPageId?: string
}) {
  const [pageId, setPageId] = useLessonPage(
    initialPageId,
    materialKey,
    boardingPassViagem01PageIds,
  )
  const storageKey = 'langy-notes:' + materialKey,
    notes = useLessonNotesPopup(storageKey, pageId)
  const content = [
    <SlidePage
      eyebrow="A2 / B1 · Boarding Pass · Viagem 01"
      {...data.pages[0]!}
      cover={{
        src: cover,
        alt: 'Ana and Kim talking in an airport terminal next to a suitcase',
      }}
      coverPlacement="after-heading"
      width={{ mediaAspectRatio: 16 / 9 }}
    />,
    <Warmup />,
    <Vocabulary active={pageId === 'vocabulary'} />,
    <VoiceNote active={pageId === 'listening'} />,
    <Guided active={pageId === 'guided'} />,
    <Grammar />,
    <Mission />,
    <MaterialVideoPage
      content={data.video}
      active={pageId === 'video'}
      preload={isUpcomingLessonPage(
        boardingPassViagem01PageIds,
        pageId,
        'video',
      )}
    />,
    <FreeConversationPage instruction={data.pages[8]!.instruction} />,
    <LessonHomeworkClosing
      {...data.pages[9]!}
      materialKey={materialKey}
      active={pageId === 'homework'}
    />,
  ]
  return (
    <Shell.Stage>
      <MaterialSlideDeck
        materialKey={materialKey}
        label={'BP.V01 · ' + data.pages[0]!.title}
        pages={boardingPassViagem01PageIds.map((id, i) => ({
          id,
          label: data.pages[i]!.title,
          content: content[i],
        }))}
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
