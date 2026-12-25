import { useCallback, useEffect, useRef, useReducer } from 'react'
import { playRouletteSpinSound } from '../../internal/feedbackSounds'
import { RoulettePanel, RouletteRim, RouletteRotor } from './RouletteParts'
import {
  initialRouletteRound,
  rouletteRoundReducer,
  nextRouletteEntry,
  rouletteAngle,
  rouletteBank,
  rouletteSegments,
  rouletteSpinDuration,
  rouletteTickTimes,
} from './QuestionRoulette.logic'
import type { QuestionRouletteProps } from './QuestionRoulette.types'
import * as S from './QuestionRoulette.styles'

/** A fresh content bank owns a fresh round, independent of array reference identity. */
export function QuestionRoulette(props: QuestionRouletteProps) {
  return <RouletteRound key={JSON.stringify(props.topics)} {...props} />
}

function RouletteRound({
  topics,
  disabled = false,
  labels,
  onDraw,
  ...props
}: QuestionRouletteProps) {
  const bank = rouletteBank(topics)
  const [{ used, selected, pending, rotation, hint }, dispatch] = useReducer(
    rouletteRoundReducer,
    undefined,
    initialRouletteRound,
  )
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const drawingRef = useRef(false)
  const stopSoundRef = useRef<(() => void) | undefined>(undefined)
  const text = {
    spin: 'Spin',
    spinning: 'Spinning',
    newRound: 'New round',
    ready: 'Your next question',
    unavailable: 'No questions available',
    progress: 'Questions drawn',
    hint: 'Show a speaking tip',
    hideHint: 'Hide the speaking tip',
    ...labels,
  }
  const exhausted = bank.length > 0 && used.size === bank.length
  const spinLabel = exhausted ? text.newRound : text.spin
  const segments = rouletteSegments(bank)
  const clearPending = useCallback(() => {
    clearTimeout(timerRef.current)
    timerRef.current = undefined
    drawingRef.current = false
    stopSoundRef.current?.()
    stopSoundRef.current = undefined
  }, [])
  useEffect(() => clearPending, [clearPending])
  useEffect(() => {
    if (disabled) {
      clearPending()
      dispatch({ type: 'cancel' })
    }
  }, [disabled, clearPending])

  const draw = () => {
    if (disabled || drawingRef.current || !bank.length) return
    const startingNewRound = exhausted
    const usedKeys = startingNewRound ? new Set<string>() : used
    const next = nextRouletteEntry(bank, usedKeys, Math.random())
    if (!next) return
    const targetSegment = segments.find(
      (segment) => segment.topic.id === next.topic.id,
    )
    if (!targetSegment) return
    drawingRef.current = true
    const finalRotation = rouletteAngle(rotation, targetSegment.center)
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (!reducedMotion)
      stopSoundRef.current = playRouletteSpinSound(
        rouletteTickTimes(rotation, finalRotation, segments),
        rouletteSpinDuration / 1_000,
      )
    dispatch({ type: 'spin', entry: next, rotation: finalRotation })
    const reveal = () => {
      const nextUsed = new Set([...usedKeys, next.key])
      dispatch({
        type: 'reveal',
        entry: next,
        used: nextUsed,
        rotation: finalRotation,
      })
      drawingRef.current = false
      timerRef.current = undefined
      onDraw?.({
        topic: next.topic,
        question: next.question,
        drawNumber: nextUsed.size,
      })
    }
    if (reducedMotion) reveal()
    else timerRef.current = setTimeout(reveal, rouletteSpinDuration)
  }
  return (
    <S.Root {...props} aria-busy={!!pending} data-question-roulette="true">
      <S.Layout>
        <S.Wheel>
          <RouletteRotor rotation={rotation} segments={segments} />
          <RouletteRim />
          <S.Pointer aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 3h18L12 19z" />
          </S.Pointer>
          <S.Spin
            variant="brand"
            size="lg"
            disabled={disabled || !bank.length}
            aria-disabled={!!pending || undefined}
            onClick={draw}
            aria-label={pending ? text.spinning : spinLabel}
          >
            {pending ? text.spin : spinLabel}
          </S.Spin>
        </S.Wheel>
        <RoulettePanel
          count={bank.length}
          disabled={disabled}
          hint={hint}
          pending={!!pending}
          selected={selected}
          text={text}
          used={used.size}
          onToggleHint={() => {
            dispatch({ type: 'toggleHint' })
          }}
        />
      </S.Layout>
    </S.Root>
  )
}
