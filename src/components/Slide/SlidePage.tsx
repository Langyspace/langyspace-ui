import { CompactQuestionView } from './CompactQuestionView'
import { useQuestionView } from './useQuestionView'
import { SlideTitle } from './SlideTitle'
import { SlideAudioAction } from './SlideAudioAction'
import * as Styled from './SlidePage.styles'
import type {
  SlidePageConversationProps,
  SlidePageHeadingProps,
  SlidePageProps,
} from './SlidePage.types'

function PageHeading({
  eyebrow,
  instruction,
  title,
  titleAudio,
  tone,
}: SlidePageHeadingProps) {
  return (
    <Styled.Heading>
      {eyebrow ? <Styled.Eyebrow $tone={tone}>{eyebrow}</Styled.Eyebrow> : null}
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
  )
}

/** The dialogue beside its questions; a narrow page shows one of them at a time. */
function PageConversation({
  children,
  columnAlignment,
  panels,
  questions,
  questionsTitle,
  reference,
}: SlidePageConversationProps) {
  return (
    <Styled.Conversation
      $alignment={columnAlignment}
      data-guided-conversation="true"
      data-question-view={panels.view}
    >
      <CompactQuestionView {...panels} reference={reference} />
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
          typeof questionsTitle === 'string' ? questionsTitle : undefined
        }
      >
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
      </Styled.Questions>
    </Styled.Conversation>
  )
}

export function SlidePage({
  title,
  titleAudio,
  eyebrow,
  instruction,
  tools,
  questions,
  questionsTitle = 'Questions',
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
        <PageHeading
          eyebrow={eyebrow}
          instruction={instruction}
          title={title}
          titleAudio={titleAudio}
          tone={tone}
        />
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
            <PageConversation
              columnAlignment={columnAlignment}
              panels={panels}
              questions={questions}
              questionsTitle={questionsTitle}
              reference={compactReference?.label ?? 'Activity'}
            >
              {children}
            </PageConversation>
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
