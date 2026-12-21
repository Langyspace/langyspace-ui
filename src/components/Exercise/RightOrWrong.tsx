import { useId } from 'react'
import { IconButton } from '../IconButton/IconButton'
import { QuizFeedback } from '../Quiz/QuizFeedback'
import { QuizOption } from '../Quiz/QuizOption'
import * as Styled from './RightOrWrong.styles'
import type {
  RightOrWrongChoice,
  RightOrWrongProps,
} from './RightOrWrong.types'

const choiceOrder: readonly RightOrWrongChoice[] = ['right', 'wrong']

/** Judge each sentence; the product keeps the choices and knows the correct one. */
export function RightOrWrong({
  items,
  choices,
  onChoose,
  onPlay,
  playingId,
  labels,
  closing,
  ...props
}: RightOrWrongProps) {
  const baseId = useId()
  const text = {
    right: labels?.right ?? 'Right',
    wrong: labels?.wrong ?? 'Wrong',
    retry: labels?.retry ?? 'Try again.',
  }
  return (
    <Styled.List {...props}>
      {items.map((item, index) => {
        const choice = choices[item.id]
        const solved = choice === item.correctChoice
        const missed = choice !== undefined && !solved
        const sentenceId = `${baseId}-${index}`
        return (
          <Styled.Item key={item.id} $solved={solved}>
            <Styled.ItemMarker>
              <Styled.Marker>{index + 1}</Styled.Marker>
            </Styled.ItemMarker>
            <Styled.SentenceRow>
              <Styled.Sentence id={sentenceId}>{item.sentence}</Styled.Sentence>
              <Styled.Choices role="group" aria-labelledby={sentenceId}>
                {choiceOrder.map((value) => (
                  <QuizOption
                    key={value}
                    letter={value === 'right' ? '✓' : '✗'}
                    layout="inline"
                    density="compact"
                    state={
                      solved
                        ? value === choice
                          ? 'correct'
                          : 'dim'
                        : missed && value === choice
                          ? 'wrong'
                          : 'default'
                    }
                    disabled={solved}
                    aria-pressed={choice === value}
                    feedbackOutcome={
                      value === item.correctChoice ? 'correct' : 'wrong'
                    }
                    onClick={() => {
                      onChoose(item.id, value)
                    }}
                  >
                    {text[value]}
                  </QuizOption>
                ))}
              </Styled.Choices>
            </Styled.SentenceRow>
            {solved ? (
              <Styled.Support>
                <QuizFeedback tone="correct">
                  <Styled.Solution>
                    <Styled.Model>
                      {item.correction ?? item.sentence}
                    </Styled.Model>
                    {onPlay && item.audioLabel ? (
                      <IconButton
                        size="sm"
                        variant="subtle"
                        aria-label={item.audioLabel}
                        aria-pressed={playingId === item.id}
                        onClick={() => {
                          onPlay(item.id)
                        }}
                      >
                        <svg
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                          <path d="M16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728" />
                        </svg>
                      </IconButton>
                    ) : null}
                    {item.reason ? (
                      <Styled.Reason>{item.reason}</Styled.Reason>
                    ) : null}
                  </Styled.Solution>
                </QuizFeedback>
              </Styled.Support>
            ) : missed ? (
              <Styled.Support>
                <QuizFeedback tone="wrong" role="status">
                  {text.retry}
                </QuizFeedback>
              </Styled.Support>
            ) : null}
          </Styled.Item>
        )
      })}
      {closing ? (
        <Styled.Footer>
          <Styled.FooterTitle>{closing.title}</Styled.FooterTitle>
          <Styled.FooterText>{closing.text}</Styled.FooterText>
        </Styled.Footer>
      ) : null}
    </Styled.List>
  )
}
