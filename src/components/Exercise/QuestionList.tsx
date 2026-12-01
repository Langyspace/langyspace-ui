import { useState } from 'react'
import { RevealCard } from './RevealCard'
import { VocabularyControls } from './VocabularyControls'
import type { QuestionListProps } from './QuestionList.types'
import type { RevealGuidanceLevel } from './RevealCard.types'
import * as S from './PromptList.styles'

/** Every question stays visible while one answer or hint is open. */
export function QuestionList({
  items,
  numbered = true,
  density = 'regular',
  answerMinLines,
  labels,
  ...props
}: QuestionListProps) {
  const [hintCount, setHintCount] = useState(0)
  const [open, setOpen] = useState<{
    id: string
    level: Exclude<RevealGuidanceLevel, 'cue'>
  }>()
  const hints = items.filter((item) => item.hint)
  const lastHintIsOpen =
    hintCount === hints.length &&
    open?.level === 'hint' &&
    open.id === hints.at(-1)?.id
  return (
    <S.Root
      {...props}
      $compact={density === 'compact'}
      data-question-list="true"
    >
      <S.PromptList>
        {items.map((item, index) => {
          const marker = numbered ? (
            <S.Number aria-hidden="true">{index + 1}</S.Number>
          ) : undefined
          const level = open?.id === item.id ? open.level : 'cue'
          return (
            <S.Prompt
              key={item.id}
              $numbered={numbered}
              $compact={density === 'compact'}
            >
              {item.answer || item.hint ? (
                <RevealCard
                  presentation="prompt"
                  marker={marker}
                  answer={item.answer || item.hint}
                  answerMinLines={answerMinLines}
                  revealed={level === 'full'}
                  aria-label={item.prompt}
                  guidanceControl="external"
                  guidance={{
                    level,
                    hint: item.hint,
                    onChange: (next) => {
                      const reveal = item.answer
                        ? next
                        : level === 'cue'
                          ? 'hint'
                          : 'cue'
                      setOpen(
                        reveal === 'cue'
                          ? undefined
                          : { id: item.id, level: reveal },
                      )
                    },
                  }}
                >
                  {item.prompt}
                </RevealCard>
              ) : (
                <S.PromptQuestion>
                  {marker}
                  <p>{item.prompt}</p>
                </S.PromptQuestion>
              )}
              {item.cue ? (
                <S.Guidance $numbered={numbered}>{item.cue}</S.Guidance>
              ) : null}
            </S.Prompt>
          )
        })}
      </S.PromptList>
      {hints.length ? (
        <S.Footer data-question-hint-footer="true">
          <VocabularyControls
            density="compact"
            interaction="progressive"
            labels={{
              hint: lastHintIsOpen
                ? (labels?.hideHints ?? 'Hide hint')
                : (labels?.hint ?? 'Show next hint'),
            }}
            onToggleInitial={() => {
              if (lastHintIsOpen) {
                setHintCount(0)
                setOpen(undefined)
                return
              }
              const index = hintCount < hints.length ? hintCount : 0
              setHintCount(index + 1)
              setOpen({ id: hints[index]!.id, level: 'hint' })
            }}
          />
        </S.Footer>
      ) : null}
    </S.Root>
  )
}
