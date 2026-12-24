import { useState } from 'react'
import type { TouchEvent } from 'react'
import { IconButton } from '../IconButton/IconButton'
import { CompactQuestionView } from './CompactQuestionView'
import { useQuestionView } from './useQuestionView'
import { SlideTitle } from './SlideTitle'
import { SlideAudioAction } from './SlideAudioAction'
import * as Styled from './SlidePage.styles'
import type { SlidePageProps } from './SlidePage.types'

export function SlidePage({
  title,
  titleAudio,
  eyebrow,
  instruction,
  tools,
  questions,
  questionsTitle = 'Questions',
  followUp,
  followUpTitle = 'About you',
  compactReference,
  columnAlignment = 'start',
  lead,
  cover,
  coverPlacement = 'before-heading',
  layout = 'stacked',
  density = 'regular',
  columns,
  width = 'wide',
  tone = 'default',
  children,
  ...props
}: SlidePageProps) {
  const localPanels = useQuestionView(compactReference?.active)
  const [questionStep, setQuestionStep] = useState<0 | 1>(0)
  const [swipeStart, setSwipeStart] = useState<number>()
  const paged = Boolean(questions && followUp)
  const onSwipeEnd = (event: TouchEvent) => {
    const end = event.changedTouches[0]?.clientX
    if (swipeStart === undefined || end === undefined) return
    const distance = end - swipeStart
    if (distance < -40) setQuestionStep(1)
    if (distance > 40) setQuestionStep(0)
    setSwipeStart(undefined)
  }
  const panels = compactReference?.selection ?? localPanels
  const contentColumns = questions ? 2 : columns
  const coverImage = cover ? (
    <Styled.Cover
      src={cover.src}
      alt={cover.alt}
      $afterHeading={coverPlacement === 'after-heading'}
      $split={layout === 'split'}
    />
  ) : null
  const introduction = (
    <>
      {coverPlacement === 'before-heading' ? coverImage : null}
      {lead ? <Styled.Lead>{lead}</Styled.Lead> : null}
      <Styled.Header
        $lead={Boolean(lead)}
        $compact={
          density !== 'regular' || contentColumns === 1 || width === 'focused'
        }
      >
        <Styled.Heading>
          {eyebrow ? (
            <Styled.Eyebrow $tone={tone}>{eyebrow}</Styled.Eyebrow>
          ) : null}
          <Styled.Title>
            {titleAudio && typeof title === 'string' ? (
              <SlideTitle
                title={title}
                action={<SlideAudioAction {...titleAudio} />}
              />
            ) : (
              title
            )}
          </Styled.Title>
          {instruction ? (
            <Styled.Instruction $tone={tone}>{instruction}</Styled.Instruction>
          ) : null}
        </Styled.Heading>
        {tools ? <Styled.Tools>{tools}</Styled.Tools> : null}
      </Styled.Header>
      {coverPlacement === 'after-heading' ? coverImage : null}
    </>
  )
  return (
    <Styled.Root {...props} $tone={tone}>
      <Styled.Content
        $width={questions ? 'expanded' : width}
        $columns={contentColumns}
        $layout={layout}
        $cover={Boolean(cover)}
        data-slide-columns={contentColumns}
      >
        {layout === 'split' ? (
          <div data-slide-introduction="true">{introduction}</div>
        ) : (
          introduction
        )}
        <Styled.Body $columns={contentColumns} data-slide-body="">
          {questions ? (
            <Styled.Conversation
              $alignment={columnAlignment}
              data-guided-conversation="true"
              data-question-view={panels.view}
            >
              <CompactQuestionView
                {...panels}
                reference={compactReference?.label ?? 'Activity'}
              />
              <Styled.ConversationText
                data-reference-panel=""
                data-slide-native-scroll="true"
              >
                {children}
              </Styled.ConversationText>
              <Styled.Questions
                data-question-panel=""
                data-slide-native-scroll="true"
                aria-label={
                  typeof questionsTitle === 'string'
                    ? questionsTitle
                    : undefined
                }
              >
                {paged ? (
                  <>
                    <Styled.QuestionsHeader>
                      <Styled.QuestionsTitle data-section-label>
                        {questionStep === 0 ? questionsTitle : followUpTitle}
                      </Styled.QuestionsTitle>
                      <Styled.QuestionsPager>
                        <IconButton
                          size="sm"
                          variant="subtle"
                          aria-label="Perguntas anteriores"
                          disabled={questionStep === 0}
                          onClick={() => {
                            setQuestionStep(0)
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m15 18-6-6 6-6" />
                          </svg>
                        </IconButton>
                        <Styled.QuestionsStep aria-live="polite">
                          {questionStep + 1}/2
                        </Styled.QuestionsStep>
                        <IconButton
                          size="sm"
                          variant="subtle"
                          aria-label="Próximas perguntas"
                          disabled={questionStep === 1}
                          onClick={() => {
                            setQuestionStep(1)
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </IconButton>
                      </Styled.QuestionsPager>
                    </Styled.QuestionsHeader>
                    <Styled.QuestionsTrack
                      onTouchStart={(event) => {
                        setSwipeStart(event.touches[0]?.clientX)
                      }}
                      onTouchEnd={onSwipeEnd}
                    >
                      <Styled.QuestionsSide
                        $active={questionStep === 0}
                        aria-hidden={questionStep !== 0}
                        inert={questionStep !== 0}
                      >
                        {questions}
                      </Styled.QuestionsSide>
                      <Styled.QuestionsSide
                        $active={questionStep === 1}
                        aria-hidden={questionStep !== 1}
                        inert={questionStep !== 1}
                      >
                        {followUp}
                      </Styled.QuestionsSide>
                    </Styled.QuestionsTrack>
                  </>
                ) : (
                  <>
                    {questionsTitle ? (
                      <Styled.QuestionsTitle
                        data-section-label={
                          questionsTitle === 'Questions' ? true : undefined
                        }
                      >
                        {questionsTitle}
                      </Styled.QuestionsTitle>
                    ) : null}
                    {questions}
                  </>
                )}
              </Styled.Questions>
            </Styled.Conversation>
          ) : (
            <Styled.Exercise data-slide-native-scroll="true">
              {children}
            </Styled.Exercise>
          )}
        </Styled.Body>
      </Styled.Content>
    </Styled.Root>
  )
}
