import { useCallback, useRef } from 'react'
import { VideoExercise } from '../../../src/components/InteractiveMaterial/VideoExercise'
import { ChristmasVocabulary } from './ChristmasVocabulary'
import { Questions } from './Questions'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { MaterialSlideDeck } from '../shared/MaterialSlideDeck'
import { FreeConversationPage } from '../shared/FreeConversationPage'
import { isUpcomingLessonPage } from '../shared/isUpcomingLessonPage'
import { LessonHomeworkClosing } from '../shared/LessonHomeworkClosing'
import { LessonNotes } from '../shared/LessonNotes'
import { LessonNotesTrigger } from '../shared/LessonNotesTrigger'
import { useLessonNotesPopup } from '../shared/useLessonNotesPopup'
import { useLessonPage } from '../shared/useLessonPage'
import { Stage } from '../shared/Lesson.styles'
import { classroomChoiceSlides } from '../shared/classroomChoiceSlides'
import { Retell, PersonalPractice, SwitchRoles, QuickGuide } from './Activities'
import { video } from './video'
import cover from './assets/cover.webp'
import choices from './classroom-choices.json'

const materialKey = 'extra-friends-a201'
const pictures = import.meta.glob<string>(
  './assets/extra-friends-a201-choice-*.webp',
  { eager: true, query: '?url', import: 'default' },
)
const practice = classroomChoiceSlides(choices, pictures, {
  eyebrow: 'Warm-up · Now or usually?',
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
  {
    id: 'vocabulary',
    label: 'Christmas vocabulary',
    content: <ChristmasVocabulary />,
  },
  ...practice,
  { id: 'video', label: 'Monica’s Christmas Tree · Video', content: null },
  { id: 'questions', label: 'What’s happening?', content: null },
  { id: 'retell', label: 'Can you explain the joke?', content: <Retell /> },
  { id: 'grammar', label: 'Right now or usually?', content: <QuickGuide /> },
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
    content: null,
  },
]
const ids = pages.map((page) => page.id)

export default function FriendsA201Lesson({
  initialPageId,
}: {
  initialPageId?: string
}) {
  const [pageId, setPageId] = useLessonPage(initialPageId, materialKey, ids)
  // One player serves the whole lesson. Preserve it paused while the questions are open.
  const pendingReplay = useRef<number | undefined>(undefined)
  const onPlayFromChange = useCallback(
    (playFrom: ((seconds: number) => void) | undefined) => {
      if (!playFrom || pendingReplay.current === undefined) return
      const seconds = pendingReplay.current
      pendingReplay.current = undefined
      playFrom(seconds)
    },
    [],
  )
  const replay = (seconds: number) => {
    pendingReplay.current = seconds
    setPageId('video')
  }
  const storageKey = 'langy-notes:' + materialKey
  const notes = useLessonNotesPopup(storageKey, pageId)
  return (
    <Stage>
      <MaterialSlideDeck
        materialKey={materialKey}
        label="EXTRA (A2.01) F.R.I.E.N.D.S Present Simple x Continuous"
        pages={pages.map((page) => {
          switch (page.id) {
            case 'video':
              return {
                ...page,
                content: (
                  <SlidePage
                    eyebrow="Watch"
                    title="Monica’s Christmas Tree"
                    density="compact"
                    width={{ mediaAspectRatio: 16 / 9 }}
                    instruction="Watch once. Look at the two sides of the tree and notice what Monica does at the end."
                  >
                    <VideoExercise
                      title={null}
                      aria-label="Video"
                      youtube={video}
                      active={pageId === 'video'}
                      preload={
                        pageId === 'questions' ||
                        isUpcomingLessonPage(ids, pageId, 'video')
                      }
                      onPlayFromChange={onPlayFromChange}
                      presentation="inline"
                      playbackControls="replay-only"
                      labels={{ replay: 'Recomeçar' }}
                    />
                  </SlidePage>
                ),
              }
            case 'questions':
              return { ...page, content: <Questions onReplay={replay} /> }
            case 'homework':
              return {
                ...page,
                content: (
                  <LessonHomeworkClosing
                    materialKey={materialKey}
                    active={pageId === 'homework'}
                  />
                ),
              }
            default:
              return page
          }
        })}
        pageId={pageId}
        onPageChange={(id) => {
          if (id !== 'video') pendingReplay.current = undefined
          setPageId(id)
        }}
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
