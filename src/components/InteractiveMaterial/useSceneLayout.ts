import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import {
  compactSceneWidth,
  getAreaCalloutLayout,
  getPointCalloutLayout,
  measureLabels,
  measureScene,
} from './SceneExplorer.measure'
import type {
  SceneImageGeometry,
  SceneLayoutOptions,
  SceneMode,
  ScenePanelLayout,
  SceneTargetRect,
} from './SceneExplorer.types'

/** Keeps the previous object when nothing moved, so measuring never renders in a loop. */
const keepEqual =
  <Value>(next: Value) =>
  (previous: Value) =>
    JSON.stringify(previous) === JSON.stringify(next) ? previous : next

function getSceneMode(
  {
    labelVisibility,
    presentation,
    vocabularyTrigger,
  }: Pick<
    SceneLayoutOptions,
    'labelVisibility' | 'presentation' | 'vocabularyTrigger'
  >,
  frameWidth: number,
): SceneMode {
  const vocabulary = presentation === 'vocabulary'
  const labels = presentation === 'labels'
  const compactLabels =
    labels && labelVisibility === 'responsive' && frameWidth < compactSceneWidth
  return {
    vocabularyLabels: vocabulary && vocabularyTrigger === 'label',
    anchoredVocabulary: vocabulary && Boolean(vocabularyTrigger),
    revealOnVisit: vocabulary && !vocabularyTrigger,
    compactLabels,
    labelButtons: labels && !compactLabels,
    showCallout: !labels || compactLabels,
  }
}

/** Follows the image on screen and keeps the callout of the selected item inside it. */
export function useSceneLayout({
  answerVisible,
  controlledSelection,
  hotspotInteraction,
  hotspots,
  imageUrl,
  selectedId,
  ...presentation
}: SceneLayoutOptions) {
  const id = useId()
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const calloutRef = useRef<HTMLDivElement>(null)
  const [geometry, setGeometry] = useState<SceneImageGeometry>()
  const [layout, setLayout] = useState<ScenePanelLayout>()
  const [imageBounds, setImageBounds] = useState<SceneTargetRect>()
  const [frameWidth, setFrameWidth] = useState(0)
  const [localSelectedId, setLocalSelectedId] = useState<string>()
  const mode = getSceneMode(presentation, frameWidth)
  const { anchoredVocabulary, compactLabels } = mode
  const currentSelectedId = controlledSelection ? selectedId : localSelectedId
  const selected = hotspots.find((h) => h.id === currentSelectedId)
  const measure = useCallback(() => {
    const frame = frameRef.current
    const image = imageRef.current
    if (!frame || !image) return
    setFrameWidth(frame.getBoundingClientRect().width)
    const measurement = measureScene(frame, image)
    if (!measurement) return
    setGeometry(keepEqual<SceneImageGeometry | undefined>(measurement.geometry))
    setImageBounds(keepEqual<SceneTargetRect | undefined>(measurement.visible))
    if (!selected || !calloutRef.current) return

    const getCalloutLayout =
      hotspotInteraction === 'area'
        ? getAreaCalloutLayout
        : getPointCalloutLayout
    const nextLayout = getCalloutLayout({
      measurement,
      panel: calloutRef.current.getBoundingClientRect(),
      selected,
      hotspots,
      labels: measureLabels(frame),
      anchoredVocabulary,
    })
    setLayout(keepEqual<ScenePanelLayout | undefined>(nextLayout))
  }, [
    selected,
    hotspots,
    hotspotInteraction,
    anchoredVocabulary,
    setFrameWidth,
    setGeometry,
    setImageBounds,
    setLayout,
  ])
  useLayoutEffect(measure, [measure, answerVisible, imageUrl, compactLabels])
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    for (const { current } of [frameRef, imageRef, calloutRef])
      if (current) observer.observe(current)
    return () => {
      observer.disconnect()
    }
  }, [measure, compactLabels])
  return {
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
  }
}
