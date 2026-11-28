import { useEffect, useState } from 'react'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { InterviewSimulation } from '../../../src/components/InteractiveMaterial/InterviewSimulation'
import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import { MaterialLearningDialogue } from '../shared/MaterialLearningDialogue'
import { useMaterialLearner } from '../shared/MaterialLearnerContext'
import { usePracticePlayback } from '../shared/usePracticePlayback'
import type { DevStudyRecordedProps } from '../DevStudy131/DevStudy131.types'
import { portraits, ResetForm } from './SupportVisual'
import { supportRecordings } from './recordings'
import source from './content.json'
import { supportCardImages } from './cardImages'

export function SupportVocabulary({ speech }: DevStudyRecordedProps) {
  const [revealed, setRevealed] = useState<string[]>([])
  const [initial, setInitial] = useState(false)
  const [all, setAll] = useState(false)
  const [selected, setSelected] = useState<string>()
  return (
    <VocabularyGrid
      columns={3}
      imageVariant="scene"
      density="regular"
      imageFit="contain"
      imageAspectRatio={1}
      revealOnHover={false}
      revealVariant="tooltip"
      examplePlacement="footer"
      activeId={selected}
      revealedIds={revealed}
      showInitial={initial}
      showAll={all}
      controls={{
        showInitial: initial,
        showAll: all,
        onReset: () => {
          setRevealed([])
          setSelected(undefined)
          setAll(false)
          setInitial(false)
        },
        onToggleInitial: () => setInitial(!initial),
        onToggleAll: () => setAll(!all),
      }}
      items={source.vocab.map((item) => ({
        ...item,
        imageUrl: supportCardImages[item.imageKey],
        initialHint: item.word[0],
      }))}
      onReveal={(id) => {
        setSelected(id)
        setRevealed((old) => (old.includes(id) ? old : [...old, id]))
      }}
      onPlay={(id) => {
        const item = source.vocab.find((v) => v.id === id)
        if (item) speech.speak([item])
      }}
    />
  )
}

export function SupportDialogue({ speech }: DevStudyRecordedProps) {
  const [translated, setTranslated] = useState<string[]>([])
  return (
    <MaterialLearningDialogue
      density="compact"
      speakerLabels="visible"
      lines={source.dialogue.map((line) => ({
        id: line.id,
        speaker: line.speaker,
        avatarUrl: line.speaker === 'Ruby' ? portraits.Ruby : portraits.Niamh,
        side: line.speaker === 'Ruby' ? 'start' : 'end',
        content: line.text,
        translation: line.translation,
        audioLabel: 'Listen to ' + line.speaker,
      }))}
      translatedIds={translated}
      playingId={speech.playingId}
      onTranslate={(id) =>
        setTranslated((old) =>
          old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
        )
      }
      onPlay={(id) => {
        const turn = source.dialogue.find((d) => d.id === id)
        if (turn) speech.speak([turn])
      }}
    />
  )
}

export function ReproduceCall({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0)
  const [help, setHelp] = useState(0)
  const [reply, setReply] = useState(false)
  const learner = useMaterialLearner()
  const audio = usePracticePlayback(active, supportRecordings)
  const turn = source.call[index]!
  const learnerName = learner?.firstName ?? 'You'
  useEffect(() => {
    if (!active) {
      setIndex(0)
      setHelp(0)
      setReply(false)
    }
  }, [active])
  const play = (i: number) => {
    const next = source.call[i]
    if (!next) return
    setIndex(i)
    setHelp(0)
    setReply(false)
    audio.play(next.id, next.text, 1, () => setReply(true))
  }
  return (
    <InterviewSimulation
      presentation="guided-call"
      title="Reproduce the issue with Ruby"
      interviewer={{ name: 'Ruby', imageUrl: portraits.Ruby }}
      learnerName={learnerName}
      learnerAvatarUrl={learner?.avatarUrl}
      participants={[
        { id: 'ruby', name: 'Ruby', imageUrl: portraits.Ruby },
        { id: 'learner', name: learnerName, imageUrl: learner?.avatarUrl },
      ]}
      activeParticipantId={reply ? 'learner' : 'ruby'}
      sharedContent={<ResetForm state={index === 0 ? 'ready' : 'blocked'} />}
      sharedContentLabel="Ruby is sharing · iPhone Safari"
      caption={
        <>
          <b>Ruby</b>
          <br />
          {turn.text}
        </>
      }
      learnerCaption={
        reply ? (
          <>
            <b>{learnerName}</b>
            <br />
            {help === 2 ? turn.model : help === 1 ? turn.hint : turn.cue}
          </>
        ) : undefined
      }
      turnIndex={index}
      turnCount={source.call.length}
      onNext={() => play(index + 1)}
      onPrevious={() => play(index - 1)}
      onReplay={() => play(index)}
      playing={!!audio.playingId && !audio.paused}
      playback={{
        state: audio.error
          ? 'error'
          : audio.paused
            ? 'paused'
            : audio.playingId
              ? 'playing'
              : 'idle',
        onToggle: () => (audio.playingId ? audio.togglePause() : play(index)),
      }}
      status={audio.error || undefined}
      supportAction={{
        label:
          help === 0
            ? 'Show speaking hint'
            : help === 1
              ? 'Show example answer'
              : 'Hide speaking support',
        icon: <SimulationIcon name="hint" />,
        feedbackSound: 'hint',
        pressed: help > 0,
        disabled: !reply,
        onClick: () => setHelp((v) => (v + 1) % 3),
      }}
      labels={{
        previous: 'Previous turn',
        next: 'Next turn',
        play: 'Play Ruby’s turn',
        pause: 'Pause',
        resume: 'Resume',
      }}
    />
  )
}
