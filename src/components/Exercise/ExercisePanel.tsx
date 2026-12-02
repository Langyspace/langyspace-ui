import * as Styled from './ExercisePanel.styles'
import { Button } from '../Button/Button'
import type {
  ExercisePanelProps,
  ExerciseMonitorProps,
} from './ExercisePanel.types'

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
          screenAspectRatio !== undefined &&
          Number.isFinite(screenAspectRatio) &&
          screenAspectRatio > 0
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
            {workstationMeta?.clock || workstationMeta?.date ? (
              <Styled.DesktopClock>
                {workstationMeta.clock ? (
                  <time>{workstationMeta.clock}</time>
                ) : null}
                {workstationMeta.date ? (
                  <span>{workstationMeta.date}</span>
                ) : null}
              </Styled.DesktopClock>
            ) : null}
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
  const current = navigation
    ? Math.max(0, Math.min(navigation.index, navigation.count - 1))
    : 0
  const progress =
    counter ??
    (navigation
      ? `${navigation.count ? current + 1 : 0}/${navigation.count}`
      : undefined)
  const controls = navigation ? (
    <Styled.Navigation
      aria-label={navigation.labels?.region ?? 'Exercise navigation'}
    >
      <Button
        variant="secondary"
        size="sm"
        disabled={current <= 0}
        onClick={() => navigation.onChange(current - 1)}
      >
        {navigation.labels?.previous ?? 'Previous'}
      </Button>
      {variant === 'monitor' || variant === 'workstation' ? (
        <Styled.Counter aria-live="polite">{progress}</Styled.Counter>
      ) : null}
      <Button
        variant="secondary"
        size="sm"
        disabled={current >= navigation.count - 1}
        onClick={() => navigation.onChange(current + 1)}
      >
        {navigation.labels?.next ?? 'Next'}
      </Button>
    </Styled.Navigation>
  ) : null
  if (variant === 'monitor')
    return (
      <Styled.MonitorPanel {...props}>
        <LaptopFrame
          title={title}
          workstationMeta={workstationMeta}
          form={monitorLayout === 'form'}
          screenAspectRatio={screenAspectRatio}
          screenTextAlign={screenTextAlign}
          media={media}
        >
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
        <LaptopFrame
          title={title}
          workstationMeta={workstationMeta}
          screenAspectRatio={screenAspectRatio}
          screenTextAlign={screenTextAlign}
          form
        >
          {children}
        </LaptopFrame>
        {controls}
      </Styled.Workstation>
    )
  const readAloud =
    variant === 'warmup' &&
    Boolean(media) &&
    warmupChoiceLayout === 'read-aloud'
  const counterInMedia = variant === 'warmup' && Boolean(media)
  const heading = (
    <>
      {title || (progress && !counterInMedia) ? (
        <Styled.PanelHeading $warmup={variant === 'warmup'}>
          {title ? <h3>{title}</h3> : null}
          {progress && !counterInMedia ? (
            <Styled.Counter aria-live={navigation ? 'polite' : undefined}>
              {progress}
            </Styled.Counter>
          ) : null}
        </Styled.PanelHeading>
      ) : null}
    </>
  )
  return (
    <Styled.Panel
      as={props.role === 'article' ? 'article' : undefined}
      {...props}
      $warmup={variant === 'warmup'}
      $warmupWidth={warmupWidth}
      $readAloud={readAloud}
      $illustrated={
        variant === 'warmup' &&
        Boolean(media) &&
        warmupMediaSizing === 'presentation'
      }
    >
      {variant === 'warmup' ? (
        <Styled.Warmup $readAloud={readAloud}>
          {heading}
          {media ? (
            <Styled.WarmupMedia
              data-exercise-media="true"
              $presentation={warmupMediaSizing === 'presentation'}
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
      ) : layout === 'split' && media ? (
        <Styled.Split>
          {media ? <div data-exercise-media="true">{media}</div> : null}
          <Styled.Stack>
            {heading}
            {variant === 'reading' ? (
              <Styled.Prose>{children}</Styled.Prose>
            ) : (
              children
            )}
          </Styled.Stack>
        </Styled.Split>
      ) : (
        <>
          {heading}
          {media ? <Styled.Media>{media}</Styled.Media> : null}
          {variant === 'reading' ? (
            <Styled.Prose>{children}</Styled.Prose>
          ) : (
            <Styled.Stack>{children}</Styled.Stack>
          )}
        </>
      )}
      {controls}
    </Styled.Panel>
  )
}
