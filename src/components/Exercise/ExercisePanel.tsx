import * as Styled from './ExercisePanel.styles'
import { Button } from '../Button/Button'
import type {
  ExerciseMonitorProps,
  ExerciseNavigationProps,
  ExercisePanelBodyProps,
  ExercisePanelHeadingProps,
  ExercisePanelProps,
} from './ExercisePanel.types'

function DesktopClock({
  clock,
  date,
}: NonNullable<ExercisePanelProps['workstationMeta']>) {
  if (!clock && !date) return null
  return (
    <Styled.DesktopClock>
      {clock ? <time>{clock}</time> : null}
      {date ? <span>{date}</span> : null}
    </Styled.DesktopClock>
  )
}

function LaptopFrame({
  title,
  workstationMeta,
  children,
  form,
  screenAspectRatio,
  screenTextAlign,
  media,
}: ExerciseMonitorProps) {
  return (
    <Styled.Laptop data-device-frame="laptop">
      <Styled.LaptopHardware aria-hidden="true" />
      <Styled.Screen
        $aspectRatio={
          Number.isFinite(screenAspectRatio) && Number(screenAspectRatio) > 0
            ? screenAspectRatio
            : undefined
        }
      >
        <Styled.ScreenContent>
          <Styled.WindowBar>
            <Styled.WindowControls aria-hidden="true">
              <i />
              <i />
              <i />
            </Styled.WindowControls>
            {title ? <Styled.ScreenHeader>{title}</Styled.ScreenHeader> : null}
            <DesktopClock {...workstationMeta} />
          </Styled.WindowBar>
          <Styled.ScreenBody $form={form} $textAlign={screenTextAlign}>
            {media ? <Styled.ScreenMedia>{media}</Styled.ScreenMedia> : null}
            {children}
          </Styled.ScreenBody>
          {workstationMeta?.appLabel ? (
            <Styled.Taskbar>
              <Styled.DesktopMenu aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </Styled.DesktopMenu>
              <span>{workstationMeta.appLabel}</span>
            </Styled.Taskbar>
          ) : null}
        </Styled.ScreenContent>
      </Styled.Screen>
    </Styled.Laptop>
  )
}

function PanelNavigation({
  counter,
  current,
  navigation: { count, labels, onChange },
}: ExerciseNavigationProps) {
  return (
    <Styled.Navigation aria-label={labels?.region ?? 'Exercise navigation'}>
      <Button
        variant="secondary"
        size="sm"
        disabled={current <= 0}
        onClick={() => {
          onChange(current - 1)
        }}
      >
        {labels?.previous ?? 'Previous'}
      </Button>
      {counter === undefined ? null : (
        <Styled.Counter aria-live="polite">{counter}</Styled.Counter>
      )}
      <Button
        variant="secondary"
        size="sm"
        disabled={current >= count - 1}
        onClick={() => {
          onChange(current + 1)
        }}
      >
        {labels?.next ?? 'Next'}
      </Button>
    </Styled.Navigation>
  )
}

function PanelHeading({
  controlled,
  progress,
  title,
  warmup,
}: ExercisePanelHeadingProps) {
  if (!title && !progress) return null
  return (
    <Styled.PanelHeading $warmup={warmup}>
      {title ? <h3>{title}</h3> : null}
      {progress ? (
        <Styled.Counter aria-live={controlled ? 'polite' : undefined}>
          {progress}
        </Styled.Counter>
      ) : null}
    </Styled.PanelHeading>
  )
}

function WarmupBody({
  children,
  heading,
  media,
  mediaBadge,
  presentation,
  progress,
  readAloud,
}: ExercisePanelBodyProps) {
  return (
    <Styled.Warmup $readAloud={readAloud}>
      {heading}
      {media ? (
        <Styled.WarmupMedia
          data-exercise-media="true"
          $presentation={presentation}
        >
          {media}
          {mediaBadge ? (
            <Styled.MediaBadge
              data-exercise-media-badge
              src={mediaBadge.src}
              alt={mediaBadge.alt}
            />
          ) : null}
          {progress ? (
            <Styled.MediaCounter>{progress}</Styled.MediaCounter>
          ) : null}
        </Styled.WarmupMedia>
      ) : null}
      <Styled.Stack>{children}</Styled.Stack>
    </Styled.Warmup>
  )
}

function StandardBody({
  children,
  heading,
  media,
  reading,
  split,
}: ExercisePanelBodyProps) {
  if (split && media)
    return (
      <Styled.Split>
        <div data-exercise-media="true">{media}</div>
        <Styled.Stack>
          {heading}
          {reading ? <Styled.Prose>{children}</Styled.Prose> : children}
        </Styled.Stack>
      </Styled.Split>
    )
  return (
    <>
      {heading}
      {media ? <Styled.Media>{media}</Styled.Media> : null}
      {reading ? (
        <Styled.Prose>{children}</Styled.Prose>
      ) : (
        <Styled.Stack>{children}</Styled.Stack>
      )}
    </>
  )
}

const getCurrentIndex = (navigation: ExercisePanelProps['navigation']) =>
  navigation ? Math.max(0, Math.min(navigation.index, navigation.count - 1)) : 0

const getNavigationCounter = (
  navigation: ExercisePanelProps['navigation'],
  current: number,
) =>
  navigation
    ? `${navigation.count ? current + 1 : 0}/${navigation.count}`
    : undefined

export function ExercisePanel({
  title,
  counter,
  navigation,
  workstationMeta,
  media,
  layout = 'stacked',
  mediaBadge,
  monitorLayout = 'flow',
  screenAspectRatio,
  screenTextAlign,
  warmupMediaSizing = 'natural',
  warmupWidth = 'focused',
  warmupChoiceLayout = 'stacked',
  variant = 'default',
  children,
  ...props
}: ExercisePanelProps) {
  const current = getCurrentIndex(navigation)
  const progress = counter ?? getNavigationCounter(navigation, current)
  const onScreen = variant === 'monitor' || variant === 'workstation'
  const controls = navigation ? (
    <PanelNavigation
      counter={onScreen ? progress : undefined}
      current={current}
      navigation={navigation}
    />
  ) : null
  const screen = { title, workstationMeta, screenAspectRatio, screenTextAlign }
  if (variant === 'monitor')
    return (
      <Styled.MonitorPanel {...props}>
        <LaptopFrame {...screen} form={monitorLayout === 'form'} media={media}>
          {children}
        </LaptopFrame>
        {controls}
      </Styled.MonitorPanel>
    )
  if (variant === 'workstation')
    return (
      <Styled.Workstation {...props} $withMedia={Boolean(media)}>
        {media ? (
          <Styled.ContextMedia data-exercise-media="true">
            {media}
          </Styled.ContextMedia>
        ) : null}
        <LaptopFrame {...screen} form>
          {children}
        </LaptopFrame>
        {controls}
      </Styled.Workstation>
    )
  const warmup = variant === 'warmup'
  const illustratedWarmup = warmup && Boolean(media)
  const readAloud = illustratedWarmup && warmupChoiceLayout === 'read-aloud'
  const presentation = warmupMediaSizing === 'presentation'
  const PanelBody = warmup ? WarmupBody : StandardBody
  return (
    <Styled.Panel
      as={props.role === 'article' ? 'article' : undefined}
      {...props}
      $warmup={warmup}
      $warmupWidth={warmupWidth}
      $readAloud={readAloud}
      $illustrated={illustratedWarmup && presentation}
    >
      <PanelBody
        heading={
          <PanelHeading
            controlled={Boolean(navigation)}
            progress={illustratedWarmup ? undefined : progress}
            title={title}
            warmup={warmup}
          />
        }
        media={media}
        mediaBadge={mediaBadge}
        presentation={presentation}
        progress={progress}
        readAloud={readAloud}
        reading={variant === 'reading'}
        split={layout === 'split'}
      >
        {children}
      </PanelBody>
      {controls}
    </Styled.Panel>
  )
}
