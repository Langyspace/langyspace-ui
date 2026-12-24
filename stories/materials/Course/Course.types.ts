import type {
  AuthoredLessonPage,
  ReviewedPrompt,
} from '../shared/ReviewedLesson.types'
import type { RouteMapProps } from '../../../src/components/InteractiveMaterial/RouteMap.types'
import type { QuestionRouletteTopic } from '../../../src/components/Exercise/QuestionRoulette.types'
import type { GuidedScenarioCase } from '../shared/GuidedScenario.types'
import type { SceneHotspot } from '../../../src/components/InteractiveMaterial/SceneExplorer.types'
export interface CourseOption {
  pictures?: readonly { id: string; label: string; index: number }[]
  /** Standalone image key for a comparison option with no shared atlas. */
  image?: string
  map?: CourseActivity['map']
  id: string
  title: string
  facts: readonly { id: string; label: string; value: string }[]
}
export interface CourseActivity {
  questionPurpose?: 'conversation' | 'comprehension' | 'response'
  type:
    | 'facts'
    | 'choices'
    | 'comparison'
    | 'sequence'
    | 'map'
    | 'menu'
    | 'timeline'
    | 'chart'
    | 'scene-choice'
    | 'roulette'
    | 'guided-scenario'
    | 'right-or-wrong'
    | 'fluency'
    | 'match'
  title: string
  /** Right or wrong?: sentences with typical mistakes from this lesson's grammar. */
  judgements?: readonly {
    id: string
    sentence: string
    correctChoice: 'right' | 'wrong'
    correction?: string
    reason?: string
  }[]
  /** Desafio 4-3-2: the same topic in shorter rounds, with sentence starters. */
  fluency?: {
    prompt: string
    rounds: readonly number[]
    support: readonly string[]
  }
  /** Match pairs: link each prompt to its answer. */
  pairs?: readonly { id: string; prompt: string; answer: string }[]
  pairLabels?: { prompt: string; answer: string }
  topics?: readonly QuestionRouletteTopic[]
  scenario?: {
    imageAlt: string
    cases: readonly Omit<GuidedScenarioCase, 'image' | 'facts'>[]
  }
  /** Optional noun/metadata label for the reference, never task instructions. */
  referenceLabel?: string
  /** Coherent reference prose, kept beside its evidence-based questions. */
  referenceParagraphs?: readonly string[]
  vocabulary?: Readonly<Record<string, { id: string; text: string }>>
  image?: string
  scene?: {
    alt: string
    aspectRatio: number
    hotspots: readonly (SceneHotspot & { hint: string; answer: string })[]
  }
  pictureGrid?: { columns: number; rows: number; sourceAspectRatio: number }
  pictures?: readonly { id: string; label: string; index: number }[]
  stages?: readonly { id: string; label: string }[]
  facts?: readonly { id: string; label: string; value: string }[]
  options?: readonly CourseOption[]
  questions: readonly ReviewedPrompt[]
  map?: Omit<RouteMapProps, 'onSelect' | 'footer' | 'children'>
  chart?: {
    items: readonly {
      id: string
      label: string
      description: string
      values: readonly number[]
    }[]
  }
  menu?: readonly {
    pictureIndex?: number
    id: string
    label: string
    price: number
    group: 'drink' | 'food'
  }[]
}
export interface CourseLessonData {
  version: number
  code: string
  key: string
  title: string
  goal: string
  notesStorageKey?: string
  freeConversationInstruction: string
  freeConversationMinutes: number
  pages: readonly AuthoredLessonPage[]
  activities: Readonly<Record<string, CourseActivity>>
}
export interface CourseLessonProps {
  materialKey: string
  initialPageId?: string
  learnerName?: string
}

export interface PreparedCourseData {
  data: CourseLessonData
  recordings: readonly import('../../../src/internal/useRecordedAudio.types').PreparedRecording[]
  images: Readonly<Record<string, string>>
}
