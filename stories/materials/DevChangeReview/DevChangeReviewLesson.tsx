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
import { getExposureMission } from '../shared/exposureMissions'
import { LessonNotes } from '../shared/LessonNotes'
import { LessonNotesTrigger } from '../shared/LessonNotesTrigger'
import { useLessonNotesPopup } from '../shared/useLessonNotesPopup'
import { useLessonPage } from '../shared/useLessonPage'
import * as Shell from '../shared/Lesson.styles'
import { ReviewGuidedExample } from './ReviewGuidedExample'
import { ReviewVoiceNote } from './ReviewVoiceNote'
import {
  ReviewMeeting,
  ReviewDialogue,
  ReviewVocabulary,
} from './ReviewActivities'
import { TestResults, ReviewRequests } from './ReviewEvidence'
import cover from './assets/cover.webp'
import data from './content.json'

const choiceImages = import.meta.glob(
  './assets/extra-dev-change-review-choice-*.webp',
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
  'brief',
  'guided',
  'outcomes',
  'message',
  'review',
  'author',
  'decision',
  'video',
  'free-conversation',
  'homework',
] as const
export const devChangeReviewPageIds = insertClassroomChoicesAfter<string>(
  basePageIds,
  choicePages.map((page) => page.id),
  'outcomes',
  (id) => id,
)

export function DevChangeReviewLesson({
  initialPageId,
}: {
  initialPageId?: string
}) {
  const [pageId, setPageId] = useLessonPage(
    initialPageId,
    data.key,
    devChangeReviewPageIds,
  )
  const notes = useLessonNotesPopup('langy-notes:' + data.key, pageId)
  const pages = [
    {
      id: 'cover',
      label: data.title,
      content: (
        <SlidePage
          eyebrow="B2 · Developer English · 05"
          title={data.title}
          instruction="Review a teammate’s change. Then take a turn as the author"
          cover={{
            src: cover,
            alt: 'From your desk, Owen gestures on the laptop screen as he opens the code review call',
          }}
          coverPlacement="after-heading"
          width={{ mediaAspectRatio: 16 / 9 }}
        />
      ),
    },
    {
      id: 'vocabulary',
      label: 'Name the pictures',
      content: (
        <SlidePage
          eyebrow="Vocabulary"
          title="Name the pictures"
          instruction="Describe each code review moment. Choose a card to hear a useful expression"
          width={{ vocabularyColumns: 3 }}
        >
          <ReviewVocabulary active={pageId === 'vocabulary'} />
        </SlidePage>
      ),
    },
    {
      id: 'brief',
      label: 'Ask what the change is for',
      content: (
        <SlidePage
          eyebrow="Before the review"
          title="Ask what the change is for"
          instruction="Owen is sharing the old signup form. Find out what went wrong and what he wants to prevent"
          columns={2}
          density="compact"
        >
          <ReviewMeeting active={pageId === 'brief'} group="ask" />
        </SlidePage>
      ),
    },
    {
      id: 'guided',
      label: 'Practise the conversation',
      content: <ReviewGuidedExample active={pageId === 'guided'} />,
    },
    {
      id: 'outcomes',
      label: 'Compare the outcomes',
      content: (
        <SlidePage
          eyebrow="Screen share"
          title="Compare the outcomes"
          instruction="Compare the two outcomes. Tell Owen what a person can do next in each one"
          columns={2}
          density="compact"
        >
          <ReviewMeeting active={pageId === 'outcomes'} group="compare" />
        </SlidePage>
      ),
    },
    {
      id: 'message',
      label: 'Listen and answer',
      content: (
        <SlidePage
          eyebrow="A message from Priya"
          title="Listen and answer"
          instruction="Listen to Priya’s message. What does QA need, and by when?"
          columns={2}
          density="compact"
        >
          <ReviewVoiceNote active={pageId === 'message'} />
        </SlidePage>
      ),
    },
    {
      id: 'review',
      label: 'Leave a useful review',
      content: (
        <SlidePage
          eyebrow="Your review"
          title="Leave a useful review"
          instruction="Tell Owen what must change, what can wait and which check QA should run before lunch"
          columnAlignment="start"
          density="compact"
          questionsTitle={null}
          questions={
            <ReviewDialogue group="review" active={pageId === 'review'} />
          }
        >
          <ReviewRequests />
        </SlidePage>
      ),
    },
    {
      id: 'author',
      label: 'Respond as the author',
      content: (
        <SlidePage
          eyebrow="Your change"
          title="Respond as the author"
          instruction="Priya has a question about your helper. Hear her concern and decide what to do"
          columns={2}
          density="compact"
        >
          <ReviewMeeting active={pageId === 'author'} group="author" />
        </SlidePage>
      ),
    },
    {
      id: 'decision',
      label: 'Decide whether to approve',
      content: (
        <SlidePage
          eyebrow="Final review"
          title="Decide whether to approve"
          instruction="Owen has updated the signup form. Use the test results to explain your decision"
          columnAlignment="start"
          density="compact"
          questionsTitle={null}
          questions={
            <ReviewDialogue group="finish" active={pageId === 'decision'} />
          }
        >
          <TestResults />
        </SlidePage>
      ),
    },
    {
      id: 'video',
      label: data.video.title,
      content: (
        <MaterialVideoPage
          content={data.video}
          active={pageId === 'video'}
          preload={isUpcomingLessonPage(
            devChangeReviewPageIds,
            pageId,
            'video',
          )}
        />
      ),
    },
    {
      id: 'free-conversation',
      label: 'Have a free conversation',
      content: (
        <FreeConversationPage instruction="What would make a review comment useful to you, and why?" />
      ),
    },
    {
      id: 'homework',
      label:
        getExposureMission(data.key)?.title ?? 'Class complete — your homework',
      content: (
        <LessonHomeworkClosing
          title="Class complete — your homework"
          instruction="Practise your review phrases, then send your teacher a short reply as the author"
          materialKey={data.key}
          active={pageId === 'homework'}
        />
      ),
    },
  ]
  return (
    <Shell.Stage>
      <MaterialSlideDeck
        materialKey={data.key}
        label="B2 · Developer English · Reviewing changes together"
        pageId={pageId}
        onPageChange={setPageId}
        pages={insertClassroomChoicesAfter<SlideDeckPage>(
          pages,
          choicePages,
          'outcomes',
          (page) => page.id,
        )}
        overlay={
          <LessonNotes
            storageKey={'langy-notes:' + data.key}
            open={notes.isOpen}
            popupWindow={notes.popup}
            preview={notes.preview}
            error={notes.error}
            onClose={notes.close}
          />
        }
        actions={
          <LessonNotesTrigger
            ref={(el) => notes.trigger(el)}
            open={notes.isOpen}
            onClick={notes.open}
          />
        }
      />
    </Shell.Stage>
  )
}
