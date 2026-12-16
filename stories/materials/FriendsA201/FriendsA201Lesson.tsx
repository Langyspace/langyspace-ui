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
import { Stage } from '../shared/Lesson.styles'
import { classroomChoiceSlides } from '../shared/classroomChoiceSlides'
import { Retell, PersonalPractice, SwitchRoles, QuickGuide } from './Activities'
import { watches } from './video'
import cover from './assets/cover.webp'
import choices from './classroom-choices.json'

const materialKey = 'extra-friends-a201'
const pictures = import.meta.glob<string>(
  './assets/extra-friends-a201-choice-*.webp',
  { eager: true, query: '?url', import: 'default' },
)
const practice = classroomChoiceSlides(choices, pictures, {
  eyebrow: 'Now or usually?',
})
const pages = [
  {
    id: 'cover',
    label: 'Monica’s Christmas Tree',
    content: (
      <SlidePage
        eyebrow="EXTRA (A2.01) · F.R.I.E.N.D.S · Season 6, Episode 10"
        title="Monica’s Christmas Tree"
        instruction="Describe what’s happening and compare it with what people usually do."
        cover={{
          src: cover,
          alt: 'A Christmas tree with colorful lights on one side and neat bows on the other.',
        }}
        coverPlacement="after-heading"
        width={{ mediaAspectRatio: 1672 / 941 }}
      />
    ),
  },
  ...watches.map((content, i) => ({
    id: 'watch-' + (i + 1),
    label: content.title,
    content: (active: boolean, preload: boolean) => (
      <MaterialVideoPage content={content} active={active} preload={preload} />
    ),
  })),
  {
    id: 'retell',
    label: 'Can you explain the joke?',
    content: (active: boolean, preload: boolean) => (
      <Retell active={active} preload={preload} />
    ),
  },
  { id: 'grammar', label: 'Right now or usually?', content: <QuickGuide /> },
  ...practice,
  { id: 'personal', label: 'What about you?', content: <PersonalPractice /> },
  { id: 'switch', label: 'Switch roles', content: <SwitchRoles /> },
  {
    id: 'free-conversation',
    label: 'Free conversation',
    content: (
      <FreeConversationPage instruction="What do you usually do in December? What’s different this year?" />
    ),
  },
  {
    id: 'homework',
    label: 'Find a funny moment',
    content: (active: boolean) => (
      <LessonHomeworkClosing materialKey={materialKey} active={active} />
    ),
  },
]
const ids = pages.map((page) => page.id)

export default function FriendsA201Lesson({
  initialPageId,
}: {
  initialPageId?: string
}) {
  const [pageId, setPageId] = useLessonPage(initialPageId, materialKey, ids)
  const storageKey = 'langy-notes:' + materialKey
  const notes = useLessonNotesPopup(storageKey, pageId)
  return (
    <Stage>
      <MaterialSlideDeck
        materialKey={materialKey}
        label="EXTRA (A2.01) F.R.I.E.N.D.S Present Simple x Continuous"
        pages={pages.map(({ id, label, content }) => ({
          id,
          label,
          content:
            typeof content === 'function'
              ? content(pageId === id, isUpcomingLessonPage(ids, pageId, id))
              : content,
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
    </Stage>
  )
}
