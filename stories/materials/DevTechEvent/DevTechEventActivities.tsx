import { useState } from 'react'
import { Avatar } from '../../../src/components/Avatar/Avatar'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { QuizOption } from '../../../src/components/Quiz/QuizOption'
import { VocabularyControls } from '../../../src/components/Exercise/VocabularyControls'
import { SceneExplorer } from '../../../src/components/InteractiveMaterial/SceneExplorer'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { characterPortrait } from '../shared/characterPortraits'
import { MaterialLearningDialogue } from '../shared/MaterialLearningDialogue'
import { useMaterialTeacher } from '../shared/MaterialTeacherContext'
import { useSceneAudio } from '../shared/useSceneAudio'
import {
  choices,
  dialogue,
  participants,
  personalTurns,
  rolePlayCues,
  vocabulary,
} from './DevTechEvent.data'
import { dialogueClips, vocabularyClips } from './DevTechEvent.recordings'
import * as S from './DevTechEvent.styles'
import eventArt from './assets/event.webp'
import badgesArt from './assets/badges.webp'
import workshopArt from './assets/workshop.webp'
import demoArt from './assets/demo.webp'
import htmlArt from './assets/html.webp'
import peopleArt from './assets/people.webp'
import sketchArt from './assets/sketch.webp'

export const eventAlt =
  'The check-in desk, web workshop and demo at a community tech event'
export { eventArt, demoArt }

const media = {
  badges: badgesArt,
  workshop: workshopArt,
  demo: demoArt,
  html: htmlArt,
  people: peopleArt,
  sketch: sketchArt,
}
const hotspots = vocabulary.map((word) => ({ ...word, prompt: null }))
const portraitCards = [
  { name: 'Ana', subject: 'HTML' },
  { name: 'Alex', subject: 'English' },
  { name: 'Kim', subject: 'CSS' },
]

function FormSketch() {
  return (
    <>
      <S.PageField>Name</S.PageField>
      <S.PageField>Email</S.PageField>
      <S.PageAction>Sign up</S.PageAction>
    </>
  )
}

export function ChoiceScene({
  id,
  alt,
}: {
  id: (typeof choices)[number]['id']
  alt: string
}) {
  return (
    <S.ChoiceArtwork>
      <S.Artwork src={media[id]} alt={alt} />
      {id === 'workshop' && <S.RoomSign>Room 2</S.RoomSign>}
      {id === 'demo' && (
        <S.SurfaceContent $surface="demo" data-surface="demo">
          <strong data-screen-title>Sign-up page</strong>
          <S.PageField>Email</S.PageField>
          <S.PageAction>Sign up</S.PageAction>
        </S.SurfaceContent>
      )}
      {id === 'html' && (
        <S.SurfaceContent $surface="laptop" data-surface="laptop">
          <strong>HTML</strong>
          <span>Build a web page</span>
        </S.SurfaceContent>
      )}
      {id === 'people' && (
        <S.ScenePeople>
          {portraitCards.map(({ name, subject }) => (
            <S.PersonBadge key={name}>
              <Avatar
                initials={name[0]!}
                imageUrl={characterPortrait(name)}
                size="sm"
              />
              <S.PersonName>{name}</S.PersonName>
              <span>Learning {subject}</span>
            </S.PersonBadge>
          ))}
        </S.ScenePeople>
      )}
      {id === 'sketch' && (
        <S.SurfaceContent $surface="paper" data-surface="paper">
          <FormSketch />
        </S.SurfaceContent>
      )}
    </S.ChoiceArtwork>
  )
}

export function EventChoice({ index }: { index: number }) {
  const { id, title, alt, options, correct } = choices[index]!
  const [attempted, setAttempted] = useState<readonly number[]>([])
  const done = attempted.includes(correct)
  return (
    <ExercisePanel
      variant="warmup"
      warmupWidth="standard"
      warmupMediaSizing="presentation"
      counter={`${index + 1}/${choices.length}`}
      media={<ChoiceScene id={id} alt={alt} />}
    >
      <Common.Stack role="group" aria-label={title}>
        {options.map((option, position) => {
          const selected = attempted.includes(position)
          return (
            <QuizOption
              key={option}
              letter={String.fromCharCode(65 + position)}
              density="compact"
              feedbackOutcome={position === correct ? 'correct' : 'wrong'}
              state={
                selected
                  ? position === correct
                    ? 'correct'
                    : 'wrong'
                  : 'default'
              }
              aria-pressed={selected}
              disabled={done}
              onClick={() =>
                setAttempted((old) =>
                  old.includes(position) ? old : [...old, position],
                )
              }
            >
              {option}
            </QuizOption>
          )
        })}
      </Common.Stack>
    </ExercisePanel>
  )
}

export function EventVocabulary({ active }: { active: boolean }) {
  const [selectedId, select] = useState<string>()
  const audio = useSceneAudio(active, vocabularyClips)
  return (
    <Common.Stack>
      <SceneExplorer
        imageSizing="presentation"
        imageUrl={eventArt}
        imageAlt={eventAlt}
        presentation="vocabulary"
        vocabularyTrigger="label"
        labelVisibility="always"
        hotspots={hotspots}
        selectedId={selectedId}
        playingId={audio.playingId}
        visitedIds={[]}
        onSelect={select}
        onDismiss={() => {
          select(undefined)
          audio.stop()
        }}
        onPlayHotspot={audio.play}
        labels={{ initial: '', play: 'Listen again' }}
      />
      {audio.error && <Common.Hint role="alert">{audio.error}</Common.Hint>}
    </Common.Stack>
  )
}

export function EventModel({ active }: { active: boolean }) {
  const [translatedIds, setTranslated] = useState<string[]>([])
  const audio = useSceneAudio(active, dialogueClips)
  return (
    <Common.Stack>
      <MaterialLearningDialogue
        density="compact"
        translatedIds={translatedIds}
        onTranslate={(id) =>
          setTranslated((old) =>
            old.includes(id) ? old.filter((item) => item !== id) : [...old, id],
          )
        }
        playingId={audio.playingId}
        onPlay={audio.play}
        lines={dialogue.map((line) => ({
          id: line.id,
          side: line.speaker === 'Kim' ? 'start' : 'end',
          speaker: line.speaker,
          avatarUrl: characterPortrait(line.speaker),
          content: line.text,
          translation: line.translation,
          audioLabel: dialogueClips[line.id]
            ? `Play ${line.speaker}’s line`
            : undefined,
        }))}
      />
      {audio.error && <Common.Hint role="alert">{audio.error}</Common.Hint>}
    </Common.Stack>
  )
}

type OralTurn = {
  id: string
  opening?: string
  cue: string
  hint: string
  example: string
}

function OralSupport({
  turns,
  speaker,
  avatar,
}: {
  turns: readonly OralTurn[]
  speaker: string
  avatar?: string
}) {
  const [step, setStep] = useState(0)
  const active = step === 0 ? -1 : Math.floor((step - 1) / 2)
  const stage = step === 0 ? 'cue' : step % 2 === 1 ? 'hint' : 'example'
  const total = turns.length * 2
  return (
    <MaterialLearningDialogue
      density="compact"
      footerAction={
        <VocabularyControls
          interaction="progressive"
          density="compact"
          showInitial={step > 0}
          onToggleInitial={() => setStep((old) => (old + 1) % (total + 1))}
          labels={{
            hint:
              step === total
                ? 'Hide speaking support'
                : stage === 'hint'
                  ? 'Show example answer'
                  : 'Show speaking hint',
          }}
        />
      }
      lines={turns.flatMap((turn, index) => [
        ...(turn.opening
          ? [
              {
                id: turn.id + '-teacher',
                side: 'start' as const,
                speaker,
                avatarUrl: avatar,
                content: turn.opening,
              },
            ]
          : []),
        {
          id: turn.id,
          side: 'end' as const,
          speaker: 'You',
          participant: 'learner' as const,
          content: index === active ? turn[stage] : turn.cue,
        },
      ])}
    />
  )
}

export function TeacherPrompt({ children }: { children: React.ReactNode }) {
  return (
    <details>
      <S.NotesTitle>Teacher prompts</S.NotesTitle>
      <Common.Stack>{children}</Common.Stack>
    </details>
  )
}

export function PersonalIntroduction() {
  const teacher = useMaterialTeacher()
  return (
    <OralSupport
      turns={personalTurns}
      speaker={teacher.name}
      avatar={teacher.avatarUrl}
    />
  )
}

export function EventOptions() {
  return (
    <S.EventCards>
      <S.Exhibit>
        <ChoiceScene
          id="workshop"
          alt="Participants practising on laptops at a workshop"
        />
        <figcaption>HTML workshop</figcaption>
      </S.Exhibit>
      <S.Exhibit>
        <ChoiceScene
          id="demo"
          alt="A presenter shows a sign-up page to attendees"
        />
        <figcaption>Sign-up page demo</figcaption>
      </S.Exhibit>
    </S.EventCards>
  )
}

export function ProjectOptions() {
  return (
    <Common.Stack>
      <S.Artwork src={badgesArt} alt="Name badges on the check-in desk" />
      <Common.Row>
        <Common.Chip>HTML</Common.Chip>
        <Common.Chip>CSS</Common.Chip>
      </Common.Row>
      <S.EventCards>
        <S.Exhibit>
          <ChoiceScene id="sketch" alt="Sketch for a web page" />
          <figcaption>Build a sign-up page</figcaption>
        </S.Exhibit>
        <S.Exhibit>
          <ExercisePanel
            variant="monitor"
            workstationMeta={{ appLabel: 'Game' }}
            screenAspectRatio={16 / 9}
            screenTextAlign="center"
          >
            <Common.Heading as="p">Play again?</Common.Heading>
          </ExercisePanel>
          <figcaption>Build a game</figcaption>
        </S.Exhibit>
      </S.EventCards>
    </Common.Stack>
  )
}

export function TechEventRolePlay() {
  const [name, select] = useState<(typeof participants)[number]['name']>()
  const person = participants.find((candidate) => candidate.name === name)
  return (
    <S.RolePlayLayout data-engaged={Boolean(person)}>
      <S.Scene>
        <S.Artwork
          src={peopleArt}
          alt="A corner of the event between the workshop and the demo"
        />
        <S.RolePlayTargets>
          {participants.map((participant) => (
            <S.PersonCard
              key={participant.name}
              variant="secondary"
              aria-pressed={participant.name === name}
              onClick={() => select(participant.name)}
            >
              <Avatar
                initials={participant.name.slice(0, 1)}
                name={participant.name}
                imageUrl={characterPortrait(participant.name)}
                description={participant.area}
                size="md"
                textTone="inherit"
              />
            </S.PersonCard>
          ))}
        </S.RolePlayTargets>
      </S.Scene>
      {person && (
        <Common.Stack>
          <OralSupport
            key={person.name}
            turns={rolePlayCues}
            speaker={person.name}
          />
          <TeacherPrompt key={person.name + '-notes'}>
            <Common.Paragraph>
              “Hi, I’m {person.name}. Nice to meet you!”
            </Common.Paragraph>
            <Common.Paragraph>
              “I’m learning {person.learning}. What about you?”
            </Common.Paragraph>
            <Common.Paragraph>
              “Nice! Do you want to {person.action}?”
            </Common.Paragraph>
            <Common.Paragraph>
              Yes → “Great! It’s over here.” No → “No problem. See you later!”
            </Common.Paragraph>
          </TeacherPrompt>
        </Common.Stack>
      )}
    </S.RolePlayLayout>
  )
}
