import { rouletteSector } from './QuestionRoulette.logic'
import { VocabularyControls } from './VocabularyControls'
import type {
  RoulettePanelProps,
  RouletteRotorProps,
} from './QuestionRoulette.types'
import * as S from './QuestionRoulette.styles'

export function RouletteRotor({ rotation, segments }: RouletteRotorProps) {
  return (
    <S.Rotor aria-hidden="true" viewBox="0 0 320 320" $rotation={rotation}>
      {segments.map((segment) => {
        const angle = segment.center
        const radians = ((angle - 90) * Math.PI) / 180
        const x = 160 + 108 * Math.cos(radians)
        const y = 160 + 108 * Math.sin(radians)
        return (
          <g key={segment.topic.id}>
            <S.Sector
              d={rouletteSector(segment.start, segment.end)}
              $alternate={segment.topicIndex % 2 === 0}
            />
            <S.Topic x={x} y={y} transform={`rotate(${angle} ${x} ${y})`}>
              {segment.topic.label}
            </S.Topic>
          </g>
        )
      })}
    </S.Rotor>
  )
}

export function RouletteRim() {
  return (
    <S.Rim aria-hidden="true" viewBox="0 0 320 320">
      <circle cx="160" cy="160" r="158" />
      {Array.from({ length: 24 }, (_, index) => {
        const angle = (index * Math.PI) / 12
        return (
          <circle
            key={angle}
            cx={160 + 156 * Math.cos(angle)}
            cy={160 + 156 * Math.sin(angle)}
            r={index % 6 === 0 ? 3.2 : 1.4}
            data-major={index % 6 === 0 || undefined}
          />
        )
      })}
    </S.Rim>
  )
}

/** The question drawn, with its speaking tip when it has one. */
export function RoulettePanel({
  count,
  disabled,
  hint,
  onToggleHint,
  pending,
  selected,
  text,
  used,
}: RoulettePanelProps) {
  const drawn = pending ? undefined : selected
  const heading = selected?.topic.label ?? text.ready
  const tip = drawn?.question.hint
  return (
    <S.Panel>
      <S.Meta>
        <span>{pending ? text.spinning : heading}</span>
        <span aria-label={text.progress}>
          {used} / {count}
        </span>
      </S.Meta>
      <S.Content role="status" aria-live="polite" aria-atomic="true">
        {drawn ? (
          <S.Prompt>{drawn.question.prompt}</S.Prompt>
        ) : (
          <S.Placeholder>{count ? '?' : text.unavailable}</S.Placeholder>
        )}
      </S.Content>
      {tip && hint ? <S.Hint>{tip}</S.Hint> : null}
      {tip ? (
        <S.Footer>
          <VocabularyControls
            density="compact"
            showInitial={hint}
            hintDisabled={disabled}
            labels={{ hint: hint ? text.hideHint : text.hint }}
            onToggleInitial={onToggleHint}
          />
        </S.Footer>
      ) : null}
    </S.Panel>
  )
}
