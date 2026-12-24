import { useEffect, useRef, useState } from 'react'
import { RightOrWrong } from '../../../src/components/Exercise/RightOrWrong'
import type { RightOrWrongChoice } from '../../../src/components/Exercise/RightOrWrong.types'
import { MatchPairs } from '../../../src/components/Exercise/MatchPairs'
import { FluencyTimer } from '../../../src/components/InteractiveMaterial/FluencyTimer'
import type { CourseActivity } from './Course.types'

/** Right or wrong? from the UX Lab, fed by the lesson's own grammar. */
export function CourseRightOrWrong({
  items,
}: {
  items: NonNullable<CourseActivity['judgements']>
}) {
  const [choices, setChoices] = useState<
    Record<string, RightOrWrongChoice | undefined>
  >({})
  return (
    <RightOrWrong
      items={items}
      choices={choices}
      onChoose={(id, choice) =>
        setChoices((current) => ({ ...current, [id]: choice }))
      }
      labels={{ right: 'Right', wrong: 'Wrong', retry: 'Try again' }}
    />
  )
}

/** Desafio 4-3-2 from the UX Lab: the same topic, each round shorter. */
export function CourseFluency({
  fluency,
  active,
}: {
  fluency: NonNullable<CourseActivity['fluency']>
  active: boolean
}) {
  const [round, setRound] = useState(0)
  const [remaining, setRemaining] = useState(fluency.rounds[0] ?? 0)
  const [running, setRunning] = useState(false)
  const deadline = useRef(0)
  useEffect(() => {
    if (!active || !running) return
    const interval = window.setInterval(() => {
      const left = Math.max(
        0,
        Math.ceil((deadline.current - Date.now()) / 1000),
      )
      setRemaining(left)
      if (left > 0) return
      setRunning(false)
      const next = round + 1
      setRound(next)
      setRemaining(fluency.rounds[next] ?? 0)
    }, 200)
    return () => window.clearInterval(interval)
  }, [active, running, round, fluency.rounds])
  return (
    <FluencyTimer
      title={fluency.prompt}
      rounds={fluency.rounds.map((seconds, index) => ({
        id: String(index),
        seconds,
      }))}
      roundIndex={round}
      remainingSeconds={remaining}
      running={running}
      support={fluency.support}
      onToggle={() => {
        if (running) {
          setRunning(false)
          return
        }
        deadline.current = Date.now() + remaining * 1000
        setRunning(true)
      }}
      onReset={() => {
        setRunning(false)
        setRound(0)
        setRemaining(fluency.rounds[0] ?? 0)
      }}
      labels={{
        start: 'Start',
        pause: 'Pause',
        restart: 'Start again',
        round: 'Round',
        finished: 'Well done!',
        empty: '',
      }}
    />
  )
}

const letters = 'ABCDEFGH'

/** Match pairs: answers in a fixed alphabetical order, so their position never gives the match away. */
export function CourseMatch({
  pairs,
  labels,
}: {
  pairs: NonNullable<CourseActivity['pairs']>
  labels?: CourseActivity['pairLabels']
}) {
  const [matches, setMatches] = useState<Record<string, string>>({})
  const [selected, setSelected] = useState<string>()
  const [incorrect, setIncorrect] = useState<string>()
  const shifted = [...pairs].sort((a, b) => a.answer.localeCompare(b.answer))
  const done = Object.keys(matches).length === pairs.length
  return (
    <MatchPairs
      questions={pairs.map((pair, index) => ({
        id: pair.id,
        label: pair.prompt,
        marker: index + 1,
      }))}
      answers={shifted.map((pair, index) => ({
        id: pair.id,
        label: pair.answer,
        marker: letters[index] ?? String(index + 1),
      }))}
      matches={matches}
      selectedQuestionId={selected}
      incorrectAnswerId={incorrect}
      onQuestionSelect={(id) => {
        setSelected(id)
        setIncorrect(undefined)
      }}
      onAnswerSelect={(id) => {
        if (!selected) return
        if (id === selected) {
          setMatches((current) => ({ ...current, [selected]: id }))
          setSelected(undefined)
          setIncorrect(undefined)
        } else setIncorrect(id)
      }}
      questionLabel={labels?.prompt ?? 'Prompts'}
      answerLabel={labels?.answer ?? 'Answers'}
      status={done ? 'Well done!' : incorrect ? 'Try another answer' : ''}
    />
  )
}
