import { useState } from 'react'
import styled, { ThemeProvider } from 'styled-components'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { VoiceMessageExercise } from '../../../src/components/VoiceMessage/VoiceMessageExercise'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { MaterialLearningDialogue } from '../shared/MaterialLearningDialogue'
import { characterPortrait } from '../shared/characterPortraits'
import { usePracticePlayback } from '../shared/usePracticePlayback'
import { lessonVoiceMessageTheme } from '../shared/deviceTheme'
import { voiceMessageTranscriptLabels } from '../shared/voiceMessageLabels'
import owen from '../Practice/assets/characters/owen-harris.webp'
import priya from '../Practice/assets/characters/priya-nair.webp'
import { vocabularyClips, dialogueClips, recordingFor } from './recordings'
import requests from './audio-request.json'
import data from './content.json'
import meeting from '../C101/assets/catalog-cover40.webp'

const ClipCard = styled.span`
  display: grid;
  align-content: center;
  gap: 0.27rem;
  width: 100%;
  min-width: 0;
  padding: 0.4em 0.55em;
  background: #f3f0ea;
  color: #263247;
  border-radius: 0.6rem;
  text-align: left;
  box-sizing: border-box;
  font-size: clamp(0.82rem, 1.24vw, 1.05rem);
  line-height: 1.17;
  & small {
    font-weight: 700;
    font-size: 0.72em;
    letter-spacing: 0.02em;
    color: #665571;
  }
  & i {
    display: block;
    font-style: normal;
    background: white;
    border-left: 3px solid #a693b8;
    padding: 0.32em 0.48em;
    border-radius: 0.25em;
  }
  & b {
    display: inline-flex;
    align-items: center;
    gap: 0.28rem;
  }
  & img {
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 50%;
    object-fit: cover;
  }
`
const ArrivalCard = styled.span`
  display: grid;
  width: 100%;
  gap: 0.25rem;
  background: #f3f0ea;
  color: #263247;
  border-radius: 0.5rem;
  overflow: hidden;
  > img {
    display: block;
    width: 100%;
    height: clamp(3.6rem, 8.5vh, 6.2rem);
    object-fit: contain;
    background: #f5e7d8;
  }
  > span {
    padding: 0.1rem 0.35rem 0.35rem;
    font-size: clamp(0.74rem, 1.05vw, 0.9rem);
    line-height: 1.18;
  }
`
const scenes = [
  <ArrivalCard>
    <img src={meeting} alt="Two team members talking at their desk" />
    <span>
      <b>Day 1</b> · New to the team
      <br />
      <b>Week 3</b> · I feel at home here
    </span>
  </ArrivalCard>,
  <ClipCard>
    <small>Signup review</small>
    <i>I suggested a retry test</i>
    <i>Good catch. I’ve added it</i>
  </ClipCard>,
  <ClipCard>
    <small>Support queue · unassigned</small>
    <i>Who can see this through?</i>
    <i>
      <b>
        <img src={priya} alt="" />
        Priya
      </b>{' '}
      · I’ll handle it
    </i>
  </ClipCard>,
  <ClipCard>
    <small>Tuesday · 10:00</small>
    <i>10:00 — Release review</i>
    <i>10:00 — Support shift</i>
  </ClipCard>,
  <ClipCard>
    <small>Feedback on your report</small>
    <i>The report was clear. Next time, could you send it earlier?</i>
  </ClipCard>,
  <ClipCard>
    <small>One-on-one · Kim &amp; you</small>
    <i>4 May — Plan the review</i>
    <i>18 May — How did it go?</i>
  </ClipCard>,
]
export function Vocabulary({ active }: { active: boolean }) {
  const audio = usePracticePlayback(active, vocabularyClips)
  const [revealed, setRevealed] = useState<string[]>([]),
    [initial, setInitial] = useState(false),
    [all, setAll] = useState(false)
  return (
    <SlidePage
      eyebrow="Vocabulary"
      {...data.pages[1]!}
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
        items={data.vocabulary.map((v, i) => ({
          ...v,
          visual: scenes[i] || undefined,
          imageAlt:
            i === 0
              ? 'A new colleague feels at home with her team after three weeks'
              : v.example,
          initialHint: v.word
            .split(' ')
            .map((w) => w[0] + '…')
            .join(' '),
        }))}
        revealedIds={revealed}
        showInitial={initial}
        showAll={all}
        onReveal={(id) =>
          setRevealed((old) => (old.includes(id) ? old : [...old, id]))
        }
        onPlay={(id) => {
          const item = requests.find((r) => r.id === id)
          if (item) audio.play(id, item.text)
        }}
        controls={{
          showInitial: initial,
          showAll: all,
          onToggleInitial: () => setInitial((v) => !v),
          onToggleAll: () => setAll((v) => !v),
          onReset: () => {
            setRevealed([])
            setInitial(false)
            setAll(false)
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
      {...data.pages[2]!}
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
            text: 'Looking forward to our catch-up tomorrow',
            timestamp: '16:30',
          }}
          audio={{
            id: data.note.id,
            transcript: data.note.text,
            src: recordingFor(data.note.id)?.src,
            timestamp: '16:31',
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
        context: 'Kim and Owen discuss his first weeks',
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
          side: l.speaker === 'Kim' ? 'start' : 'end',
          content: l.text,
          translation: l.translation,
          avatarUrl: l.speaker === 'Kim' ? characterPortrait('Kim') : owen,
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
