import { useState } from 'react'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { QuizOption } from '../../../src/components/Quiz/QuizOption'
import {
  Row,
  Tag,
} from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { MaterialLearningDialogue } from './MaterialLearningDialogue'
import { characterPortrait } from './characterPortraits'
import type { ReviewedGap, WordBankDialogueProps } from './ReviewedLesson.types'

/** One numbered answer per turn. The teacher can also reveal a line directly. */
export function WordBankDialogue({
  page,
  bank,
  speech,
  active,
}: WordBankDialogueProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [wrong, setWrong] = useState<string>()
  const rows = page.lines.map((line) => {
    const gap = line.parts?.find(
      (part): part is ReviewedGap => typeof part !== 'string',
    )
    const answer = gap && answers[gap.id]
    const alternate = gap?.alternative
    const clip =
      alternate && answer === alternate.answer
        ? { id: alternate.audioId, text: alternate.audioText }
        : { id: line.id, text: line.audioText ?? line.text }
    return { line, gap, answer, clip }
  })
  const gaps = rows.filter((row) => row.gap)
  const index = gaps.findIndex((row) => !row.answer)
  const current = gaps[index]
  const clips = rows.map((row) => row.clip)
  const playing = clips.some((clip) => clip.id === speech.playingId)
  const complete = (row: (typeof rows)[number], word: string) => {
    const { gap } = row
    if (!gap) return
    const alt = gap.alternative
    const useAlt = alt && word === alt.answer
    setWrong(undefined)
    setAnswers((previous) => ({
      ...previous,
      [gap.id]: useAlt ? alt.answer : gap.answer,
    }))
    speech.speak([useAlt ? { id: alt.audioId, text: alt.audioText } : row.clip])
  }
  return (
    <SlidePage
      columns={1}
      density="compact"
      title={page.title}
      eyebrow={page.eyebrow}
      instruction={page.instruction}
      titleAudio={
        !current
          ? {
              context: page.title,
              status: playing ? (speech.paused ? 'paused' : 'playing') : 'idle',
              disabled: !active || !clips.every(speech.has),
              onClick: () =>
                playing ? speech.togglePause() : speech.speak(clips),
              onRestart: () => speech.speak(clips),
            }
          : undefined
      }
    >
      <MaterialLearningDialogue
        density="compact"
        lines={rows.map(({ line, gap, answer, clip }) => ({
          id: clip.id,
          speaker: line.speaker,
          avatarUrl: characterPortrait(line.speaker),
          side: line.speaker === bank.firstSpeaker ? 'start' : 'end',
          content: line.text,
          parts: line.parts?.map((part) =>
            typeof part === 'string'
              ? part
              : { id: part.id, answer: answer ?? part.answer },
          ),
          audioLabel: !gap || answer ? 'Listen to ' + line.speaker : undefined,
        }))}
        playingId={speech.playingId}
        onPlay={(id) => {
          const clip = clips.find((c) => c.id === id)
          if (clip) speech.speak([clip])
        }}
        revealedGapIds={Object.keys(answers)}
        onRevealGap={(id) => {
          const row = gaps.find((item) => item.gap?.id === id)
          if (row?.answer) speech.speak([row.clip])
          else if (row?.gap) complete(row, row.gap.answer)
        }}
        footerAction={
          current?.gap ? (
            <Row
              $justify="center"
              role="group"
              aria-label={'Gap ' + (bank.start + index)}
            >
              <Tag aria-live="polite">Gap {bank.start + index}</Tag>
              {bank.words.map((word) => {
                const correct =
                  word === current.gap?.answer.toLowerCase() ||
                  word === current.gap?.alternative?.answer
                return (
                  <QuizOption
                    key={word}
                    density="compact"
                    layout="inline"
                    letter={null}
                    state={word === wrong ? 'wrong' : 'default'}
                    feedbackOutcome={correct ? 'correct' : 'wrong'}
                    onClick={() =>
                      correct ? complete(current, word) : setWrong(word)
                    }
                  >
                    {word}
                  </QuizOption>
                )
              })}
            </Row>
          ) : undefined
        }
      />
    </SlidePage>
  )
}
