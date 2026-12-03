import { QuestionRoulette } from '../../../src/components/Exercise/QuestionRoulette'
import { conversationRouletteTopics } from '../Exercise/QuestionRoulette.fixtures'
import { RouteMap } from '../../../src/components/InteractiveMaterial/RouteMap'
import townMap152 from '../../materials/Course/assets/a1-09-town-map152.png'
import townMapData152 from '../../materials/Course/lessons/a1-09.json'
import shopScene157 from '../../materials/Course/assets/a1-11-shopping-scene157.png'
import shopData157 from '../../materials/Course/lessons/a1-11.json'
import partyScene160 from '../../materials/Course/assets/b1-11-scene160.png'
import partyData160 from '../../materials/Course/lessons/b1-11.json'
import cluesScene160 from '../../materials/Course/assets/b2-04-flat-evidence123.webp'
import cluesData160 from '../../materials/Course/lessons/b2-04.json'
import checkoutScene160 from '../../materials/Course/assets/c1-12-scene160.png'
import checkoutData160 from '../../materials/Course/lessons/c1-12.json'
import repairScene161 from '../../materials/Course/assets/b2-06-scene161.png'
import repairData161 from '../../materials/Course/lessons/b2-06.json'
import homeScene161 from '../../materials/Course/assets/c1-04-scene161.png'
import homeData161 from '../../materials/Course/lessons/c1-04.json'
import hotelScene161 from '../../materials/Course/assets/a1-08-scene161.png'
import hotelData161 from '../../materials/Course/lessons/a1-08.json'
import quietScene161 from '../../materials/Course/assets/b2-10-scene161.png'
import quietData161 from '../../materials/Course/lessons/b2-10.json'
import cafeData162 from '../../materials/Course/lessons/a1-10.module'
import moveScene162 from '../../materials/Course/assets/a2-05-scene162.png'
import moveData162 from '../../materials/Course/lessons/a2-05.json'
import terminalData162 from '../../materials/Course/lessons/c1-09.module'
import delayData from '../../materials/Course/lessons/a2-03.module'
import bikeData from '../../materials/Course/lessons/b1-09.module'
import flatData from '../../materials/Course/lessons/b2-09.module'
import { CourseActivity } from '../../materials/Course/CourseActivity'
import airportVocabulary81 from '../../materials/Course/assets/a1-07-vocabulary81.webp'
import { A102Lesson } from '../../materials/A102/A102Lesson'
import { A101Lesson } from '../../materials/A101/A101Lesson'
import { A103Lesson } from '../../materials/A103/A103Lesson'
import { useState } from 'react'
import { withVoiceMessageLayout } from '../../materials/shared/deviceTheme'
import { LabTile } from './LabTile'
import {
  VideoCallDemo,
  LabeledSceneDemo,
  GuidedRolePlayDemo,
} from './MaterialVariants'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeProvider } from 'styled-components'
import { createTheme } from '../../../src/foundations/theme/createTheme'
import { materialDarkTheme } from '../../../src/foundations/theme/materialDarkTheme'
import { CallSimulation } from '../../../src/components/InteractiveMaterial/CallSimulation'
import { InterviewSimulation } from '../../../src/components/InteractiveMaterial/InterviewSimulation'
import { AudioSequenceControls } from '../../../src/components/InteractiveMaterial/AudioSequenceControls'
import { GrammarTable } from '../../../src/components/InteractiveMaterial/GrammarTable'
import { GapFillExercise } from '../../../src/components/InteractiveMaterial/GapFillExercise'
import { RolePlayExercise } from '../../../src/components/InteractiveMaterial/RolePlayExercise'
import { SceneExplorer } from '../../../src/components/InteractiveMaterial/SceneExplorer'
import { MinimalPairExercise } from '../../../src/components/InteractiveMaterial/MinimalPairExercise'
import { FluencyTimer } from '../../../src/components/InteractiveMaterial/FluencyTimer'
import { BranchingConversation } from '../../../src/components/InteractiveMaterial/BranchingConversation'
import { VideoExercise } from '../../../src/components/InteractiveMaterial/VideoExercise'
import { OralReview } from '../../../src/components/InteractiveMaterial/OralReview'
import { OralReviewResult } from '../../../src/components/InteractiveMaterial/OralReviewResult'
import { CallDemo } from './CallDemo'
import { InterviewDemo } from './InterviewDemo'
import interviewPortrait from '../../materials/UXLab/assets/jun.png'
import { ConversationDemo } from './ConversationDemo'
import {
  GrammarDemo,
  GrammarFormsDemo,
  GapsDemo,
  RolePlayDemo,
  SceneDemo,
  PairsDemo,
  FluencyDemo,
  OralDemo,
  OralResultDemo,
  VideoDemo,
  ShadowingDemo,
} from './PracticeDemos'
import {
  MultipleChoiceDemo,
  RevealsDemo,
  VocabularyDemo,
  DialogueDemo,
  GuessWhoDemo,
  ListeningDemo,
  QuestionsAndDialogue,
  QuickCheckDemo,
  YourTurnDemo,
  RightOrWrongDemo,
  HomeworkDemo,
  LessonIntroDemo,
  ReceivedVideoDemo,
} from './ReuseDemos'
import * as Styled from './UXLab.stories.styles'
const meta = {
  title: 'Exercise/UX Lab',
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    CallSimulation,
    InterviewSimulation,
    AudioSequenceControls,
    GrammarTable,
    GapFillExercise,
    RolePlayExercise,
    SceneExplorer,
    MinimalPairExercise,
    FluencyTimer,
    BranchingConversation,
    VideoExercise,
    OralReview,
    OralReviewResult,
  },
  decorators: [
    (Story, context) => (
      <Styled.Stage>
        <LabTile name={context.name}>
          <Story />
        </LabTile>
      </Styled.Stage>
    ),
  ],
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const Interview: Story = { render: () => <InterviewDemo /> }
export const AdvancedInterview: Story = {
  render: () => <InterviewDemo level="c2" />,
}
export const Call: Story = { render: () => <CallDemo /> }
export const AdvancedCall: Story = { render: () => <CallDemo level="c2" /> }
export const VideoCall: Story = { render: () => <VideoCallDemo /> }
export const LabeledScene: Story = { render: () => <LabeledSceneDemo /> }
export const GuidedRolePlay: Story = { render: () => <GuidedRolePlayDemo /> }
export const Grammar: Story = { render: () => <GrammarDemo /> }
export const GrammarForms: Story = { render: () => <GrammarFormsDemo /> }
export const HiddenGrammar: Story = { render: () => <GrammarDemo hidden /> }
export const FillInTheBlanks: Story = { render: () => <GapsDemo /> }
export const RolePlay: Story = { render: () => <RolePlayDemo /> }
export const ExploreTheScene: Story = { render: () => <SceneDemo /> }
export const AdvancedScene: Story = {
  render: () => <SceneDemo level="c2" practice />,
}
export const MinimalPairs: Story = { render: () => <PairsDemo /> }
export const Fluency: Story = { render: () => <FluencyDemo /> }
export const AdvancedFluency: Story = {
  render: () => <FluencyDemo level="c2" />,
}
export const Conversation: Story = { render: () => <ConversationDemo /> }
export const FreeConversation: Story = {
  render: () => <ConversationDemo level="c2" />,
}
export const Video: Story = { render: () => <VideoDemo /> }
export const VideoRestartOnly: Story = {
  render: () => (
    <VideoExercise
      title={null}
      presentation="inline"
      playbackControls="replay-only"
      active={false}
      labels={{ replay: 'Recomeçar' }}
      youtube={{
        videoId: 'HooNbcbgi9U',
        startSeconds: 59,
        endSeconds: 93,
        title: 'Meeting new people — British Council',
      }}
    />
  ),
}
export const VideoInline: Story = {
  render: () => <VideoDemo presentation="inline" />,
}
export const OralAssessment: Story = { render: () => <OralDemo /> }
export const OralResult: Story = { render: () => <OralResultDemo /> }
export const Shadowing: Story = { render: () => <ShadowingDemo /> }
export const AdvancedShadowing: Story = {
  render: () => <ShadowingDemo level="c2" />,
}
export const MultipleChoice: Story = { render: () => <MultipleChoiceDemo /> }
export const QuickCheck: Story = { render: () => <QuickCheckDemo /> }
export const Vocabulary: Story = { render: () => <VocabularyDemo /> }
export const GuidedConversation: Story = { render: () => <DialogueDemo /> }
export const ChatRolePlay: Story = { render: () => <DialogueDemo rolePlay /> }
export const Comprehension: Story = { render: () => <RevealsDemo /> }
export const MakeYourExamples: Story = {
  render: () => <RevealsDemo kind="examples" />,
}
export const Review: Story = { render: () => <RevealsDemo kind="review" /> }
export const Challenge: Story = {
  render: () => <RevealsDemo kind="challenge" />,
}
export const GuessWho: Story = { render: () => <GuessWhoDemo /> }
export const Listening: Story = { render: () => <ListeningDemo /> }
export const DialogueAndQuestions: Story = {
  render: () => <QuestionsAndDialogue />,
}
export const YourTurn: Story = { render: () => <YourTurnDemo /> }
export const RightOrWrong: Story = { render: () => <RightOrWrongDemo /> }
export const Homework: Story = { render: () => <HomeworkDemo /> }
export const LessonIntro: Story = { render: () => <LessonIntroDemo /> }
export const NameTheseThings: Story = { render: () => <VocabularyDemo /> }
export const PairsInLesson: Story = { render: () => <PairsDemo /> }
export const ReceivedVideo: Story = { render: () => <ReceivedVideoDemo /> }
export const SequenceEmpty: Story = {
  render: () => (
    <AudioSequenceControls
      index={-1}
      count={0}
      onNext={() => {}}
      onPrevious={() => {}}
      onReplay={() => {}}
      status="Nenhum áudio disponível."
    />
  ),
}
export const SequenceLoading: Story = {
  render: () => (
    <AudioSequenceControls
      index={0}
      count={3}
      loading
      onNext={() => {}}
      onPrevious={() => {}}
      onReplay={() => {}}
      status="Carregando áudio…"
    />
  ),
}
export const DarkComponents: Story = {
  decorators: [
    (Story) => (
      <ThemeProvider
        theme={createTheme({
          colors: { text: { primary: '#F7F7F7', muted: '#B8B8B8' } },
          semantic: materialDarkTheme.semantic,
          slides: {
            canvas: '#121212',
            surface: '#1F1F1F',
            foreground: '#F7F7F7',
            muted: '#B8B8B8',
            border: '#555555',
            accent: '#FF8AA8',
          },
        })}
      >
        <Story />
      </ThemeProvider>
    ),
  ],
  render: () => (
    <Styled.ThemeCanvas>
      <Styled.Sheet>
        <GrammarDemo />
        <GrammarFormsDemo />
        <PairsDemo />
        <RolePlayDemo />
        <GapsDemo />
        <SceneDemo />
        <InterviewDemo />
        <CallDemo />
        <OralDemo />
      </Styled.Sheet>
    </Styled.ThemeCanvas>
  ),
}
export const NarrowComponents: Story = {
  render: () => (
    <Styled.Narrow>
      <Styled.Sheet>
        <GrammarDemo hidden />
        <PairsDemo />
        <RolePlayDemo />
        <GapsDemo />
        <InterviewDemo />
        <CallDemo />
        <OralResultDemo />
      </Styled.Sheet>
    </Styled.Narrow>
  ),
}

function CompactCallPreview() {
  const [connected, setConnected] = useState(false)
  return (
    <ThemeProvider
      theme={withVoiceMessageLayout({
        contentWidth: '47.5rem',
        phoneWidth: '11.875rem',
        phoneHeight: '23.75rem',
      })}
    >
      <CallSimulation
        density="compact"
        contactName="Kim"
        initials="K"
        state={connected ? 'connected' : 'idle'}
        elapsedLabel=""
        caption={
          connected
            ? 'Your phone number is 984 221 517. Is that right?'
            : undefined
        }
        onCall={() => setConnected(true)}
        onHangUp={() => setConnected(false)}
        labels={{
          idle: 'Answer Kim’s call',
          call: 'Answer',
          hangUp: 'End call',
        }}
      >
        <p>Listen and correct the contact details.</p>
      </CallSimulation>
    </ThemeProvider>
  )
}
export const CompactContactCall: Story = {
  render: () => <CompactCallPreview />,
}

export const ContextualFamilyScene: Story = {
  render: () => <A103Lesson initialPageId="s4" />,
  tags: ['visual-review'],
}
export const ConversationAndComprehension: Story = {
  render: () => <A103Lesson initialPageId="s71" />,
  tags: ['visual-review'],
}

export const ReceptionMonitor: Story = {
  render: () => <A102Lesson initialPageId="s13" />,
  tags: ['visual-review'],
}
export const AskYourTeacherOnThePhone: Story = {
  render: () => <A102Lesson initialPageId="s15" />,
  tags: ['visual-review'],
}

export const NamedGuidedConversation: Story = {
  render: () => <A103Lesson initialPageId="s72" />,
  tags: ['visual-review'],
}
export const FamilyFactsIntroductions: Story = {
  render: () => <A103Lesson initialPageId="s11" />,
  tags: ['visual-review'],
}

export const SharedPhotoAndVoiceNote: Story = {
  render: () => <A103Lesson initialPageId="s10" />,
  tags: ['visual-review', 'layout-boundary'],
}

export const PossessiveWords: Story = {
  render: () => <A102Lesson initialPageId="s10" />,
  tags: ['visual-review'],
}

export const AnswerFeedbackSounds: Story = {
  render: () => <A101Lesson initialPageId="s21" />,
  tags: ['visual-review', 'audio-review'],
}

function StaticLearnedVocabulary({ trigger }: { trigger?: 'dot' }) {
  const [visited, visit] = useState<string[]>([])
  const [selected, select] = useState<string>()
  const words = ['passport', 'suitcase', 'plane', 'taxi', 'bus', 'gate']
  return (
    <SceneExplorer
      presentation="vocabulary"
      vocabularyTrigger={trigger}
      imageUrl={airportVocabulary81}
      imageAlt="Six airport objects on a transparent background"
      hotspots={words.map((label, i) => ({
        id: label,
        label,
        prompt: '',
        example: 'Say the word in a short travel sentence',
        xPercent: [20, 50, 80][i % 3]!,
        yPercent: i < 3 ? 46 : 88,
      }))}
      selectedId={selected}
      visitedIds={visited}
      onSelect={(id) => {
        select(id)
        visit((ids) => (ids.includes(id) ? ids : [...ids, id]))
      }}
      onDismiss={() => select(undefined)}
    />
  )
}
export const LearnedVocabularyLabels: Story = {
  render: () => <StaticLearnedVocabulary />,
}

export const VocabularyDiscoveryDots: Story = {
  render: () => <StaticLearnedVocabulary trigger="dot" />,
}

export const MapReference: Story = {
  render: () => (
    <RouteMap
      {...townMapData152.activities.s_mission.map}
      image={{
        ...townMapData152.activities.s_mission.map.image,
        src: townMap152,
      }}
    />
  ),
}

export const ClothesShopScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...shopData157.activities.s_personal, type: 'scene-choice' }}
      image={shopScene157}
    />
  ),
}

export const CelebrationScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...partyData160.activities.s_mission, type: 'scene-choice' }}
      image={partyScene160}
    />
  ),
}
export const EvidenceScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...cluesData160.activities.s_mission, type: 'scene-choice' }}
      image={cluesScene160}
    />
  ),
}
export const PaymentAccessScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...checkoutData160.activities.s_reply, type: 'scene-choice' }}
      image={checkoutScene160}
    />
  ),
}

export const RepairShopScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...repairData161.activities.s_mission, type: 'scene-choice' }}
      image={repairScene161}
    />
  ),
}
export const RepairShopUpdateScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...repairData161.activities.s_reply, type: 'scene-choice' }}
      image={repairScene161}
    />
  ),
}
export const SharedHomeScene: Story = {
  render: () => (
    <CourseActivity
      activity={{
        ...homeData161.activities.s_mission_speaking,
        type: 'scene-choice',
      }}
      image={homeScene161}
    />
  ),
}
export const SharedHomeAgreementScene: Story = {
  render: () => (
    <CourseActivity
      activity={{
        ...homeData161.activities.s_reply_speaking,
        type: 'scene-choice',
      }}
      image={homeScene161}
    />
  ),
}
export const HotelHelpScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...hotelData161.activities.s_mission, type: 'scene-choice' }}
      image={hotelScene161}
    />
  ),
}
export const HotelRoomChangeScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...quietData161.activities.s_mission, type: 'scene-choice' }}
      image={quietScene161}
    />
  ),
}
export const HotelRoomOfferScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...quietData161.activities.s_reply, type: 'scene-choice' }}
      image={quietScene161}
    />
  ),
}

export const CafeOrderScene: Story = {
  render: () => (
    <CourseActivity
      activity={cafeData162.data.activities.s_mission!}
      image={cafeData162.images['a1-10-scene162']}
    />
  ),
}
export const MovingDayScene: Story = {
  render: () => (
    <CourseActivity
      activity={{ ...moveData162.activities.s_mission, type: 'scene-choice' }}
      image={moveScene162}
    />
  ),
}
export const TransportCoverageComparison: Story = {
  render: () => (
    <CourseActivity
      activity={terminalData162.data.activities.s_reply_speaking!}
      image={terminalData162.images['c1-09-scene162']}
    />
  ),
}

export const DelayStoryPictures: Story = {
  render: () => (
    <CourseActivity
      activity={delayData.data.activities.s_mission!}
      image={delayData.images['a2-03-vocabulary81']}
    />
  ),
}

export const PossibleBicycleMatch: Story = {
  render: () => (
    <CourseActivity
      activity={bikeData.data.activities.s_reply!}
      resolveImage={(key) => bikeData.images[key]!}
    />
  ),
}

export const FlatCheckUpdate: Story = {
  render: () => (
    <CourseActivity
      activity={flatData.data.activities.s_reply!}
      image={flatData.images['b2-09-scene163']}
    />
  ),
}

export const MapVocabulary: Story = {
  render: () => (
    <RouteMap
      {...townMapData152.activities.s_mission.map}
      image={{
        ...townMapData152.activities.s_mission.map.image,
        src: townMap152,
      }}
      revealedIds={['hotel']}
      selectedId="hotel"
    />
  ),
}

export const MapWithConversation: Story = {
  render: () => (
    <CourseActivity
      activity={{
        ...townMapData152.activities.s_personal,
        type: 'map',
        questionPurpose: 'conversation',
        map: {
          ...townMapData152.activities.s_personal.map,
          image: {
            ...townMapData152.activities.s_personal.map.image,
            src: townMap152,
          },
        },
      }}
    />
  ),
}

/** Whole-portrait framing for guided calls; the established default remains cover. */
export const GuidedCallWholePortrait: Story = {
  render: () => (
    <InterviewSimulation
      title="Hiring-manager interview"
      presentation="guided-call"
      imageFit="contain"
      interviewer={{ name: 'Jun', imageUrl: interviewPortrait }}
      learnerName="You"
      turnIndex={0}
      turnCount={6}
      onNext={() => {}}
      onPrevious={() => {}}
      onReplay={() => {}}
    />
  ),
}

export const QuestionRoulettePractice: Story = {
  render: () => <QuestionRoulette topics={conversationRouletteTopics} />,
  tags: ['visual-review'],
}
