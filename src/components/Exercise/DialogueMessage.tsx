import { Fragment } from 'react'
import { materialInputAttributes } from '../../internal/materialInputAttributes'
import { createTextKeys, hasDialogueSupport } from './DialogueLine.logic'
import * as Gap from './LearningDialogueGap.styles'
import * as Styled from './LearningDialogue.styles'
import type {
  DialogueGuidedTextProps,
  DialogueMessageProps,
  DialoguePartsProps,
} from './DialogueLine.types'
import type { LearningDialogueActionProps } from './LearningDialogue.types'

function DialogueAction({
  content,
  completed,
  label,
  expanded,
  pressed,
  controls,
  richLabel,
  onActivate,
}: LearningDialogueActionProps) {
  const text = (
    <>
      {content}
      {completed ? <span aria-hidden="true"> ✓</span> : null}
    </>
  )
  const accessibility = {
    'aria-label': label,
    'aria-expanded': expanded,
    'aria-pressed': pressed,
    'aria-controls': controls,
  }
  if (typeof content === 'string' || typeof content === 'number')
    return (
      <Styled.Translate type="button" {...accessibility} onClick={onActivate}>
        {text}
      </Styled.Translate>
    )
  return (
    <Styled.RichTranslate>
      <Styled.Translate
        type="button"
        {...accessibility}
        aria-label={label ?? richLabel}
        onClick={onActivate}
      />
      <div>{text}</div>
    </Styled.RichTranslate>
  )
}

/** Every level stays mounted, so the bubble does not change size between them. */
function GuidedText({ level, line, sequential }: DialogueGuidedTextProps) {
  const layers = [
    ['cue', line.cue],
    ['hint', line.hint],
    ['full', line.content],
  ] as const
  return (
    <Styled.GuidedText data-progressive-support={sequential || undefined}>
      {layers.map(([layer, content]) => (
        <Styled.GuidedLayer
          key={layer}
          $visible={level === layer}
          $collapseHidden={sequential}
          aria-hidden={level !== layer}
          inert={level !== layer}
        >
          {content ?? line.content}
        </Styled.GuidedLayer>
      ))}
    </Styled.GuidedText>
  )
}

function DialogueParts({ line, options, parts, speaker }: DialoguePartsProps) {
  const { gapValues, onGapChange, onRevealGap, revealedGapIds } = options
  const getTextKey = createTextKeys()
  return parts.map((part, index) => {
    if (typeof part === 'string')
      return <Fragment key={getTextKey(part)}>{part}</Fragment>
    if (part.kind === 'open') {
      const value = gapValues?.[part.id] ?? ''
      return (
        <Gap.DialogueOpenGap
          key={part.id}
          {...materialInputAttributes}
          size="sm"
          type="text"
          value={value}
          $characters={Math.max(7, Math.min(24, value.length + 2))}
          aria-label={`${speaker}: ${part.label}`}
          readOnly={!onGapChange}
          onChange={(event) =>
            onGapChange?.(part.id, event.target.value, line.id)
          }
        />
      )
    }
    const revealed = revealedGapIds?.includes(part.id) ?? false
    return (
      <Gap.DialogueGap
        data-dialogue-gap=""
        key={part.id}
        type="button"
        variant="text"
        $revealed={revealed}
        aria-expanded={revealed}
        aria-label={`Reveal answer ${index + 1}`}
        onClick={() => onRevealGap?.(part.id, line.id)}
      >
        <Gap.DialogueGapAnswer $revealed={revealed}>
          {part.answer}
        </Gap.DialogueGapAnswer>
      </Gap.DialogueGap>
    )
  })
}

/** Plain text keeps its own button; anything richer sits beside a separate one. */
function getContent({ level, line, options, speaker }: DialogueMessageProps) {
  const sequential = Boolean(options.sequentialGuidance)
  if ((options.guidance || sequential) && hasDialogueSupport(line))
    return <GuidedText level={level} line={line} sequential={sequential} />
  return line.parts ? (
    <DialogueParts
      line={line}
      options={options}
      parts={line.parts}
      speaker={speaker}
    />
  ) : (
    line.content
  )
}

/** What a line says, and what pressing it does. */
export function DialogueMessage(props: DialogueMessageProps) {
  const { line, options, position, speaker, translationId } = props
  const { completedIds, onComplete, onTranslate, translatedIds } = options
  const content = getContent(props)
  if (onComplete && line.actionLabel) {
    const completed = completedIds?.includes(line.id) ?? false
    return (
      <DialogueAction
        content={content}
        completed={completed}
        label={line.actionLabel}
        pressed={completed}
        onActivate={() => {
          onComplete(line.id)
        }}
      />
    )
  }
  if (onTranslate && line.translation)
    return (
      <DialogueAction
        content={content}
        expanded={translatedIds?.includes(line.id) ?? false}
        controls={translationId}
        richLabel={`Translation for ${speaker}, line ${position}`}
        onActivate={() => {
          onTranslate(line.id)
        }}
      />
    )
  return <div>{content}</div>
}
