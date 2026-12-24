import { useState } from 'react'
import { QuestionRoulette } from '../../../src/components/Exercise/QuestionRoulette'
import { GuidedScenario } from '../shared/GuidedScenario'
import { characterPortrait } from '../shared/characterPortraits'
import { KeyValueList } from '../../../src/components/Details/KeyValueList'
import { RouteMap } from '../../../src/components/InteractiveMaterial/RouteMap'
import { SceneExplorer } from '../../../src/components/InteractiveMaterial/SceneExplorer'
import { IconButton } from '../../../src/components/IconButton/IconButton'
import { SimulationIcon } from '../../../src/components/InteractiveMaterial/SimulationIcon'
import { RolePlayExercise } from '../../../src/components/InteractiveMaterial/RolePlayExercise'
import { GroupedBarChart } from '../../../src/components/Charts/GroupedBarChart'
import { VocabularyControls } from '../../../src/components/Exercise/VocabularyControls'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { PictureStrip } from '../../../src/components/Exercise/PictureStrip'
import { ImageSortBoard } from '../../../src/components/Exercise/ImageSortBoard'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { PromptExercise } from '../shared/LessonExercises'
import { MaterialQuestions } from '../shared/MaterialQuestions'
import type { CourseActivity as ActivitySpec } from './Course.types'
import {
  CourseFluency,
  CourseMatch,
  CourseRightOrWrong,
} from './CourseVarietyActivities'

export function CourseActivity({
  activity,
  active = true,
  image,
  resolveImage,
  onPlayPlace,
}: {
  activity: ActivitySpec
  active?: boolean
  image?: string
  resolveImage?: (key: string) => string
  onPlayPlace?: (id: string, text: string) => void
}) {
  const [index, setIndex] = useState(0)
  const [assignments, assign] = useState<Record<string, string | undefined>>({})
  const [picture, selectPicture] = useState<string>()
  const [place, setPlace] = useState<string>()
  const [sceneSupport, setSceneSupport] = useState(0)
  const [drink, chooseDrink] = useState('tea')
  const [food, chooseFood] = useState('cake')
  const [delivered, deliver] = useState(false)
  const selected = activity.options?.[index]
  const facts = selected?.facts ?? activity.facts ?? []
  const menu = activity.menu ?? []
  const pictures = selected?.pictures ?? activity.pictures
  const grid = activity.pictureGrid ?? {
    columns: 3,
    rows: 2,
    sourceAspectRatio: 1.5,
  }
  const region = (index: number) => ({
    ...grid,
    column: index % grid.columns,
    row: Math.floor(index / grid.columns),
  })
  const [revealed, reveal] = useState<string[]>([])
  const [initialPlaces, showInitialPlaces] = useState(false)
  const map = selected?.map ?? activity.map
  const comparison = activity.type === 'comparison' &&
    (image || activity.options?.some((option) => option.image)) && (
      <PictureStrip
        aria-label={activity.title}
        items={(activity.options ?? []).flatMap((option) => {
          const src = option.image
            ? (resolveImage?.(option.image) ?? option.image)
            : image
          if (!src) return []
          return [
            {
              id: option.id,
              src,
              alt: option.title,
              region: option.image
                ? undefined
                : region(option.pictures?.[0]?.index ?? 0),
              caption: option.title,
              facts: option.facts,
            },
          ]
        })}
      />
    )
  if (activity.type === 'right-or-wrong' && activity.judgements)
    return <CourseRightOrWrong items={activity.judgements} />
  if (activity.type === 'fluency' && activity.fluency)
    return <CourseFluency fluency={activity.fluency} active={active} />
  if (activity.type === 'match' && activity.pairs)
    return <CourseMatch pairs={activity.pairs} labels={activity.pairLabels} />
  if (activity.type === 'roulette' && activity.topics)
    return <QuestionRoulette topics={activity.topics} disabled={!active} />
  const scenario = activity.scenario
  if (activity.type === 'guided-scenario' && scenario && image)
    return (
      <GuidedScenario
        selectionLabel={activity.title}
        factLayout="inline"
        compactView={{ reference: 'Shop', task: 'Conversation' }}
        cases={scenario.cases.map((buyer) => ({
          ...buyer,
          facts: activity.facts ?? [],
          image: { src: image, alt: scenario.imageAlt },
          lines: buyer.lines.map((line) => ({
            ...line,
            avatarUrl: characterPortrait(line.speaker),
          })),
        }))}
      />
    )
  if (comparison && !activity.questions.length) return comparison
  if (activity.type === 'scene-choice' && image && activity.scene)
    return (
      <SceneExplorer
        imageSizing="presentation"
        hotspotInteraction="area"
        imageUrl={image}
        imageAlt={activity.scene.alt}
        selectedId={place}
        visitedIds={revealed}
        labels={{ initial: '' }}
        onSelect={(id) => {
          setPlace((current) => (current === id ? undefined : id))
          setSceneSupport(0)
          reveal((ids) => (ids.includes(id) ? ids : [...ids, id]))
        }}
        onDismiss={() => {
          setPlace(undefined)
          setSceneSupport(0)
        }}
        hotspots={activity.scene.hotspots.map((hotspot) => ({
          ...hotspot,
          summary: hotspot.summary ?? hotspot.example,
          example:
            hotspot.summary !== undefined ? (
              <Common.Stack as="span">
                <span>{hotspot.example}</span>
                {sceneSupport === 1 ? (
                  <Common.SpokenPrompt>{hotspot.hint}</Common.SpokenPrompt>
                ) : sceneSupport === 2 ? (
                  <span>{hotspot.answer}</span>
                ) : null}
              </Common.Stack>
            ) : sceneSupport === 1 ? (
              <Common.SpokenPrompt>{hotspot.hint}</Common.SpokenPrompt>
            ) : sceneSupport === 2 ? (
              hotspot.answer
            ) : undefined,
          actions: (
            <IconButton
              variant="neutral"
              size="sm"
              feedbackSound="hint"
              aria-label={
                sceneSupport === 0
                  ? 'Show a hint'
                  : sceneSupport === 1
                    ? 'Show an example'
                    : 'Hide support'
              }
              onClick={() => setSceneSupport((stage) => (stage + 1) % 3)}
            >
              <SimulationIcon name="hint" />
            </IconButton>
          ),
        }))}
      />
    )
  if (activity.type === 'sequence' && image && pictures && activity.stages)
    return (
      <ImageSortBoard
        layout="sequence"
        items={pictures.map((p) => ({
          id: p.id,
          label: p.label,
          imageUrl: image,
          imageAlt: p.label,
          imageRegion: region(p.index),
        }))}
        categories={activity.stages}
        assignments={assignments}
        selectedId={picture}
        onSelect={selectPicture}
        instructions=""
        emptyLabel="—"
        onAssign={(id, category) =>
          assign((old) => {
            const next = { ...old }
            const occupant = category
              ? Object.keys(old).find(
                  (key) => key !== id && old[key] === category,
                )
              : undefined
            if (occupant) next[occupant] = old[id]
            next[id] = category
            return next
          })
        }
      />
    )
  const mapView = map ? (
    <RouteMap
      {...map}
      places={map.places.map((p) => ({
        ...p,
        label:
          initialPlaces && !revealed.includes(p.id)
            ? p.label.slice(0, 1) + '…'
            : p.label,
      }))}
      selectedId={place}
      revealedIds={
        activity.vocabulary
          ? initialPlaces
            ? map.places.map((p) => p.id)
            : revealed
          : undefined
      }
      onSelect={(id) => {
        setPlace(id)
        reveal((ids) => (ids.includes(id) ? ids : [...ids, id]))
        const clip = activity.vocabulary?.[id]
        if (clip) onPlayPlace?.(clip.id, clip.text)
      }}
    />
  ) : null
  if (activity.type === 'map' && !activity.questions.length)
    return (
      <Common.Stack>
        {mapView}
        <Common.Row $justify="center">
          <VocabularyControls
            showInitial={initialPlaces}
            onToggleInitial={() => showInitialPlaces(!initialPlaces)}
            onReset={() => {
              reveal([])
              showInitialPlaces(false)
              setPlace(undefined)
            }}
          />
        </Common.Row>
      </Common.Stack>
    )
  return (
    <RolePlayExercise
      density="compact"
      compactView={
        activity.questions.length &&
        (image || facts.length || map || activity.chart || menu.length)
          ? {
              reference: 'Reference',
              task:
                activity.questionPurpose === 'conversation'
                  ? 'Conversation'
                  : 'Questions',
            }
          : undefined
      }
      layout={activity.type === 'map' ? 'split' : undefined}
      presentation="instructions"
      situation=""
      steps={[]}
      completedIds={[]}
      onStepToggle={() => undefined}
      image={
        image &&
        !pictures &&
        activity.type !== 'comparison' &&
        activity.type !== 'menu'
          ? { src: image, alt: activity.title }
          : undefined
      }
      tracker={
        activity.questionPurpose !== 'conversation' ? (
          <PromptExercise
            items={activity.questions.map((item) => ({
              ...item,
              answer:
                item.answer === 'One possible response'
                  ? undefined
                  : item.answer,
            }))}
          />
        ) : (
          <MaterialQuestions
            items={activity.questions.map((q) => ({
              id: q.id,
              question: q.prompt,
              cue: q.cue!,
              hint: q.hint!,
            }))}
          />
        )
      }
    >
      <Common.Stack>
        {pictures &&
        image &&
        activity.options?.length &&
        activity.type !== 'comparison' ? (
          activity.referenceLabel ? (
            <Common.Hint>{activity.referenceLabel}</Common.Hint>
          ) : null
        ) : null}
        {activity.options?.length && activity.type !== 'comparison' ? (
          <Common.Row $justify="center">
            {activity.options.map((option, i) => (
              <Common.Action
                key={option.id}
                variant="secondary"
                size="sm"
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                {option.title}
              </Common.Action>
            ))}
          </Common.Row>
        ) : null}
        {comparison ? (
          comparison
        ) : pictures && image ? (
          <PictureStrip
            density={activity.options?.length ? 'compact' : 'regular'}
            aria-label={activity.title}
            items={pictures.map((p) => ({
              id: p.id,
              src: image,
              alt: p.label || selected?.title || activity.title,
              region: region(p.index),
              caption: p.label,
            }))}
          />
        ) : activity.type === 'map' && activity.map ? (
          mapView
        ) : activity.type === 'chart' && activity.chart ? (
          <Common.Surface>
            {activity.referenceLabel ? (
              <Common.Heading>{activity.referenceLabel}</Common.Heading>
            ) : null}
            <GroupedBarChart {...activity.chart} />
            {activity.referenceParagraphs?.map((paragraph) => (
              <Common.Paragraph key={paragraph}>{paragraph}</Common.Paragraph>
            ))}
          </Common.Surface>
        ) : activity.type === 'menu' ? (
          <Common.Surface>
            {!delivered ? (
              activity.referenceLabel ? (
                <Common.Heading>{activity.referenceLabel}</Common.Heading>
              ) : null
            ) : null}
            {!delivered ? (
              <>
                <KeyValueList
                  density="compact"
                  tone="material"
                  items={menu.map((item) => ({
                    id: item.id,
                    label: item.label,
                    value: '$' + item.price,
                  }))}
                />
                <Common.Row aria-label="Choose a drink">
                  {menu
                    .filter((item) => item.group === 'drink')
                    .map((item) => (
                      <Common.Action
                        key={item.id}
                        size="sm"
                        variant="secondary"
                        aria-pressed={drink === item.id}
                        onClick={() => {
                          chooseDrink(item.id)
                          deliver(false)
                        }}
                      >
                        {item.label}
                      </Common.Action>
                    ))}
                </Common.Row>
                <Common.Row aria-label="Choose some food">
                  {menu
                    .filter((item) => item.group === 'food')
                    .map((item) => (
                      <Common.Action
                        key={item.id}
                        size="sm"
                        variant="secondary"
                        aria-pressed={food === item.id}
                        onClick={() => {
                          chooseFood(item.id)
                          deliver(false)
                        }}
                      >
                        {item.label}
                      </Common.Action>
                    ))}
                </Common.Row>
              </>
            ) : null}
            <Common.Action
              size="sm"
              variant="secondary"
              onClick={() => deliver(!delivered)}
            >
              {delivered ? 'Order again' : 'Check the tray'}
            </Common.Action>
            {delivered ? (
              <>
                <Common.Hint>
                  You ordered {drink} and {food}
                </Common.Hint>
                {image &&
                menu.every((item) => item.pictureIndex !== undefined) ? (
                  <PictureStrip
                    aria-label="What arrived on your tray"
                    items={[drink === 'tea' ? 'coffee' : 'tea', food].map(
                      (id) => {
                        const item = menu.find((entry) => entry.id === id)!
                        return {
                          id,
                          src: image,
                          alt: item.label,
                          region: region(item.pictureIndex!),
                          caption: '',
                        }
                      },
                    )}
                  />
                ) : (
                  <Common.Hint>
                    On the tray: {drink === 'tea' ? 'coffee' : 'tea'} and {food}
                  </Common.Hint>
                )}
              </>
            ) : null}
          </Common.Surface>
        ) : activity.referenceParagraphs ? (
          <ExercisePanel
            variant="reading"
            role="article"
            title={activity.referenceLabel ?? activity.title}
          >
            {activity.referenceParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </ExercisePanel>
        ) : facts.length ? (
          <Common.Surface>
            {selected?.title || activity.referenceLabel ? (
              <Common.Heading>
                {selected?.title ?? activity.referenceLabel}
              </Common.Heading>
            ) : null}
            <KeyValueList tone="material" density="compact" items={facts} />
          </Common.Surface>
        ) : null}
        {activity.type !== 'comparison' && pictures && image && facts.length ? (
          <KeyValueList tone="material" density="compact" items={facts} />
        ) : null}
      </Common.Stack>
    </RolePlayExercise>
  )
}
