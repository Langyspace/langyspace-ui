import {
  classroomChoiceSlides,
  insertClassroomChoicesAfter,
} from '../shared/classroomChoiceSlides'
import choiceData from './classroom-choices.json'
import type { SlideDeckPage } from '../../../src/components/Slide/SlideDeck.types'
import { useEffect, type ReactNode } from 'react'
import { ThemeProvider } from 'styled-components'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { VoiceMessageExercise } from '../../../src/components/VoiceMessage/VoiceMessageExercise'
import { useRecordedAudio } from '../../../src/internal/useRecordedAudio'
import { voiceMessageTranscriptLabels } from '../shared/voiceMessageLabels'
import { MaterialSlideDeck } from '../shared/MaterialSlideDeck'
import { FreeConversationPage } from '../shared/FreeConversationPage'
import { LessonHomeworkClosing } from '../shared/LessonHomeworkClosing'
import { LessonNotes } from '../shared/LessonNotes'
import { LessonNotesTrigger } from '../shared/LessonNotesTrigger'
import { useLessonNotesPopup } from '../shared/useLessonNotesPopup'
import { useLessonPage } from '../shared/useLessonPage'
import { PromptExercise } from '../shared/LessonExercises'
import { MaterialVideoPage } from '../shared/MaterialVideoPage'
import { isUpcomingLessonPage } from '../shared/isUpcomingLessonPage'
import { lessonVoiceMessageTheme } from '../shared/deviceTheme'
import * as Shell from '../shared/Lesson.styles'
import { DevOralReply } from '../DevFirstDay/DevGuidedCall'
import {
  SupportVocabulary,
  SupportDialogue,
  ReproduceCall,
} from './SupportExercises'
import { TicketQueue, ShiftBoard, portraits } from './SupportVisual'
import { ConfirmationScene, FixComparison } from './SupportScenes'
import { supportRecordings } from './recordings'
import source from './content.json'
import cover from './assets/cover.webp'

const key = 'extra-dev-support'
const choiceImages = import.meta.glob(
  './assets/extra-dev-support-choice-*.webp',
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
  'triage',
  'guided',
  'listening',
  'reproduce',
  'fix',
  'retest',
  'customer',
  'handover',
  'video',
  'free-conversation',
  'homework',
] as const
export const devSupportPageIds = insertClassroomChoicesAfter<string>(
  basePageIds,
  choicePages.map((page) => page.id),
  'guided',
  (id) => id,
)

function oral(
  title: string,
  instruction: string,
  reference: ReactNode,
  reply: ReactNode,
) {
  return (
    <SlidePage
      eyebrow="Your shift"
      title={title}
      instruction={instruction}
      density="compact"
      questions={reply}
      questionsTitle={null}
    >
      {reference}
    </SlidePage>
  )
}

export function DevSupportLesson({
  initialPageId,
}: {
  initialPageId?: string
}) {
  const [pageId, setPageId] = useLessonPage(
    initialPageId,
    key,
    devSupportPageIds,
  )
  const speech = useRecordedAudio(supportRecordings)
  const notes = useLessonNotesPopup('langy-notes:' + key, pageId)
  useEffect(() => speech.stop, [speech.stop])
  const pages = [
    {
      id: 'cover',
      label: 'A day on support',
      content: (
        <SlidePage
          eyebrow="B1 / B2 · Developer English · 04"
          title="A day on support"
          instruction="Investigate two customer reports, fix a problem and brief the next developer"
          cover={{
            src: cover,
            alt: 'A support developer wearing a headset shows the phone beside her ticket queue',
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
          instruction="Look at the support desk. Choose two moments and describe them using the new words"
          width={{ vocabularyColumns: 3 }}
        >
          <SupportVocabulary speech={speech} />
        </SlidePage>
      ),
    },
    {
      id: 'triage',
      label: 'Choose and explain',
      content: oral(
        'Choose and explain',
        'Read the three support tickets. Tell your teacher which one you’d handle first and why',
        <TicketQueue />,
        <DevOralReply
          opening="Which ticket would you take first, and why?"
          cue="I’d start with ticket … because …"
          hint="Think about who’s locked out and who can still use the portal"
          example="I’d start with ticket 241 because the customer is locked out. The dashboard heading can wait"
        />,
      ),
    },
    {
      id: 'guided',
      label: 'Practise the conversation',
      content: (
        <SlidePage
          eyebrow="Guided conversation"
          title="Practise the conversation"
          instruction="Play Ruby and Niamh, swap roles and answer the questions about the two reports"
          density="compact"
          titleAudio={{
            context: 'Ruby and Niamh discuss the reports',
            status: speech.playingId?.startsWith('D.')
              ? speech.paused
                ? 'paused'
                : 'playing'
              : 'idle',
            onClick: () =>
              speech.playingId?.startsWith('D.')
                ? speech.togglePause()
                : speech.speak(source.dialogue),
          }}
          questions={
            <PromptExercise density="compact" items={source.guidedQuestions} />
          }
        >
          <SupportDialogue speech={speech} />
        </SlidePage>
      ),
    },
    {
      id: 'listening',
      label: 'Listen and answer',
      content: (
        <SlidePage
          eyebrow="Listening"
          title="Listen and answer"
          instruction="Listen to Niamh’s update and answer the questions about the customer’s phone"
          density="compact"
          columns={2}
        >
          <ThemeProvider theme={lessonVoiceMessageTheme}>
            <VoiceMessageExercise
              layout="balanced"
              contact={{
                name: 'Niamh',
                avatarUrl: portraits.Niamh,
                status: 'online',
              }}
              greeting={{ text: 'Just got off the call', timestamp: '09:12' }}
              audio={{
                id: source.listening.id,
                transcript: source.listening.text,
                src: supportRecordings.find((x) => x.id === source.listening.id)
                  ?.src,
                timestamp: '09:14',
              }}
              active={pageId === 'listening'}
              questions={[]}
              onAnswer={() => undefined}
              transcriptReveal="third-listen"
              footer={
                <PromptExercise
                  density="compact"
                  items={source.listeningQuestions}
                />
              }
              labels={{
                play: 'Listen to Niamh',
                pause: 'Pause',
                replay: 'Replay',
                loading: 'Loading audio',
                transcript: 'Transcript',
                ...voiceMessageTranscriptLabels,
                transcriptHidden: 'The transcript appears on the third listen',
                conversation: 'Support inbox',
                questions: 'Questions about the customer’s phone',
              }}
            />
          </ThemeProvider>
        </SlidePage>
      ),
    },
    {
      id: 'reproduce',
      label: 'Walk Ruby through the issue',
      content: (
        <SlidePage
          eyebrow="Team call"
          title="Walk Ruby through the issue"
          instruction="Guide Ruby through the problem until she can see it on her own phone"
          density="compact"
          columns={1}
        >
          <ReproduceCall active={pageId === 'reproduce'} />
        </SlidePage>
      ),
    },
    {
      id: 'fix',
      label: 'Fix the reset form',
      content: oral(
        'Fix the reset form',
        'Choose a fix, then show Ruby what the customer can now do',
        <FixComparison />,
        <DevOralReply
          opening="You’ve got the form open. Talk me through what you’re changing"
          cue="Recommend a fix and ask Ruby to check it"
          hint="Could the customer reach the button with the keyboard open?"
          example="I’ve made the form scroll while the keyboard is open. Watch what happens when I swipe up. Can you see Send link now?"
        />,
      ),
    },
    {
      id: 'retest',
      label: 'Ask Niamh to retest',
      content: <ConfirmationScene />,
    },
    {
      id: 'customer',
      label: 'Help the customer try again',
      content: <ConfirmationScene customer />,
    },
    {
      id: 'handover',
      label: 'Hand over the shift',
      content: oral(
        'Hand over the shift',
        'Tell the next developer what QA verified and who needs to follow up',
        <ShiftBoard />,
        <DevOralReply
          opening="I’m taking over. Where should I start?"
          cue="Brief the next developer and agree on the next steps"
          hint="Which result can the next developer rely on? Who is waiting for whom?"
          example="QA verified the reset in Safari on the iPhone. Niamh is following up with the second customer. Could you take the dashboard heading ticket?"
        />,
      ),
    },
    {
      id: 'video',
      label: source.video.title,
      content: (
        <MaterialVideoPage
          content={source.video}
          active={pageId === 'video'}
          preload={isUpcomingLessonPage(devSupportPageIds, pageId, 'video')}
        />
      ),
    },
    {
      id: 'free-conversation',
      label: 'Free conversation',
      content: (
        <FreeConversationPage instruction="When an app goes wrong, what would convince you the problem is fixed?" />
      ),
    },
    {
      id: 'homework',
      label: 'Class complete — your homework',
      content: (
        <LessonHomeworkClosing
          title="Class complete — your homework"
          instruction="Review the flashcards, repeat the support phrases and send your teacher a voice note"
          materialKey={key}
          active={pageId === 'homework'}
        />
      ),
    },
  ]
  return (
    <Shell.Stage>
      <MaterialSlideDeck
        materialKey={key}
        label="DEV.04 · A day on support"
        pageId={pageId}
        onPageChange={(next) => {
          speech.stop()
          setPageId(next)
        }}
        pages={insertClassroomChoicesAfter<SlideDeckPage>(
          pages,
          choicePages,
          'guided',
          (page) => page.id,
        )}
        overlay={
          <LessonNotes
            storageKey={'langy-notes:' + key}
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
export default DevSupportLesson
