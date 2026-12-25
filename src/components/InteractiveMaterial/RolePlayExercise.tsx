import { EMPTY_LIST } from './Material.constants'
import { CompactQuestionView } from '../Slide/CompactQuestionView'
import { useQuestionView } from '../Slide/useQuestionView'
import { useId } from 'react'
import * as Common from './Material.shared.styles'
import * as Styled from './RolePlayExercise.styles'
import type {
  RolePlayExerciseProps,
  RolePlayStepProps,
  RolePlayViewProps,
} from './RolePlayExercise.types'

const renderRoles = (roles: RolePlayViewProps['roles']) => (
  <Common.Row>
    {roles.map((role) => (
      <Common.Chip key={role}>{role}</Common.Chip>
    ))}
  </Common.Row>
)

const renderPrompts = (support: RolePlayViewProps['support']) =>
  support.map((line) => (
    <Common.SpokenPrompt key={line}>{line}</Common.SpokenPrompt>
  ))

/** The scene and a numbered list to read, with nothing to mark. */
function RolePlayInstructions({
  children,
  compactView,
  density,
  image,
  imageFit,
  layout,
  roles,
  situation,
  steps,
  support,
  tracker,
  ...props
}: Omit<
  RolePlayViewProps,
  | 'completedIds'
  | 'labels'
  | 'onStepToggle'
  | 'onSupportToggle'
  | 'presentation'
  | 'supportVisible'
>) {
  const panels = useQuestionView()
  return (
    <Styled.Root
      as="section"
      $layout={layout}
      {...props}
      data-question-view={compactView ? panels.view : undefined}
    >
      {compactView && (
        <CompactQuestionView
          {...panels}
          reference={compactView.reference}
          question={compactView.task}
        />
      )}
      <Styled.Scene
        data-reference-panel=""
        $plain
        $imageFit={imageFit}
        $compact={density === 'compact'}
      >
        {image ? <img src={image.src} alt={image.alt} /> : null}
        {situation ? <p>{situation}</p> : null}
        {roles.length ? renderRoles(roles) : null}
        {children}
      </Styled.Scene>
      <Common.Stack data-question-panel="">
        {tracker}
        {steps.length ? (
          <Styled.Instructions>
            {steps.map((step, i) => (
              <li key={step.id}>
                <Common.Number aria-hidden="true">{i + 1}</Common.Number>
                <span>{step.label}</span>
              </li>
            ))}
          </Styled.Instructions>
        ) : null}
        {support.length ? (
          <Common.Row>{renderPrompts(support)}</Common.Row>
        ) : null}
      </Common.Stack>
    </Styled.Root>
  )
}

function ChecklistStep({
  compact,
  current,
  done,
  guided,
  label,
  onToggle,
  position,
}: RolePlayStepProps) {
  return (
    <Styled.Step
      $compact={compact}
      type="button"
      $done={done}
      $tracker={guided}
      $current={current}
      aria-current={current ? 'step' : undefined}
      aria-pressed={done}
      onClick={onToggle}
    >
      <Common.Number aria-hidden="true">{done ? '✓' : position}</Common.Number>
      {label}
    </Styled.Step>
  )
}

/** The scene beside the steps the teacher marks; the tracker keeps the support near them. */
function RolePlayChecklist({
  children,
  completedIds,
  density,
  image,
  imageFit,
  labels,
  layout,
  onStepToggle,
  onSupportToggle,
  presentation,
  roles,
  situation,
  steps,
  support,
  supportVisible,
  tracker,
  ...props
}: Omit<RolePlayViewProps, 'compactView'>) {
  const id = useId()
  const text = {
    show: 'Mostrar apoio',
    hide: 'Esconder apoio',
    steps: 'Passo a passo · a professora marca',
    progress: 'concluídos',
    joiner: '/',
    ...labels,
  }
  const guided = presentation === 'tracker'
  const compact = density === 'compact'
  const count = steps.filter((s) => completedIds.includes(s.id)).length
  const next = steps.find((s) => !completedIds.includes(s.id))?.id
  const Header = guided ? Styled.TrackerHeader : Common.Row
  const Support = guided ? Common.Row : Common.Stack
  const StepsTitle = guided ? Common.Hint : Common.Tag
  const supportLabel = supportVisible ? text.hide : text.show
  const supportControl =
    support.length && onSupportToggle ? (
      <Common.Action
        type="button"
        variant="secondary"
        size={guided ? 'sm' : undefined}
        aria-label={supportLabel}
        aria-controls={id}
        aria-expanded={supportVisible}
        onClick={onSupportToggle}
      >
        {supportLabel}
      </Common.Action>
    ) : null
  const supportContent = supportVisible ? (
    <Support id={id}>{renderPrompts(support)}</Support>
  ) : null
  return (
    <Styled.Root as="section" $layout={layout} {...props}>
      <Styled.Scene $plain={guided} $imageFit={imageFit} $compact={compact}>
        {image ? <img src={image.src} alt={image.alt} /> : null}
        {situation ? <p>{situation}</p> : null}
        {renderRoles(roles)}
        {!guided ? supportControl : null}
        {!guided ? supportContent : null}
        {children}
      </Styled.Scene>
      <Common.Stack>
        {tracker}
        <Header>
          <StepsTitle>{text.steps}</StepsTitle>
          <Common.Hint role="status">
            {count} {text.joiner} {steps.length} {text.progress}
          </Common.Hint>
          {guided ? supportControl : null}
        </Header>
        {steps.map((step, i) => (
          <ChecklistStep
            key={step.id}
            compact={compact}
            current={guided && next === step.id}
            done={completedIds.includes(step.id)}
            guided={guided}
            label={step.label}
            position={i + 1}
            onToggle={() => {
              onStepToggle(step.id)
            }}
          />
        ))}
        {guided ? supportContent : null}
      </Common.Stack>
    </Styled.Root>
  )
}

export function RolePlayExercise({
  completedIds,
  compactView,
  density = 'regular',
  imageFit = 'contain',
  labels,
  onStepToggle,
  onSupportToggle,
  presentation = 'default',
  roles = EMPTY_LIST,
  support = EMPTY_LIST,
  supportVisible = false,
  ...props
}: RolePlayExerciseProps) {
  const view = { ...props, density, imageFit, roles, support }
  return presentation === 'instructions' ? (
    <RolePlayInstructions {...view} compactView={compactView} />
  ) : (
    <RolePlayChecklist
      {...view}
      completedIds={completedIds}
      labels={labels}
      onStepToggle={onStepToggle}
      onSupportToggle={onSupportToggle}
      presentation={presentation}
      supportVisible={supportVisible}
    />
  )
}
