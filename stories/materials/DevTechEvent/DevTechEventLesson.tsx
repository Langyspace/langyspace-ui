import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import {
  Number,
  Prompt,
  PromptQuestion,
} from '../../../src/components/Exercise/PromptList.styles'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import type { SlideDeckPage } from '../../../src/components/Slide/SlideDeck.types'
import { YouTubeVideoPreview } from '../A101/YouTubeVideoPreview'
import { FreeConversationPage } from '../shared/FreeConversationPage'
import { ExposureSteps } from '../shared/LessonHomeworkClosing.styles'
import * as Shell from '../shared/Lesson.styles'
import { MaterialSlideDeck } from '../shared/MaterialSlideDeck'
import exerciseHeadings from '../shared/exerciseHeadings.json'
import { useLessonPage } from '../shared/useLessonPage'
import {
  choices,
  homework,
  materialKey,
  objective,
  questions,
  title,
} from './DevTechEvent.data'
import {
  EventChoice,
  EventModel,
  EventOptions,
  EventVocabulary,
  PersonalIntroduction,
  ProjectOptions,
  TeacherPrompt,
  TechEventRolePlay,
  demoArt,
  eventAlt,
  eventArt,
} from './DevTechEventActivities'

const choicePageIds = choices.map(({ id }) => 'choice-' + id)
const ids = [
  'cover',
  'vocabulary',
  ...choicePageIds,
  'dialogue',
  'introduction',
  'role-play',
  'free-conversation',
  'homework',
]

export function DevTechEventHomework({ review = false }: { review?: boolean }) {
  return (
    <SlidePage
      layout="split"
      columns={2}
      eyebrow={review ? 'Last lesson' : 'After class'}
      title={review ? 'Review your homework' : homework.title}
      instruction={
        <Common.Stack>
          <span>
            {review ? homework.reviewInstruction : homework.instruction}
          </span>
          <ExposureSteps role="list">
            {homework.steps.map((step, index) => (
              <Prompt key={step} $compact role="listitem">
                <PromptQuestion>
                  <Number aria-hidden="true">{index + 1}</Number>
                  <p>{step}</p>
                </PromptQuestion>
              </Prompt>
            ))}
          </ExposureSteps>
        </Common.Stack>
      }
    >
      <YouTubeVideoPreview
        video={{
          title: 'HTML sign-up page for beginners',
          poster: demoArt,
          posterAlt: 'A presenter shows a printed design at a tech event',
          comment: 'I want to build this!',
        }}
      />
    </SlidePage>
  )
}

export function DevTechEventLesson({
  initialPageId,
}: {
  initialPageId?: string
}) {
  const [pageId, setPageId] = useLessonPage(initialPageId, materialKey, ids)
  const pages: readonly SlideDeckPage[] = [
    {
      id: 'cover',
      label: 'Lesson cover',
      content: (
        <SlidePage
          eyebrow="A1 · Developer English · 01"
          title={title}
          instruction={objective}
          cover={{ src: eventArt, alt: eventAlt }}
          coverPlacement="after-heading"
          width={{ mediaAspectRatio: 3 / 2 }}
        />
      ),
    },
    {
      id: 'vocabulary',
      label: exerciseHeadings.sceneVocabulary,
      content: (
        <SlidePage
          eyebrow="Vocabulary"
          title={exerciseHeadings.sceneVocabulary}
          instruction="Look around the event. Click a dot to hear the word and an example"
          width={{ mediaAspectRatio: 3 / 2 }}
        >
          <EventVocabulary active={pageId === 'vocabulary'} />
        </SlidePage>
      ),
    },
    ...choices.map((choice, index) => ({
      id: choicePageIds[index]!,
      label: choice.title,
      content: (
        <SlidePage
          eyebrow="Vocabulary practice"
          width="standard"
          density="compact"
          title={choice.title}
          instruction="Look, point to the clue and say your answer"
        >
          <EventChoice index={index} />
        </SlidePage>
      ),
    })),
    {
      id: 'dialogue',
      label: exerciseHeadings.dialogue,
      content: (
        <SlidePage
          eyebrow="Guided conversation"
          title={exerciseHeadings.dialogue}
          instruction="You are Ana and your teacher is Kim. Practise together, swap roles, then answer the questions"
          density="compact"
          questions={
            <QuestionList items={questions} numbered density="compact" />
          }
        >
          <EventModel active={pageId === 'dialogue'} />
        </SlidePage>
      ),
    },
    {
      id: 'introduction',
      label: exerciseHeadings.introduction,
      content: (
        <SlidePage
          eyebrow="Speaking"
          title={exerciseHeadings.introduction}
          instruction="Say your name, what you’re learning and what you’d like to build"
          columnAlignment="stretch"
          density="compact"
          questions={<PersonalIntroduction />}
          questionsTitle={null}
        >
          <Common.Stack>
            <ProjectOptions />
            <TeacherPrompt>
              <Common.Paragraph>
                “That’s OK. A sign-up page or a game?”
              </Common.Paragraph>
            </TeacherPrompt>
          </Common.Stack>
        </SlidePage>
      ),
    },
    {
      id: 'role-play',
      label: exerciseHeadings.roleplay,
      content: (
        <SlidePage
          eyebrow="Speaking"
          title={exerciseHeadings.roleplay}
          instruction="Choose someone to meet. Say hello and ask what they’re learning"
          width="wide"
          density="compact"
        >
          <TechEventRolePlay />
        </SlidePage>
      ),
    },
    {
      id: 'free-conversation',
      label: exerciseHeadings.freeConversation,
      content: (
        <FreeConversationPage instruction="What do you want to try at the event?">
          <EventOptions />
        </FreeConversationPage>
      ),
    },
    {
      id: 'homework',
      label: homework.title,
      content: <DevTechEventHomework />,
    },
  ]
  return (
    <Shell.Stage>
      <MaterialSlideDeck
        materialKey={materialKey}
        label={title}
        pages={pages}
        pageId={pageId}
        onPageChange={setPageId}
      />
    </Shell.Stage>
  )
}
