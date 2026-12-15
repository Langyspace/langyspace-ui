import { WordBankDialogue } from './WordBankDialogue'
import { VocabularyControls } from './VocabularyControls'
import { hideLastRevealedWord } from './lessonState'
import { ArticleReadingSlide } from './ArticleReadingSlide'
import { voiceMessageTranscriptLabels } from './voiceMessageLabels'
import {
  withLessonOpeningPages,
  withLessonOpeningPageIds,
} from './lessonOpeningPolicy'
import { LessonHomeworkClosing } from './LessonHomeworkClosing'
import { hasLessonHomework } from './LessonHomeworkGallery'
import { getExposureMission } from './exposureMissions'
import { LessonPracticePlan } from './LessonBookends'
import { KeyValueList } from '../../../src/components/Details/KeyValueList'
import { RevealCard } from '../../../src/components/Exercise/RevealCard'
import {
  CalendarDay,
  CalendarMonthGrid,
} from '../../../src/components/Calendar/CalendarElements'
import type { RevealGuidanceLevel } from '../../../src/components/Exercise/RevealCard.types'
import { useState } from 'react'
import { ThemeProvider } from 'styled-components'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { PictureStrip } from '../../../src/components/Exercise/PictureStrip'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { MaterialVideoPage } from './MaterialVideoPage'
import { MaterialLearningDialogue as LearningDialogue } from './MaterialLearningDialogue'
import { SceneExplorer } from '../../../src/components/InteractiveMaterial/SceneExplorer'
import { Avatar } from '../../../src/components/Avatar/Avatar'
import { GrammarTable } from '../../../src/components/InteractiveMaterial/GrammarTable'
import { RolePlayExercise } from '../../../src/components/InteractiveMaterial/RolePlayExercise'
import { VoiceMessageExercise } from '../../../src/components/VoiceMessage/VoiceMessageExercise'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { useRecordedAudio } from '../../../src/internal/useRecordedAudio'
import { MaterialSlideDeck } from './MaterialSlideDeck'
import { ChoiceExercise, PromptExercise } from './LessonExercises'
import { MaterialQuestions } from './MaterialQuestions'
import { SceneVocabulary } from './SceneVocabulary'
import {
  FreeConversationPage,
  freeConversationPageId,
} from './FreeConversationPage'
import { useLessonPage } from './useLessonPage'
import { useLessonNotesPopup } from './useLessonNotesPopup'
import { LessonNotes } from './LessonNotes'
import { LessonNotesTrigger } from './LessonNotesTrigger'
import { withVoiceMessageLayout } from './deviceTheme'
import * as Shell from './Lesson.styles'
import { characterPortrait } from './characterPortraits'
import type {
  ReviewedPage,
  ReviewedLessonProps,
  ReviewedDialogueProps,
  ReviewedPageContentProps,
  ReviewedPrompt,
} from './ReviewedLesson.types'

const phoneTheme = withVoiceMessageLayout({
  contentWidth: '47.5rem',
  phoneWidth: 'clamp(11.875rem, calc((100dvh - 13.75rem) / 2), 16.875rem)',
  phoneHeight: 'clamp(23.75rem, calc(100dvh - 13.75rem), 33.75rem)',
  transcriptFontSize: 'clamp(0.75rem, 1.8cqw, 0.8125rem)',
})
// Narrow stacked listening reserves room for both conversation bubbles; phone stays 1:2.
const conversationPhoneTheme = withVoiceMessageLayout({
  contentWidth: '100%',
  phoneWidth:
    'clamp(11.875rem, min(calc((100dvh - 13.75rem) / 2), 57.5cqw), 16.875rem)',
  phoneHeight:
    'clamp(23.75rem, min(calc(100dvh - 13.75rem), 115cqw), 33.75rem)',
  transcriptFontSize: 'clamp(0.75rem, 1.8cqw, 0.8125rem)',
})
const toggle = (ids: readonly string[], id: string) =>
  ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
const recordingLine = (line: {
  id: string
  text: string
  audioText?: string
}) => ({
  id: line.id,
  text: line.audioText ?? line.text,
})
const vocabularyRecording = (
  item: Extract<ReviewedPage, { kind: 'vocabulary' }>['items'][number],
) => ({ id: item.audioId ?? item.id, text: item.audioText ?? item.word })

function firstPageRecording(page?: ReviewedPage) {
  if (page?.kind === 'vocabulary' && page.items[0])
    return vocabularyRecording(page.items[0])
  if (page?.kind === 'grammar' && page.recordedExamples && page.rows[0])
    return {
      id: page.rows[0].audioId ?? page.rows[0].id,
      text: String(page.rows[0].example),
    }
  if (page?.kind === 'dialogue' && page.lines[0])
    return recordingLine(page.lines[0])
  return page?.titleAudio?.[0]
}
function Questions({
  items,
  purpose = 'conversation',
  density = 'regular',
}: {
  items: readonly ReviewedPrompt[]
  purpose?: 'conversation' | 'comprehension' | 'review' | 'response'
  density?: 'regular' | 'compact'
}) {
  return purpose === 'conversation' &&
    items.every((item) => item.cue && item.hint) ? (
    <MaterialQuestions
      items={items.map((item) => ({
        id: item.id,
        question: item.prompt,
        cue: item.cue!,
        hint: item.hint!,
      }))}
    />
  ) : (
    <PromptExercise
      density={density}
      items={items.map((item) => ({
        ...item,
        cue: purpose === 'comprehension' ? undefined : item.cue,
        answer:
          item.answer === 'One possible response' ? undefined : item.answer,
      }))}
    />
  )
}

function Dialogue({ lines, speech, guidance = false }: ReviewedDialogueProps) {
  const [translated, setTranslated] = useState<string[]>([])
  const [revealed, setRevealed] = useState<string[]>([])
  const [level, setLevel] = useState<'cue' | 'hint' | 'full'>('cue')
  return (
    <LearningDialogue
      density="compact"
      guidance={guidance ? { level, onChange: setLevel } : undefined}
      lines={lines.map((line) => ({
        ...line,
        content: line.text,
        avatarUrl: characterPortrait(line.speaker),
        side:
          line.speaker === 'Kim'
            ? 'start'
            : line.speaker === 'Ana'
              ? 'end'
              : line.speaker === lines[0]?.speaker
                ? 'start'
                : 'end',
        audioLabel: guidance ? undefined : `Listen to ${line.speaker}`,
      }))}
      translatedIds={translated}
      onTranslate={
        guidance ? undefined : (id) => setTranslated((ids) => toggle(ids, id))
      }
      playingId={speech.playingId}
      onPlay={
        guidance
          ? undefined
          : (id) => {
              const line = lines.find((x) => x.id === id)
              if (line) speech.speak([recordingLine(line)])
            }
      }
      revealedGapIds={revealed}
      onRevealGap={(id, lineId) => {
        setRevealed((ids) => (ids.includes(id) ? ids : [...ids, id]))
        const line = lines.find((x) => x.id === lineId)
        if (line) speech.speak([recordingLine(line)])
      }}
    />
  )
}

/** Data adapters only: every visible exercise uses the reviewed UI Library. */
function PageContent({
  page,
  speech,
  active,
  recordings,
  activity,
  imageChoiceCounter,
  sharedVideo,
}: ReviewedPageContentProps) {
  const [revealed, setRevealed] = useState<string[]>([])
  const [initial, setInitial] = useState(false)
  const [selected, setSelected] = useState<string>()
  const [helpLevel, setHelpLevel] = useState<RevealGuidanceLevel>('cue')
  if (page.kind === 'prompts' || page.kind === 'questions')
    return <Questions items={page.items} purpose={page.questionPurpose} />
  if (page.kind === 'activity') return activity
  if (page.kind === 'image-choice')
    return (
      <ChoiceExercise
        presentation="warmup"
        counter={imageChoiceCounter}
        question={page.title}
        image={page.image}
        imageBadge={page.imageBadge}
        options={page.options}
        correctIndex={page.correctIndex}
      />
    )
  if (page.kind === 'source') {
    if (page.presentation === 'article')
      return (
        <ExercisePanel
          variant="reading"
          role="article"
          title={page.subject}
          aria-label={page.subject}
        >
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </ExercisePanel>
      )
    return (
      <Common.Surface as="article" aria-label={page.subject}>
        <KeyValueList
          tone="material"
          layout="stacked"
          density="compact"
          items={[
            ...(page.author
              ? [{ id: 'author', label: 'From', value: page.author }]
              : []),
            { id: 'subject', label: 'Subject', value: page.subject },
          ]}
        />
        {page.paragraphs.map((paragraph) => (
          <Common.Paragraph key={paragraph}>{paragraph}</Common.Paragraph>
        ))}
      </Common.Surface>
    )
  }
  if (page.kind === 'vocabulary')
    return (
      <VocabularyGrid
        items={page.items}
        revealLabel="Reveal and listen"
        imageVariant={page.isolated ? 'isolated' : 'scene'}
        imageFit="contain"
        imageAspectRatio={page.imageAspectRatio}
        examplePlacement={page.examplePlacement}
        columns={page.columns}
        surface={page.surface ?? (page.isolated ? 'plain' : 'card')}
        revealOnHover={false}
        revealVariant="tooltip"
        density="regular"
        revealedIds={revealed}
        showInitial={initial}
        controls={{
          onHideLast: hideLastRevealedWord(revealed, setRevealed, speech.stop),
          showInitial: initial,
          onToggleInitial: () => setInitial(!initial),
          onReset: () => {
            setRevealed([])
            setInitial(false)
            speech.stop()
          },
        }}
        onReveal={(id) =>
          setRevealed((ids) => (ids.includes(id) ? ids : [...ids, id]))
        }
        onPlay={(id) => {
          const item = page.items.find((x) => x.id === id)
          if (item) speech.speak([vocabularyRecording(item)])
        }}
      />
    )
  if (page.kind === 'calendar')
    return (
      <Common.Surface>
        <CalendarMonthGrid
          density="compact"
          role="group"
          aria-label={page.title}
        >
          {page.items.map((item) => (
            <CalendarDay
              key={item.id}
              presentation="vocabulary"
              selected={selected === item.id}
              day={item.word}
              openLabel={`Listen to ${item.word}`}
              onOpen={() => {
                setSelected(item.id)
                speech.speak([{ id: item.id, text: item.word }])
              }}
            >
              <Common.Hint hidden={selected !== item.id}>
                {item.example}
              </Common.Hint>
            </CalendarDay>
          ))}
        </CalendarMonthGrid>
      </Common.Surface>
    )
  if (page.kind === 'words')
    return (
      <GrammarTable
        title={page.title}
        captionVisibility="screen-reader"
        columns={{ subject: 'Clue', verb: 'English', example: 'Example' }}
        hiddenAnswers
        revealedIds={revealed}
        rows={page.items.map((x) => ({
          id: x.id,
          subject: x.clue,
          verb: x.word,
          example: x.example,
        }))}
        onReveal={(id) => {
          setRevealed((ids) => (ids.includes(id) ? ids : [...ids, id]))
          const item = page.items.find((x) => x.id === id)
          if (item) speech.speak([{ id, text: item.word }])
        }}
        onPlay={(id) => {
          const item = page.items.find((x) => x.id === id)
          if (item) speech.speak([{ id, text: item.word }])
        }}
      />
    )
  if (page.kind === 'scene-vocabulary')
    return <SceneVocabulary page={page} speech={speech} />
  if (page.kind === 'scene')
    return (
      <Common.Stack>
        {page.context ? (
          <Common.Row>
            <Avatar
              size="sm"
              initials="Ana"
              imageUrl={characterPortrait('Ana')}
            />
            <Common.Hint>{page.context}</Common.Hint>
          </Common.Row>
        ) : null}
        <SceneExplorer
          imageSizing="presentation"
          imageUrl={page.image.src}
          imageAlt={page.image.alt}
          hotspots={page.hotspots}
          connections={page.connections}
          selectedId={selected}
          visitedIds={revealed}
          playingId={
            page.hotspots.find((h) => h.audioId === speech.playingId)?.id
          }
          onSelect={(id) => {
            setSelected(id)
            setRevealed((ids) => (ids.includes(id) ? ids : [...ids, id]))
          }}
          onPlayHotspot={(id) => {
            const h = page.hotspots.find((item) => item.id === id)
            if (h) speech.speak([{ id: h.audioId, text: h.audioText }])
          }}
          labels={{ initial: '', play: 'Listen' }}
        />
      </Common.Stack>
    )
  if (page.kind === 'grammar') {
    const next = page.rows.find((row) => !revealed.includes(row.id))
    const reveal = (id: string) => setRevealed((ids) => [...ids, id])
    return (
      <Common.Stack>
        {page.image && page.examples?.length ? (
          <PictureStrip
            density="compact"
            aria-label={page.image.alt}
            items={page.examples.map((item) => ({
              ...item,
              src: page.image!.src,
            }))}
          />
        ) : null}
        <GrammarTable
          title={page.title}
          captionVisibility="screen-reader"
          layout={page.layout}
          columns={
            page.columns ?? {
              subject: 'Who / When',
              verb: 'Form',
              example: 'Example',
            }
          }
          rows={page.rows}
          hiddenAnswers={page.revealRows}
          revealedIds={revealed}
          onReveal={reveal}
          revealLabel="Reveal example"
          onPlay={
            page.recordedExamples
              ? (id) => {
                  const row = page.rows.find((item) => item.id === id)
                  if (row)
                    speech.speak([
                      { id: row.audioId ?? row.id, text: String(row.example) },
                    ])
                }
              : undefined
          }
        />
        {page.revealRows && (
          <VocabularyControls
            showInitial={false}
            hintDisabled={!next}
            showAll={!next}
            labels={{
              hint: 'Reveal next example',
              showAll: 'Show all examples',
              hideAll: 'Hide all examples',
              hideLast: 'Hide last example',
            }}
            onToggleInitial={() => next && reveal(next.id)}
            onToggleAll={() => {
              speech.stop()
              setRevealed(next ? page.rows.map((row) => row.id) : [])
            }}
            onHideLast={hideLastRevealedWord(
              revealed,
              setRevealed,
              speech.stop,
            )}
          />
        )}
        {page.note ? <Common.Hint>{page.note}</Common.Hint> : null}
      </Common.Stack>
    )
  }
  if (page.kind === 'dialogue')
    return <Dialogue lines={page.lines} speech={speech} />
  if (page.kind === 'listening')
    return (
      <ThemeProvider
        theme={
          page.items.every((item) => item.cue && item.hint)
            ? conversationPhoneTheme
            : phoneTheme
        }
      >
        <VoiceMessageExercise
          contact={{
            name: 'Kim',
            avatarUrl: characterPortrait(page.contact?.name ?? 'Kim'),
            ...page.contact,
            status: 'online',
          }}
          greeting={{
            text: page.greeting ?? 'Hi! I have a message for you.',
            timestamp: page.greetingTimestamp ?? '21:10',
          }}
          attachment={page.image}
          videoAttachment={
            sharedVideo
              ? {
                  ...sharedVideo,
                  sourceLabel: 'YouTube',
                  timestamp: page.greetingTimestamp,
                }
              : undefined
          }
          audio={{
            id: page.audioId ?? 'L.1',
            src: recordings.find(
              (x) =>
                x.id === (page.audioId ?? 'L.1') &&
                x.text === (page.audioText ?? page.message),
            )?.src,
            transcript: page.message,
            timestamp: page.voiceTimestamp ?? '21:11',
          }}
          active={active}
          additionalAudios={page.additionalAudios?.map((part) => ({
            id: part.audioId,
            src: recordings.find(
              (recording) =>
                recording.id === part.audioId &&
                recording.text === (part.audioText ?? part.message),
            )?.src,
            transcript: part.message,
            timestamp: part.timestamp,
          }))}
          questions={[]}
          onAnswer={() => undefined}
          transcriptReveal="third-listen"
          labels={{
            play: `Listen to ${page.contact?.name ?? 'Kim'}`,
            pause: 'Pause',
            loading: 'Loading audio',
            replay: 'Listen again',
            speed: 'Speed',
            transcript: 'Transcript',
            ...voiceMessageTranscriptLabels,
            transcriptHidden: 'The transcript appears on the third listen.',
            audioUnavailable: 'Audio is unavailable.',
            audioError: 'The audio could not play.',
            retry: 'Try again',
            questions: `Questions about ${page.contact?.name ?? 'Kim'}`,
            conversation: 'Conversation',
          }}
          footer={<Questions items={page.items} purpose="comprehension" />}
        />
      </ThemeProvider>
    )
  if (page.kind === 'introductions') {
    const choice =
      page.choices.find((item) => item.id === selected) ?? page.choices[0]
    return (
      <RolePlayExercise
        presentation="instructions"
        situation=""
        steps={[]}
        completedIds={[]}
        onStepToggle={() => undefined}
        tracker={
          choice ? (
            <Common.Surface>
              <Common.Heading>{choice.label}</Common.Heading>
              <KeyValueList
                tone="material"
                items={choice.facts.map((fact, index) => ({
                  ...fact,
                  id: String(index),
                }))}
              />
              <RevealCard
                presentation="prompt"
                revealed={helpLevel === 'full'}
                answer={`${choice.introduction} ${choice.detail}`}
                guidance={{
                  level: helpLevel,
                  hint: choice.hint,
                  onChange: setHelpLevel,
                }}
              >
                Speaking support
              </RevealCard>
            </Common.Surface>
          ) : undefined
        }
      >
        <SceneExplorer
          presentation="labels"
          labelVisibility="always"
          imageSizing="presentation"
          imageUrl={page.image.src}
          imageAlt={page.image.alt}
          hotspots={page.choices.map((item) => ({ ...item, prompt: null }))}
          selectedId={choice?.id}
          visitedIds={choice ? [choice.id] : []}
          onSelect={(id) => {
            setSelected(id)
            setHelpLevel('cue')
          }}
        />
      </RolePlayExercise>
    )
  }
  if (page.kind === 'roleplay')
    return (
      <RolePlayExercise
        presentation="instructions"
        situation=""
        image={page.image}
        steps={page.steps.map((label, i) => ({ id: String(i), label }))}
        completedIds={[]}
        onStepToggle={() => undefined}
        tracker={
          page.lines ? (
            <Dialogue lines={page.lines} speech={speech} guidance />
          ) : page.items ? (
            <Questions items={page.items} purpose={page.questionPurpose} />
          ) : undefined
        }
      />
    )
  if (page.kind === 'homework') return <LessonPracticePlan tasks={page.tasks} />
  return null
}

export function ReviewedLesson({
  code,
  title,
  pages: authoredPages,
  recordings,
  initialPageId,
  learnerName = '',
  notesStorageKey = 'langy-material-notes-' + code,
  activities,
  freeConversationInstruction,
}: ReviewedLessonProps) {
  const materialKey = code.toLowerCase().replace('.', '-')
  const coverId =
    authoredPages[0]?.kind === 'cover' ? authoredPages[0].id : 'cover'
  const mergedQuestionIds = new Set<string>()
  const pages: readonly ReviewedPage[] = authoredPages.flatMap(
    (page, index) => {
      if (page.kind === 'cover' || mergedQuestionIds.has(page.id)) return []
      const next = authoredPages[index + 1]
      if (
        page.kind === 'dialogue' &&
        next?.kind === 'prompts' &&
        next.eyebrow === 'Guided conversation'
      ) {
        mergedQuestionIds.add(next.id)
        return [
          {
            ...page,
            minutes: page.minutes + next.minutes,
            questions: next.items,
          },
        ]
      }
      return [page]
    },
  )
  const [pageId, setPageId] = useLessonPage(
    initialPageId,
    code.toLowerCase().replace('.', '-'),
    withLessonOpeningPageIds(
      pages.map((x) => x.id),
      coverId,
    ),
  )
  const speech = useRecordedAudio(
    recordings,
    firstPageRecording(pages.find((page) => page.id === pageId)),
  )
  const notes = useLessonNotesPopup(notesStorageKey, pageId)
  const activityFor = (id: string) => {
    const activity = activities?.[id]
    return typeof activity === 'function'
      ? activity({ active: pageId === id, speech })
      : activity
  }
  return (
    <Shell.Stage>
      <MaterialSlideDeck
        materialKey={materialKey}
        label={`${code} · ${title}${learnerName ? ' · ' + learnerName : ''}`}
        pageId={pageId}
        onPageChange={(id) => {
          speech.stop()
          setPageId(id)
        }}
        pages={withLessonOpeningPages(
          materialKey,
          pages
            .map((page, index) => {
              const imageChoices =
                page.kind === 'image-choice'
                  ? pages.filter(
                      (item) =>
                        item.kind === 'image-choice' &&
                        item.choiceGroup === page.choiceGroup,
                    )
                  : []
              const imageChoiceCounter = imageChoices.length
                ? `${imageChoices.findIndex((item) => item.id === page.id) + 1}/${imageChoices.length}`
                : undefined
              if (
                page.kind === 'homework' &&
                (getExposureMission(materialKey) ||
                  hasLessonHomework(materialKey))
              )
                return {
                  id: page.id,
                  label:
                    getExposureMission(materialKey)?.title ??
                    'Class complete — your homework',
                  content: (
                    <LessonHomeworkClosing
                      materialKey={materialKey}
                      active={pageId === page.id}
                    />
                  ),
                }
              if (page.kind === 'dialogue' && page.wordBank)
                return {
                  id: page.id,
                  label: page.eyebrow + ' · ' + page.title,
                  content: (
                    <WordBankDialogue
                      page={page}
                      bank={page.wordBank}
                      speech={speech}
                      active={pageId === page.id}
                    />
                  ),
                }
              if (page.kind === 'video')
                return {
                  id: page.id,
                  label: `${page.eyebrow} · ${page.title}`,
                  content: (
                    <MaterialVideoPage
                      content={page}
                      active={pageId === page.id}
                      preload={pages[index - 1]?.id === pageId}
                    />
                  ),
                }
              const lines =
                page.kind === 'dialogue'
                  ? page.lines.map(recordingLine)
                  : page.titleAudio
              const playing = lines?.some((x) => x.id === speech.playingId)
              const pairedReading =
                /^B[12]\./.test(code) &&
                page.kind === 'source' &&
                page.presentation === 'article' &&
                Boolean(page.questions?.length)
              const Page = pairedReading ? ArticleReadingSlide : SlidePage
              return {
                id: page.id,
                label: `${page.eyebrow} · ${page.title}`,
                content: (
                  <Page
                    {...(pairedReading
                      ? { readingActive: pageId === page.id }
                      : {
                          compactReference: {
                            label:
                              page.kind === 'dialogue' ? 'Dialogue' : 'Text',
                            active: pageId === page.id,
                          },
                        })}
                    layout={page.kind === 'homework' ? 'split' : 'stacked'}
                    title={page.title}
                    questions={
                      (page.kind === 'dialogue' || page.kind === 'source') &&
                      page.questions ? (
                        <Questions
                          items={page.questions}
                          purpose="comprehension"
                        />
                      ) : undefined
                    }
                    eyebrow={page.eyebrow}
                    instruction={page.instruction}
                    density={
                      page.kind === 'dialogue' ||
                      (page.kind === 'source' && page.questions)
                        ? 'compact'
                        : 'regular'
                    }
                    columns={
                      page.kind === 'image-choice'
                        ? 1
                        : (page.columns ??
                          (page.kind === 'dialogue' || page.kind === 'questions'
                            ? 1
                            : undefined))
                    }
                    width={
                      page.kind === 'image-choice'
                        ? 'focused'
                        : page.mediaAspectRatio
                          ? { mediaAspectRatio: page.mediaAspectRatio }
                          : (page.kind === 'scene' ||
                                page.kind === 'scene-vocabulary') &&
                              page.image.aspectRatio
                            ? { mediaAspectRatio: page.image.aspectRatio }
                            : page.kind === 'vocabulary' && page.alignHeading
                              ? { vocabularyColumns: page.columns ?? 3 }
                              : page.kind === 'vocabulary' ||
                                  page.kind === 'roleplay' ||
                                  page.kind === 'activity' ||
                                  page.kind === 'listening' ||
                                  page.kind === 'scene' ||
                                  page.kind === 'introductions'
                                ? 'wide'
                                : 'reading'
                    }
                    titleAudio={
                      lines
                        ? {
                            context: page.title,
                            contentKind:
                              page.kind === 'source' ? 'audio' : undefined,
                            status: playing
                              ? speech.paused
                                ? 'paused'
                                : 'playing'
                              : 'idle',
                            disabled:
                              pageId !== page.id || !lines.every(speech.has),
                            onClick: () =>
                              playing
                                ? speech.togglePause()
                                : speech.speak(lines),
                            onRestart: () => speech.speak(lines),
                          }
                        : undefined
                    }
                  >
                    <PageContent
                      page={page}
                      speech={speech}
                      active={pageId === page.id}
                      recordings={recordings}
                      activity={activityFor(page.id)}
                      imageChoiceCounter={imageChoiceCounter}
                      sharedVideo={
                        page.kind === 'listening' && page.videoPageId
                          ? (() => {
                              const target = pages.find(
                                (candidate) =>
                                  candidate.id === page.videoPageId,
                              )
                              return target?.kind === 'video'
                                ? {
                                    title: target.video.title,
                                    imageUrl: `https://i.ytimg.com/vi/${target.video.videoId}/mqdefault.jpg`,
                                    onOpen: () => {
                                      speech.stop()
                                      setPageId(target.id)
                                    },
                                  }
                                : undefined
                            })()
                          : undefined
                      }
                    />
                  </Page>
                ),
              }
            })
            .flatMap((page, index, list) =>
              freeConversationInstruction && index === list.length - 1
                ? [
                    {
                      id: freeConversationPageId,
                      label: 'Free conversation',
                      content: (
                        <FreeConversationPage
                          instruction={freeConversationInstruction}
                        >
                          {activityFor(freeConversationPageId)}
                        </FreeConversationPage>
                      ),
                    },
                    page,
                  ]
                : [page],
            ),
          coverId,
        )}
        overlay={
          <LessonNotes
            storageKey={notesStorageKey}
            open={notes.isOpen}
            popupWindow={notes.popup}
            preview={notes.preview}
            error={notes.error}
            onClose={notes.close}
          />
        }
        actions={
          <LessonNotesTrigger
            ref={(element) => {
              notes.trigger(element)
            }}
            open={notes.isOpen}
            onClick={notes.open}
          />
        }
      />
      {speech.error ? (
        <Shell.AudioError role="status">{speech.error}</Shell.AudioError>
      ) : null}
    </Shell.Stage>
  )
}
