import { characterPortrait } from './characterPortraits'
import { VocabularyControls } from './VocabularyControls'
import { useState } from 'react'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { MaterialLearningDialogue as LearningDialogue } from './MaterialLearningDialogue'
import { GapFillExercise } from '../../../src/components/InteractiveMaterial/GapFillExercise'
import { QuizOption } from '../../../src/components/Quiz/QuizOption'
import { PictureImage } from '../../../src/internal/PictureImage'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import * as Styled from './LessonExercises.styles'
import { useMaterialSpeech } from './useMaterialSpeech'
import type {
  ChoiceExerciseProps,
  DialogueExerciseProps,
  GapExerciseProps,
  PromptExerciseProps,
  VocabularyExerciseProps,
} from './LessonExercises.types'

const toggle = (ids: readonly string[], id: string) =>
  ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id]

export function VocabularyExercise({ items, note }: VocabularyExerciseProps) {
  const [revealed, setRevealed] = useState<string[]>([])
  const [all, setAll] = useState(false)
  const [hint, setHint] = useState(false)
  const { speak, stop, error } = useMaterialSpeech()
  return (
    <Common.Stack>
      <VocabularyGrid
        items={items}
        revealedIds={revealed}
        onReveal={(id) =>
          setRevealed((ids) => (ids.includes(id) ? ids : [...ids, id]))
        }
        revealOnHover={false}
        imageFit="contain"
        onPlay={(id) => speak(items.find((item) => item.id === id)?.word ?? '')}
        showAll={all}
        showInitial={hint}
        imageVariant="scene"
        revealVariant="tooltip"
        density="compact"
      />
      <VocabularyControls
        showInitial={hint}
        showAll={all}
        onToggleInitial={() => setHint(!hint)}
        onToggleAll={() => setAll(!all)}
        onReset={() => {
          setRevealed([])
          setAll(false)
          setHint(false)
          stop()
        }}
      />
      {note ? <Common.Hint>{note}</Common.Hint> : null}
      {error ? <Common.Hint role="status">{error}</Common.Hint> : null}
    </Common.Stack>
  )
}

export function ChoiceExercise({
  question,
  options,
  correctIndex,
  image,
  imageBadge,
  presentation = 'default',
  choiceLayout,
  warmupWidth,
  counter,
}: ChoiceExerciseProps) {
  const [selected, setSelected] = useState<number>()
  const [attempts, setAttempts] = useState<readonly number[]>([])
  const choices = (
    <Common.Stack role="group" aria-label={question}>
      {options.map((option, index) => (
        <QuizOption
          key={`${index}-${option}`}
          letter={String.fromCharCode(65 + index)}
          feedbackOutcome={index === correctIndex ? 'correct' : 'wrong'}
          density="compact"
          aria-pressed={
            presentation === 'warmup'
              ? attempts.includes(index)
              : selected === index
          }
          disabled={
            presentation === 'warmup' && attempts.includes(correctIndex)
          }
          state={
            presentation === 'warmup'
              ? attempts.includes(index)
                ? index === correctIndex
                  ? 'correct'
                  : 'wrong'
                : 'default'
              : selected === undefined
                ? 'default'
                : selected === correctIndex && index === correctIndex
                  ? 'correct'
                  : selected === index
                    ? 'wrong'
                    : 'default'
          }
          onClick={() => {
            setSelected(index)
            setAttempts((old) => (old.includes(index) ? old : [...old, index]))
          }}
        >
          {option}
        </QuizOption>
      ))}
    </Common.Stack>
  )
  const media = image?.region ? (
    <Styled.SceneRegion>
      <PictureImage {...image} />
    </Styled.SceneRegion>
  ) : image ? (
    <Styled.Scene src={image.src} alt={image.alt} />
  ) : undefined
  return presentation === 'warmup' ? (
    <ExercisePanel
      variant="warmup"
      warmupMediaSizing="presentation"
      warmupChoiceLayout={choiceLayout}
      warmupWidth={warmupWidth}
      counter={counter}
      media={media}
      mediaBadge={imageBadge}
    >
      {choices}
    </ExercisePanel>
  ) : (
    <Common.Surface>
      {media}
      <Common.Heading $prompt>{question}</Common.Heading>
      {choices}
    </Common.Surface>
  )
}

export function DialogueExercise({ lines }: DialogueExerciseProps) {
  const [translations, setTranslations] = useState<string[]>([])
  const { speak, error } = useMaterialSpeech()
  const speakers = [...new Set(lines.map((line) => line.speaker))]
  return (
    <Common.Stack>
      <LearningDialogue
        density="compact"
        lines={lines.map((line) => ({
          id: line.id,
          speaker: line.speaker,
          content: line.text,
          translation: line.translation,
          avatarUrl: line.avatarUrl ?? characterPortrait(line.speaker),
          side: speakers.indexOf(line.speaker) % 2 ? 'end' : 'start',
          audioLabel: `Listen: ${line.text}`,
        }))}
        translatedIds={translations}
        onTranslate={(id) => setTranslations((ids) => toggle(ids, id))}
        onPlay={(id) => speak(lines.find((line) => line.id === id)?.text ?? '')}
      />
      {error ? <Common.Hint role="status">{error}</Common.Hint> : null}
    </Common.Stack>
  )
}

/** Authoring adapter; the library owns list styling, answer checks and the hint footer. */
export function PromptExercise(props: PromptExerciseProps) {
  return <QuestionList {...props} />
}

export function GapExercise({ items, choices }: GapExerciseProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [wrong, setWrong] = useState<string>()
  const active = items.find((item) => !answers[item.id])
  return (
    <GapFillExercise
      items={items.map((item) => ({ ...item, answer: answers[item.id] }))}
      activeId={active?.id}
      choices={choices.map((choice) => ({
        id: choice,
        label: choice,
        state: wrong === choice ? 'wrong' : 'default',
        feedbackOutcome: active
          ? active.answer === choice
            ? ('correct' as const)
            : ('wrong' as const)
          : undefined,
      }))}
      onSelect={(id, choice) => {
        if (items.find((item) => item.id === id)?.answer === choice) {
          setAnswers((old) => ({ ...old, [id]: choice }))
          setWrong(undefined)
        } else setWrong(choice)
      }}
    />
  )
}
