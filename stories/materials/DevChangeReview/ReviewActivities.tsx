import { useEffect, useState } from 'react'
import { FilterSelect } from '../../../src/components/Filter/FilterSelect'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { VocabularyControls } from '../../../src/components/Exercise/VocabularyControls'
import { InterviewSimulation } from '../../../src/components/InteractiveMaterial/InterviewSimulation'
import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import * as M from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { MaterialLearningDialogue } from '../shared/MaterialLearningDialogue'
import { useMaterialLearner } from '../shared/MaterialLearnerContext'
import { usePracticePlayback } from '../shared/usePracticePlayback'
import { ReviewMoment, SignupEvidence, HelperEvidence } from './ReviewEvidence'
import { portraits } from './practice'
import { recordings } from './recordings'
import data from './content.json'

export function ReviewVocabulary({ active }: { active: boolean }) {
  const [revealed, setRevealed] = useState<string[]>([])
  const [all, setAll] = useState(false)
  const [initial, setInitial] = useState(false)
  const audio = usePracticePlayback(active, recordings)
  return (
    <M.Stack>
      <VocabularyGrid
        columns={3}
        density="compact"
        imageVariant="scene"
        imageAspectRatio={1.8}
        examplePlacement="footer"
        items={data.vocabulary.map((item, index) => ({
          ...item,
          visual: <ReviewMoment index={index} />,
          imageAlt: 'Code review moment ' + (index + 1),
        }))}
        revealedIds={revealed}
        showAll={all}
        showInitial={initial}
        onReveal={(id) =>
          setRevealed((ids) => (ids.includes(id) ? ids : [...ids, id]))
        }
        onPlay={(id) => {
          const v = data.vocabulary.find((item) => item.id === id)
          if (v) audio.play(id, v.word + '. ' + v.example)
        }}
        controls={{
          showAll: all,
          showInitial: initial,
          onToggleAll: () => setAll(!all),
          onToggleInitial: () => setInitial(!initial),
          onReset: () => {
            setRevealed([])
            setAll(false)
            setInitial(false)
            audio.stop()
          },
        }}
      />
      {audio.error && <M.Hint role="alert">{audio.error}</M.Hint>}
    </M.Stack>
  )
}

type Group = 'ask' | 'compare' | 'author'
export function ReviewMeeting({
  active,
  group,
}: {
  active: boolean
  group: Group
}) {
  const [index, setIndex] = useState(0)
  const [branch, setBranch] = useState(0)
  const [support, setSupport] = useState(0)
  const learner = useMaterialLearner()
  const audio = usePracticePlayback(active, recordings)
  const turns = data[group]
  const person = group === 'author' ? 'Priya' : 'Owen'
  const turn = (
    group === 'author' && index === 1 && branch > 0
      ? data.authorAlternatives[branch - 1]
      : turns[index]
  )!
  const you = learner?.firstName ?? 'You'
  useEffect(() => {
    if (!active) {
      setIndex(0)
      setBranch(0)
      setSupport(0)
    }
  }, [active])
  const move = (to: number) => {
    if (!active || !turns[to]) return
    audio.stop()
    setIndex(to)
    setSupport(0)
  }
  return (
    <M.Stack>
      <InterviewSimulation
        title={group === 'author' ? 'Review with Priya' : 'Review with Owen'}
        presentation="guided-call"
        imageFit="contain"
        interviewer={{ name: person, imageUrl: portraits[person] }}
        learnerName={you}
        learnerAvatarUrl={learner?.avatarUrl}
        participants={[
          { id: 'peer', name: person, imageUrl: portraits[person] },
          { id: 'learner', name: you, imageUrl: learner?.avatarUrl },
        ]}
        activeParticipantId={audio.playingId ? 'peer' : 'learner'}
        caption={
          <>
            <b>{person}</b>
            <br />
            {turn.text}
          </>
        }
        learnerCaption={
          <>
            <b>{you}</b>
            <br />
            {[turn.cue, turn.hint, turn.example][support]}
          </>
        }
        sharedContent={
          group === 'author' ? (
            <HelperEvidence />
          ) : (
            <SignupEvidence
              stage={group === 'compare' ? 'comparison' : 'original'}
            />
          )
        }
        sharedContentLabel={
          group === 'author'
            ? 'Your screen · Empty-email check'
            : 'Owen’s screen · Signup form'
        }
        turnIndex={index}
        turnCount={turns.length}
        onNext={() => move(index + 1)}
        onPrevious={() => move(index - 1)}
        onReplay={() => audio.play(turn.id, turn.text)}
        playing={Boolean(audio.playingId) && !audio.paused}
        playback={{
          state: audio.error
            ? 'error'
            : audio.paused
              ? 'paused'
              : audio.playingId
                ? 'playing'
                : 'idle',
          onToggle: () =>
            audio.playingId
              ? audio.togglePause()
              : audio.play(turn.id, turn.text),
        }}
        status={audio.error || undefined}
        supportAction={{
          label: [
            'Show a speaking hint',
            'Show an example answer',
            'Hide speaking support',
          ][support]!,
          icon: <SimulationIcon name="hint" />,
          pressed: support > 0,
          feedbackSound: 'hint',
          onClick: () => setSupport((s) => (s + 1) % 3),
        }}
        labels={{
          previous: 'Previous turn',
          next: 'Next turn',
          play: 'Play this turn',
          pause: 'Pause',
          resume: 'Resume',
        }}
      />
      {group === 'author' && index === 1 && (
        <M.Row>
          <label htmlFor="dev05-followup">Your approach</label>
          <FilterSelect
            id="dev05-followup"
            value={branch}
            onChange={(e) => {
              audio.stop()
              setBranch(Number(e.target.value))
              setSupport(0)
            }}
          >
            <option value={0}>Keep the helper</option>
            <option value={1}>Keep the check in the form</option>
            <option value={2}>Ask for clarification</option>
          </FilterSelect>
        </M.Row>
      )}
    </M.Stack>
  )
}

export function ReviewDialogue({
  group,
  active,
}: {
  group: 'review' | 'finish'
  active: boolean
}) {
  const [step, setStep] = useState(0)
  const audio = usePracticePlayback(active, recordings)
  const turns = data[group]
  return (
    <MaterialLearningDialogue
      density="compact"
      presentation="paired"
      playingId={audio.paused ? undefined : audio.playingId}
      onPlay={(id) => {
        const turn = turns.find((t) => t.id === id)
        if (turn) audio.play(id, turn.text)
      }}
      footerAction={
        <VocabularyControls
          interaction="progressive"
          density="compact"
          showInitial={step > 0}
          onToggleInitial={() =>
            setStep((s) => (s + 1) % (turns.length * 2 + 1))
          }
          labels={{
            hint:
              step === turns.length * 2
                ? 'Hide support'
                : step % 2
                  ? 'Show an example answer'
                  : 'Show a speaking hint',
          }}
        />
      }
      lines={turns.flatMap((turn, i) => {
        const level = Math.min(2, Math.max(0, step - i * 2))
        return [
          {
            id: turn.id,
            speaker: turn.speaker,
            avatarUrl: portraits.Owen,
            audioLabel: 'Hear Owen’s question',
            side: 'start' as const,
            content: turn.text,
          },
          {
            id: turn.id + '.learner',
            speaker: 'You',
            participant: 'learner' as const,
            side: 'end' as const,
            content: [turn.cue, turn.hint, turn.example][level]!,
          },
        ]
      })}
    />
  )
}
