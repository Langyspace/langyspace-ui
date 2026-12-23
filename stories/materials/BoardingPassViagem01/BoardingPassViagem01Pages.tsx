import { useState, type ReactNode } from 'react'
import styled, { ThemeProvider } from 'styled-components'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { GrammarTable } from '../../../src/components/InteractiveMaterial/GrammarTable'
import { VoiceMessageExercise } from '../../../src/components/VoiceMessage/VoiceMessageExercise'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { MaterialLearningDialogue } from '../shared/MaterialLearningDialogue'
import { characterPortrait } from '../shared/characterPortraits'
import { usePracticePlayback } from '../shared/usePracticePlayback'
import { lessonVoiceMessageTheme } from '../shared/deviceTheme'
import { voiceMessageTranscriptLabels } from '../shared/voiceMessageLabels'
import airportObjects from '../Course/assets/a1-07-vocabulary81.webp'
import { vocabularyClips, dialogueClips, recordingFor } from './recordings'
import requests from './audio-request.json'
import data from './content.json'

/** Crops of the reviewed A1.07 airport sheet (1200×800), reused for the same objects. */
const sheet = {
  columns: 1200,
  rows: 800,
  columnSpan: 360,
  rowSpan: 360,
  sourceAspectRatio: 1.5,
}
const sheetRegions: Record<string, { column: number; row: number }> = {
  'V.1': { column: 68, row: 80 },
  'V.2': { column: 416, row: 62 },
  'V.6': { column: 773, row: 403 },
}

const Pass = styled.span`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.3rem 0.6rem;
  width: 100%;
  padding: 0.6em 0.7em;
  border-radius: 0.6rem;
  background: #f3f0ea;
  color: #263247;
  font-size: clamp(0.78rem, 1.15vw, 0.98rem);
  line-height: 1.15;
  & small {
    display: block;
    font-size: 0.7em;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #665571;
    text-transform: uppercase;
  }
  & b {
    font-size: 1.05em;
  }
`
const SeatRow = styled.span`
  display: grid;
  grid-template-columns: repeat(3, 1fr) 0.6fr repeat(3, 1fr);
  gap: 0.25rem;
  width: 100%;
  padding: 0.55em;
  border-radius: 0.6rem;
  background: #f3f0ea;
  & i {
    aspect-ratio: 1;
    border-radius: 0.3rem;
    background: #d9d3e3;
  }
  & i[data-on='true'] {
    background: #e2316b;
  }
  & span {
    display: block;
  }
`
const seat = (highlight: number[]) => (
  <SeatRow aria-hidden="true">
    {[0, 1, 2, -1, 3, 4, 5].map((n) =>
      n < 0 ? (
        <span key="aisle" />
      ) : (
        <i key={n} data-on={highlight.includes(n)} />
      ),
    )}
  </SeatRow>
)
const visuals: Record<string, ReactNode> = {
  'V.3': (
    <Pass>
      <span>
        <small>Passenger</small>
        <b>Ana Souza</b>
      </span>
      <span>
        <small>Flight</small>
        <b>LG 2027</b>
      </span>
      <span>
        <small>From → To</small>
        <b>GRU → DUB</b>
      </span>
      <span>
        <small>Gate · Seat</small>
        <b>12 · 14A</b>
      </span>
    </Pass>
  ),
  'V.4': seat([0, 5]),
  'V.5': seat([2, 3]),
}

export function Warmup() {
  return (
    <SlidePage
      eyebrow="Warm-up"
      {...data.pages[1]!}
      columns={1}
      density="compact"
    >
      <QuestionList
        density="compact"
        items={data.warmup.map((prompt, i) => ({
          id: 'warmup.' + (i + 1),
          prompt,
        }))}
      />
    </SlidePage>
  )
}

export function Vocabulary({ active }: { active: boolean }) {
  const audio = usePracticePlayback(active, vocabularyClips)
  const [revealed, setRevealed] = useState<string[]>([]),
    [initial, setInitial] = useState(false)
  return (
    <SlidePage
      eyebrow="Vocabulary"
      {...data.pages[2]!}
      width={{ vocabularyColumns: 3 }}
    >
      <VocabularyGrid
        columns={3}
        density="regular"
        imageVariant="scene"
        imageFit="contain"
        imageAspectRatio={1.6}
        revealOnHover={false}
        revealVariant="tooltip"
        examplePlacement="footer"
        items={data.vocabulary.map((v) => {
          const region = sheetRegions[v.id]
          return {
            ...v,
            ...(region
              ? {
                  imageUrl: airportObjects,
                  imageRegion: { ...sheet, ...region },
                }
              : { visual: visuals[v.id] }),
            imageAlt: v.word,
            initialHint: v.word
              .split(' ')
              .map((w) => w[0] + '…')
              .join(' '),
          }
        })}
        revealedIds={revealed}
        showInitial={initial}
        onReveal={(id) =>
          setRevealed((old) => (old.includes(id) ? old : [...old, id]))
        }
        onPlay={(id) => {
          const item = requests.find((r) => r.id === id)
          if (item) audio.play(id, item.text)
        }}
        controls={{
          showInitial: initial,
          onToggleInitial: () => setInitial((v) => !v),
          onReset: () => {
            setRevealed([])
            setInitial(false)
            audio.stop()
          },
        }}
      />
      {audio.error && <Common.Hint role="alert">{audio.error}</Common.Hint>}
    </SlidePage>
  )
}

export function VoiceNote({ active }: { active: boolean }) {
  return (
    <SlidePage
      eyebrow="Listening"
      {...data.pages[3]!}
      columns={2}
      density="compact"
    >
      <ThemeProvider theme={lessonVoiceMessageTheme}>
        <VoiceMessageExercise
          layout="balanced"
          active={active}
          contact={{
            name: 'Kim',
            avatarUrl: characterPortrait('Kim'),
            status: 'online',
          }}
          greeting={{
            text: 'Are you ready for your trip?',
            timestamp: '18:20',
          }}
          audio={{
            id: data.note.id,
            transcript: data.note.text,
            src: recordingFor(data.note.id)?.src,
            timestamp: '18:21',
          }}
          transcriptReveal="third-listen"
          questions={[]}
          onAnswer={() => undefined}
          footer={<QuestionList density="compact" items={data.noteQuestions} />}
          labels={{
            play: 'Listen to Kim',
            pause: 'Pause',
            replay: 'Replay',
            loading: 'Loading audio',
            transcript: 'Transcript',
            ...voiceMessageTranscriptLabels,
            conversation: 'Message from Kim',
            questions: 'Questions',
            transcriptHidden: 'Transcript after three complete listens',
          }}
        />
      </ThemeProvider>
    </SlidePage>
  )
}

export function Guided({ active }: { active: boolean }) {
  const audio = usePracticePlayback(active, dialogueClips)
  const [translated, setTranslated] = useState<readonly string[]>([])
  const play = (i: number, sequence = false) => {
    const l = data.dialogue[i]
    if (l)
      audio.play(
        l.id,
        l.text,
        1,
        sequence ? () => play(i + 1, true) : undefined,
      )
  }
  return (
    <SlidePage
      eyebrow="Guided conversation"
      {...data.pages[4]!}
      density="compact"
      titleAudio={{
        context: 'Ana checks in for her flight to Dublin',
        status: audio.error
          ? 'error'
          : audio.paused
            ? 'paused'
            : audio.playingId
              ? 'playing'
              : 'idle',
        disabled: !active,
        onClick: () => (audio.playingId ? audio.togglePause() : play(0, true)),
      }}
      questions={
        <QuestionList density="compact" items={data.dialogueQuestions} />
      }
    >
      <MaterialLearningDialogue
        density="compact"
        speakerLabels="visible"
        playingId={audio.paused ? undefined : audio.playingId}
        lines={data.dialogue.map((l) => ({
          id: l.id,
          speaker: l.speaker,
          side: l.speaker === 'Cian' ? 'start' : 'end',
          content: l.text,
          translation: l.translation,
          avatarUrl: characterPortrait(l.speaker),
        }))}
        translatedIds={translated}
        onTranslate={(id) =>
          setTranslated((ids) =>
            ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
          )
        }
        onPlay={(id) => play(data.dialogue.findIndex((l) => l.id === id))}
      />
      {audio.error && <Common.Hint role="alert">{audio.error}</Common.Hint>}
    </SlidePage>
  )
}

export function Grammar() {
  return (
    <SlidePage
      eyebrow="Grammar"
      {...data.pages[5]!}
      columns={1}
      density="compact"
    >
      <Common.Stack>
        <GrammarTable
          title="Polite requests"
          captionVisibility="screen-reader"
          layout="patterns"
          columns={{ subject: 'Meaning', verb: 'Form', example: 'Example' }}
          rows={data.grammar.rows}
        />
        <Common.Hint>{data.grammar.note}</Common.Hint>
      </Common.Stack>
    </SlidePage>
  )
}

const Roles = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 0.7rem;
  margin: 0;
  padding: 0;
  list-style: none;
`
const Role = styled.li`
  display: grid;
  align-content: start;
  gap: 0.35rem;
  padding: 0.8rem 0.9rem;
  border-radius: 0.75rem;
  background: #f3f0ea;
  color: #263247;
  font-size: clamp(0.82rem, 1.1vw, 0.98rem);
  line-height: 1.25;
  & b {
    font-size: 1.05em;
  }
  & i {
    font-style: normal;
    padding: 0.25em 0.45em;
    border-left: 3px solid #a693b8;
    background: white;
    border-radius: 0.25em;
  }
`
export function Mission() {
  return (
    <SlidePage
      eyebrow="Mission"
      {...data.pages[6]!}
      columns={1}
      density="compact"
    >
      <Common.Stack>
        <Roles>
          {data.mission.roles.map((role) => (
            <Role key={role.name}>
              <b>{role.name}</b>
              <span>{role.task}</span>
              {role.phrases.map((phrase) => (
                <i key={phrase}>{phrase}</i>
              ))}
            </Role>
          ))}
        </Roles>
        {data.mission.twists.map((twist) => (
          <Common.Hint key={twist}>{twist}</Common.Hint>
        ))}
      </Common.Stack>
    </SlidePage>
  )
}
