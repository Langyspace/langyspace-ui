import { useId, useState } from 'react'
import { IconButton } from '../IconButton/IconButton'
import { HintIcon } from './HintIcon'
import { RevealCard } from './RevealCard'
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
  const listId = useId()
  const [open, setOpen] = useState<{
    id: string
    level: Exclude<RevealGuidanceLevel, 'cue'>
  }>()
  const toggle = (id: string, level: Exclude<RevealGuidanceLevel, 'cue'>) => {
    setOpen((current) =>
      current?.id === id && current.level === level ? undefined : { id, level },
    )
  }
  return (
    <S.Root {...props} data-question-list="true">
      <S.PromptList>
        {items.map((item, index) => {
          const marker = numbered ? (
            <S.Number aria-hidden="true">{index + 1}</S.Number>
          ) : undefined
          const level = open?.id === item.id ? open.level : 'cue'
          const answerLevel = item.answer ? 'full' : 'hint'
          const supportId = `${listId}-${index}`
          const hasAction = Boolean(item.hint || item.action)
          const hintLabel =
            level === 'hint'
              ? (labels?.hideHints ?? 'Hide hint')
              : (labels?.hint ?? 'Show hint')
          return (
            <S.Prompt
              key={item.id}
              $numbered={numbered}
              $compact={density === 'compact'}
              $hasAction={hasAction}
            >
              {item.answer || item.hint ? (
                <RevealCard
                  presentation="prompt"
                  marker={marker}
                  answer={item.answer || item.hint}
                  answerMinLines={answerMinLines}
                  revealed={level === 'full'}
                  aria-label={item.prompt}
                  aria-controls={supportId}
                  aria-expanded={level === answerLevel}
                  guidanceControl="external"
                  guidance={{
                    level,
                    hint: item.hint,
                    onChange: () => toggle(item.id, answerLevel),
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
              {hasAction ? (
                <S.PromptActions>
                  {item.hint ? (
                    <IconButton
                      variant="disclosure"
                      size="sm"
                      feedbackSound="hint"
                      aria-label={`${hintLabel}: ${item.prompt}`}
                      aria-controls={`${supportId}-hint`}
                      aria-expanded={level === 'hint'}
                      title={hintLabel}
                      onClick={() => toggle(item.id, 'hint')}
                    >
                      <HintIcon />
                    </IconButton>
                  ) : null}
                  {item.action}
                </S.PromptActions>
              ) : null}
              {item.cue ? (
                <S.Guidance $numbered={numbered}>{item.cue}</S.Guidance>
              ) : null}
            </S.Prompt>
          )
        })}
      </S.PromptList>
    </S.Root>
  )
}
