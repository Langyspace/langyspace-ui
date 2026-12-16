import { useState } from 'react'
import { Button } from '../../../src/components/Button/Button'
import { Checkbox } from '../../../src/components/Checkbox/Checkbox'
import { GrammarTable } from '../../../src/components/InteractiveMaterial/GrammarTable'
import { VideoExercise } from '../../../src/components/InteractiveMaterial/VideoExercise'
import {
  Row,
  Stack,
  Hint,
  Surface,
  Paragraph,
} from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { DevStudyOralPractice } from '../DevStudy131/DevStudy131Exercises'
import { topics, interview } from './conversation'
import { video } from './video'

const expressions = [
  ['decorate the tree', 'decorar a árvore'],
  ['hold the lights', 'segurar o pisca-pisca'],
  ['wear a coat', 'estar de casaco'],
  ['let someone help', 'deixar alguém ajudar'],
  ['one side / the other side', 'um lado / o outro lado'],
  ['messy / neat', 'bagunçado / arrumado'],
  ['turn the tree around', 'girar a árvore'],
  ['prefer', 'preferir'],
] as const

export function Retell({
  active,
  preload,
}: {
  active: boolean
  preload: boolean
}) {
  const [picked, setPicked] = useState<string[]>([])
  const [translation, setTranslation] = useState<string>()
  return (
    <SlidePage
      density="compact"
      eyebrow="03 · Tell it again"
      title="Can you explain the joke?"
      instruction="Watch again. Choose four expressions and tell the story. Tap a phrase for its meaning."
      questionsTitle={
        <span aria-live="polite">Expressions · {picked.length}/4</span>
      }
      questions={
        <Surface>
          {expressions.map(([en, pt]) => {
            const chosen = picked.includes(en)
            return (
              <Row key={en}>
                <Checkbox
                  aria-label={'Choose ' + en}
                  checked={chosen}
                  disabled={!chosen && picked.length === 4}
                  onChange={() =>
                    setPicked((old) =>
                      chosen ? old.filter((item) => item !== en) : [...old, en],
                    )
                  }
                />
                <Button
                  size="sm"
                  variant="text"
                  aria-expanded={translation === en}
                  onClick={() =>
                    setTranslation(translation === en ? undefined : en)
                  }
                >
                  {en}
                </Button>
                {translation === en && <Hint lang="pt-BR">{pt}</Hint>}
              </Row>
            )
          })}
        </Surface>
      }
    >
      <Stack>
        <VideoExercise
          title={null}
          aria-label="Video"
          youtube={video}
          active={active}
          preload={preload}
          presentation="inline"
          playbackControls="replay-only"
          labels={{ replay: 'Recomeçar' }}
        />
        <Surface>
          <Paragraph>
            <strong>First</strong> · The friends are …
          </Paragraph>
          <Paragraph>
            <strong>Then</strong> · Ross is surprised because …
          </Paragraph>
          <Paragraph>
            <strong>At the end</strong> · Monica is …
          </Paragraph>
        </Surface>
        <Paragraph>Which side does Monica prefer? How do you know?</Paragraph>
      </Stack>
    </SlidePage>
  )
}

export function PersonalPractice() {
  const [index, setIndex] = useState(0)
  const topic = topics[index]!
  return (
    <SlidePage
      width="conversation"
      density="compact"
      eyebrow="04 · Your turn"
      title="What about you?"
      instruction="Choose a topic. Compare now with your usual routine and give one extra detail."
    >
      <Stack>
        <Row role="group" aria-label="Choose a topic">
          {topics.map(({ label }, i) => (
            <Button
              key={label}
              size="sm"
              variant={index === i ? 'brand' : 'secondary'}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {label}
            </Button>
          ))}
        </Row>
        <DevStudyOralPractice
          key={topic.label}
          turns={topic.turns.map(([question, cue, hint, model], i) => ({
            id: topic.label + i,
            question,
            cue,
            hint,
            model,
          }))}
        />
      </Stack>
    </SlidePage>
  )
}

export function SwitchRoles() {
  return (
    <SlidePage
      width="conversation"
      density="compact"
      eyebrow="04 · Your turn"
      title="Switch roles"
      instruction="Ask your teacher about clothes, decorations, friends or TV. Listen and ask one more question."
    >
      <DevStudyOralPractice turns={interview} />
    </SlidePage>
  )
}

const comparisons = [
  [
    'Use',
    'An action now or a temporary situation',
    'Routines, facts and preferences',
  ],
  ['Clues', 'now · right now · this week', 'usually · often · every year'],
  [
    'Positive',
    'Subject + am/is/are + verb-ing',
    'Subject + verb (he/she/it usually adds -s)',
  ],
  ['Example', 'She’s wearing red today.', 'She usually wears black.'],
  [
    'Question',
    'Am/Is/Are + subject + verb-ing?',
    'Do/Does + subject + base verb?',
  ],
  ['Ask', 'Is she wearing red today?', 'Does she usually wear red?'],
  ['Negative', 'She isn’t wearing red.', 'She doesn’t wear red.'],
] as const

export function QuickGuide() {
  const [translated, setTranslated] = useState(false)
  return (
    <SlidePage
      columns={2}
      density="compact"
      eyebrow="Grammar"
      title="Right now or usually?"
      instruction="Is it happening now, or is it a habit or a preference?"
    >
      <Stack>
        <GrammarTable
          title="Present continuous and present simple"
          captionVisibility="screen-reader"
          columns={{
            subject: 'Quick guide',
            verb: 'Present continuous',
            example: 'Present simple',
          }}
          rows={comparisons.map(([subject, verb, example]) => ({
            id: subject,
            subject,
            verb,
            example,
          }))}
        />
        <Paragraph>
          After <strong>does</strong> or <strong>doesn’t</strong>, use the base
          verb. Does she <strong>wear</strong> red? She doesn’t{' '}
          <strong>wear</strong> red.
        </Paragraph>
        <Paragraph>
          For preferences, use the present simple. I <strong>like</strong>{' '}
          colorful lights. She <strong>prefers</strong> white lights.
        </Paragraph>
        <Row>
          <Button
            size="sm"
            variant="secondary"
            aria-expanded={translated}
            onClick={() => setTranslated(!translated)}
          >
            {translated ? 'Hide Portuguese' : 'Em português'}
          </Button>
        </Row>
        {translated && (
          <Surface lang="pt-BR">
            Use o present continuous para ações em andamento ou situações
            temporárias. Use o present simple para hábitos, fatos e
            preferências. Depois de does ou doesn’t, o verbo fica sem o -s.
          </Surface>
        )}
      </Stack>
    </SlidePage>
  )
}
