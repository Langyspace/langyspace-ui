import { SceneCallout } from './SceneCallout'
import { SceneConnections, SceneMarker } from './SceneMarkers'
import { useSceneLayout } from './useSceneLayout'
import * as Styled from './SceneExplorer.styles'
import type { SceneExplorerProps } from './SceneExplorer.types'

const noConnections: NonNullable<SceneExplorerProps['connections']> = []

export function SceneExplorer(options: SceneExplorerProps) {
  const {
    imageUrl,
    imageAlt,
    imageSizing = 'natural',
    hotspots,
    hotspotInteraction = 'point',
    connections = noConnections,
    selectedId,
    visitedIds,
    onSelect,
    onDismiss,
    onPlayHotspot,
    playingId,
    presentation = 'explore',
    vocabularyTrigger,
    labelVisibility = 'responsive',
    answerVisible = false,
    onAnswerToggle,
    labels,
    ...props
  } = options
  const controlledSelection = Object.hasOwn(options, 'selectedId')
  const {
    id,
    frameRef,
    imageRef,
    calloutRef,
    geometry,
    layout,
    imageBounds,
    mode,
    setLocalSelectedId,
    currentSelectedId,
    selected,
    measure,
  } = useSceneLayout({
    answerVisible,
    controlledSelection,
    hotspotInteraction,
    hotspots,
    imageUrl,
    labelVisibility,
    presentation,
    selectedId,
    vocabularyTrigger,
  })
  const text = {
    initial: 'Tap a dot to explore',
    show: 'Mostrar resposta',
    hide: 'Esconder resposta',
    play: 'Ouvir',
    ...labels,
  }
  const explore = presentation === 'explore'
  const area = hotspotInteraction === 'area'
  const opened = mode.showCallout ? selected : undefined
  const Frame = explore ? Styled.Scene : Styled.LabelScene
  const activate = (hotspotId: string) => {
    const closes = !mode.labelButtons && !mode.vocabularyLabels
    if (!controlledSelection)
      setLocalSelectedId((previous) =>
        closes && previous === hotspotId ? undefined : hotspotId,
      )
    onSelect(hotspotId)
    onPlayHotspot?.(hotspotId)
  }
  const close = () => {
    frameRef.current
      ?.querySelector<HTMLButtonElement>(`button[aria-controls="${id}"]`)
      ?.focus({ preventScroll: true })
    if (!controlledSelection) setLocalSelectedId(undefined)
    onDismiss?.()
  }
  return (
    <Styled.Root as="section" {...props}>
      {explore && !selected && text.initial ? (
        <Styled.Instruction>{text.initial}</Styled.Instruction>
      ) : null}
      <Frame
        ref={frameRef}
        $bounded={imageSizing === 'presentation'}
        $area={area}
        $gutter={opened ? (layout?.gutter ?? 0) : 0}
      >
        <img ref={imageRef} src={imageUrl} alt={imageAlt} onLoad={measure} />
        {geometry && connections.length ? (
          <SceneConnections
            connections={connections}
            geometry={geometry}
            hotspots={hotspots}
          />
        ) : null}
        {hotspots.map((hotspot) => (
          <SceneMarker
            key={hotspot.id}
            calloutId={id}
            geometry={geometry}
            hotspot={hotspot}
            hotspotInteraction={hotspotInteraction}
            mode={mode}
            open={currentSelectedId === hotspot.id}
            playText={onPlayHotspot ? text.play : undefined}
            presentation={presentation}
            visited={visitedIds.includes(hotspot.id)}
            onActivate={() => {
              activate(hotspot.id)
            }}
          />
        ))}
        {opened ? (
          <SceneCallout
            anchoredVocabulary={mode.anchoredVocabulary}
            answerVisible={answerVisible}
            area={area}
            calloutRef={calloutRef}
            explore={explore}
            id={id}
            imageBounds={imageBounds}
            layout={layout}
            onAnswerToggle={onAnswerToggle}
            onClose={onDismiss ? close : undefined}
            onPlayHotspot={onPlayHotspot}
            playingId={playingId}
            selected={opened}
            text={text}
          />
        ) : null}
      </Frame>
    </Styled.Root>
  )
}
