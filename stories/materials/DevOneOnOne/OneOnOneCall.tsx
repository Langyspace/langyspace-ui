import { useState } from 'react'
import { InterviewSimulation } from '../../../src/components/InteractiveMaterial/InterviewSimulation'
import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { SegmentedControl } from '../../../src/components/SegmentedControl/SegmentedControl'
import { useMaterialLearner } from '../shared/MaterialLearnerContext'
import { characterPortrait } from '../shared/characterPortraits'
import { usePracticePlayback } from '../shared/usePracticePlayback'
import { callClips } from './recordings'
import requests from './audio-request.json'
import { OptionRow } from './evidence'
import data from './content.json'

const turns = {
  'CALL.1': [
    'Describe how you feel about the team',
    'So far, I’ve felt …',
    'I feel comfortable asking questions, but I’m still getting used to the pace',
  ],
  'CALL.2': [
    'Describe one moment from this week',
    'One moment that stands out …',
    'Pairing with QA helped me understand how people use the form',
  ],
  'CALL.3': [
    'Explain what made a moment difficult',
    'It was hard when …',
    'I felt lost when two urgent tickets came in',
  ],
  'CALL.4': [
    'Name one thing that you value',
    'I’d like to keep …',
    'I’d like to keep pairing with QA because I can ask questions right away',
  ],
  'CALL.5': [
    'Suggest something that would help',
    'It would help if …',
    'It would help if we agreed on one priority',
  ],
  'CALL.6': [
    'Imagine a first week on the portal',
    'I think I’d find …',
    'I think I’d find asking questions easy. Finding the right person might be harder',
  ],
}
export function OneOnOneCall({ active }: { active: boolean }) {
  const learner = useMaterialLearner(),
    audio = usePracticePlayback(active, callClips)
  const [index, setIndex] = useState(0),
    [path, setPath] = useState('settling'),
    [imagined, setImagined] = useState(false),
    [help, setHelp] = useState(0)
  const sequence = (imag: boolean, branch: string): (keyof typeof turns)[] => [
    imag ? 'CALL.6' : 'CALL.1',
    branch === 'tough' ? 'CALL.3' : 'CALL.2',
    branch === 'tough' ? 'CALL.5' : 'CALL.4',
  ]
  const id = sequence(imagined, path)[index]!,
    cue = turns[id],
    text = requests.find((r) => r.id === id)!.text
  const show = (i: number) => {
    if (i < 0 || i > 2) return
    audio.stop()
    setHelp(0)
    setIndex(i)
  }
  const choose = (value: string) => {
    audio.stop()
    setHelp(0)
    if (index === 0) setImagined(value === 'imagined')
    else setPath(value)
  }
  return (
    <SlidePage
      eyebrow="Roleplay"
      {...data.pages[5]!}
      density="compact"
      columns={1}
    >
      <InterviewSimulation
        presentation="guided-call"
        imageFit="contain"
        title="A one-on-one with Kim"
        interviewer={{ name: 'Kim', imageUrl: characterPortrait('Kim')! }}
        learnerName={learner?.firstName ?? 'You'}
        learnerAvatarUrl={learner?.avatarUrl}
        activeParticipantId={audio.playingId ? 'kim' : 'learner'}
        caption={text}
        learnerCaption={cue[help]}
        turnIndex={index}
        turnCount={3}
        onNext={() => show(index + 1)}
        onPrevious={() => show(index - 1)}
        onReplay={() => audio.play(id, text)}
        playing={!!audio.playingId && !audio.paused}
        playback={{
          state: audio.error
            ? 'error'
            : audio.paused
              ? 'paused'
              : audio.playingId
                ? 'playing'
                : 'idle',
          onToggle: () =>
            audio.playingId ? audio.togglePause() : audio.play(id, text),
        }}
        status={audio.error || undefined}
        supportAction={{
          label: ['Show speaking hint', 'Show example answer', 'Hide support'][
            help
          ]!,
          pressed: help > 0,
          icon: <SimulationIcon name="hint" />,
          feedbackSound: 'hint',
          onClick: () => setHelp((v) => (v + 1) % 3),
        }}
        labels={{
          previous: 'Previous turn',
          next: 'Next turn',
          play: 'Listen to Kim',
          pause: 'Pause',
          resume: 'Resume',
        }}
      />
      <OptionRow>
        <SegmentedControl
          aria-label="Choose Kim’s follow-up"
          options={
            index === 0
              ? [
                  { value: 'actual', label: 'My experience' },
                  { value: 'imagined', label: 'Imagine a first week' },
                ]
              : index === 1
                ? [
                    { value: 'settling', label: 'A good moment' },
                    { value: 'tough', label: 'A difficult moment' },
                  ]
                : [
                    { value: 'settling', label: 'Keep doing' },
                    { value: 'tough', label: 'Change something' },
                  ]
          }
          value={index === 0 ? (imagined ? 'imagined' : 'actual') : path}
          onValueChange={choose}
        />
      </OptionRow>
    </SlidePage>
  )
}
