import styled from 'styled-components'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { SegmentedControl } from '../../../src/components/SegmentedControl/SegmentedControl'
import { DevStudyOralPractice } from '../DevStudy131/DevStudy131Exercises'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { useState } from 'react'
import data from './content.json'

const Paper = styled.div`
  display: grid;
  gap: clamp(0.4rem, 1.3vh, 0.85rem);
  width: 100%;
  color: #26324a;
  text-align: start;
  padding: clamp(0.55rem, 1.3vw, 1rem);
  box-sizing: border-box;
  background: #f7f4ef;
  border-radius: 0.75rem;
`
const Entry = styled.div`
  display: grid;
  gap: 0.2rem;
  padding: 0.5em 0.65em;
  background: #fff;
  border-inline-start: 3px solid #a28ab6;
  border-radius: 0.3rem;
  font-size: clamp(0.9rem, 1.45vw, 1.16rem);
  line-height: 1.26;
  & strong {
    font-size: 0.8em;
    color: #61536b;
  }
`
const Ticket = styled.div`
  display: grid;
  gap: 0.5em;
  background: #fff9f1;
  border: 1px solid #e9c8a1;
  padding: 0.6em 0.8em;
  border-radius: 0.55rem;
  color: #402d23;
  & b {
    font-size: 0.8rem;
    color: #854321;
  }
`
const Pair = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`
export const OptionRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 0.5em;
`

type OralTurn = {
  id: string
  question: string
  cue: string
  hint: string
  model: string
}
const turn = (
  id: string,
  question: string,
  cue: string,
  hint: string,
  model: string,
): OralTurn => ({ id, question, cue, hint, model })

export function WorkSamples() {
  const [sample, setSample] = useState('signup')
  const signup = sample === 'signup'
  const turns = [
    turn(
      'claim',
      'Which card shows something you did yourself?',
      'Choose the work you can explain',
      'My part was …',
      signup
        ? 'I spotted a missing retry test and asked Owen about it'
        : 'I worked with Ruby to reproduce the issue on the reset form',
    ),
    turn(
      'proof',
      'What does the card actually prove?',
      'Separate your own part from your teammate’s result',
      'The record shows …',
      signup
        ? 'I asked the question. Owen added the test and it passed'
        : 'We reproduced the issue. Niamh checked that the fix worked in Safari',
    ),
  ]
  return (
    <SlidePage
      eyebrow="Your work"
      {...data.pages[3]!}
      questionsTitle={null}
      questions={<DevStudyOralPractice key={sample} turns={turns} />}
      density="compact"
    >
      <Pair>
        {[
          [
            'Reset form',
            'You',
            'Reproduced the issue with Ruby',
            'Niamh',
            'iPhone / Safari retest passed',
          ],
          [
            'Signup review',
            'You',
            'Could we test a failed request followed by a retry?',
            'Owen',
            'Test added and passed',
          ],
        ].map(([title, first, one, second, two]) => (
          <ExercisePanel key={title} title={title}>
            <Paper>
              <Entry>
                <strong>{first}</strong>
                {one}
              </Entry>
              <Entry>
                <strong>{second}</strong>
                {two}
              </Entry>
            </Paper>
          </ExercisePanel>
        ))}
      </Pair>
      <OptionRow>
        <SegmentedControl
          aria-label="Choose a work sample"
          value={sample}
          onValueChange={setSample}
          options={[
            { value: 'reset', label: 'Reset form' },
            { value: 'signup', label: 'Signup review' },
          ]}
        />
      </OptionRow>
    </SlidePage>
  )
}

const SceneStack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
`

const ScenePanel = styled.div`
  grid-area: 1 / 1;
  align-self: start;
  min-width: 0;
  &[inert] {
    visibility: hidden;
  }
`

type FeedbackKind = 'performance' | 'manager' | 'next'

function feedbackScene(kind: FeedbackKind, path: string) {
  const alternate = path === '1'
  const index = kind === 'performance' ? 6 : kind === 'manager' ? 7 : 8
  let record, turns: OralTurn[], options: string[]
  if (kind === 'performance') {
    options = ['Ask for an example', 'I have an example']
    record = (
      <ExercisePanel title="Last Tuesday · Billing ticket">
        <Paper>
          <Entry>
            <strong>09:15</strong>Ticket assigned to you
          </Entry>
          <Entry>
            <strong>11:45</strong>First update to support · testing complete
          </Entry>
        </Paper>
      </ExercisePanel>
    )
    turns = [
      turn(
        'feedback',
        'Your bug reports are clear. I’d like support to hear from you a little sooner. How does that sound?',
        'React to Kim’s feedback',
        'Ask what support needed',
        'I usually wait for QA. Was there a point when an earlier update would’ve helped?',
      ),
      turn(
        'evidence',
        alternate
          ? 'That would’ve helped. What would you leave out until QA got back to you?'
          : 'Support needed to tell the customer who was looking into it. What could they have said at nine fifteen?',
        'Use the ticket to explain what was known',
        'At nine fifteen, we knew …',
        'They could have said I was handling it. I didn’t have a test result yet',
      ),
      turn(
        'update',
        'What would be a realistic update to send on your next shift?',
        'Agree on an update you could actually send',
        'I’ll confirm … before …',
        'I’ll confirm who’s working on it first and send the test result once QA checks it',
      ),
    ]
  } else if (kind === 'manager') {
    options = ['Hard to prioritise', 'Clear priority']
    record = (
      <ExercisePanel title="Support board · 09:30 stand-up">
        <Paper>
          <Ticket>
            <b>Urgent · 09:30</b>Customer can’t sign in
          </Ticket>
          <Ticket>
            <b>Urgent · 09:30</b>Demo starts in an hour
          </Ticket>
        </Paper>
      </ExercisePanel>
    )
    turns = [
      turn(
        'choice',
        'These both came in during stand-up. What was it like deciding where to start?',
        'Describe your decision',
        'When both tickets came in …',
        alternate
          ? 'I dealt with the login first because a customer was already blocked'
          : 'I kept switching between them because both were marked urgent',
      ),
      turn(
        'change',
        alternate
          ? 'What helped you decide? How could we make that clear to the rest of the team?'
          : 'What would you like me to do next time?',
        'Make one concrete request',
        'Could we …?',
        alternate
          ? 'Could we put the customer impact at the top of each ticket?'
          : 'Could we name one person who can confirm which ticket comes first?',
      ),
      turn(
        'backup',
        alternate
          ? 'What could we put on the board so everyone sees your reasoning?'
          : 'If I’m in a meeting, who else could confirm the priority?',
        'Suggest a workable team decision',
        'We could ask … or add …',
        alternate
          ? 'We could add a one-line reason to the first ticket'
          : 'We could ask the on-call lead and put the order on the board',
      ),
    ]
  } else {
    options = ['Ready to lead', 'Observe first', 'Renegotiate']
    record = (
      <ExercisePanel title="My one-on-one notebook">
        <Paper>
          <Entry>
            <strong>My next step</strong>Review · support shift · another goal
          </Entry>
          <Entry>
            <strong>Support</strong>Pairing · observation · feedback
          </Entry>
          <Entry>
            <strong>Check-in</strong>Next week · in two weeks · after the
            release
          </Entry>
        </Paper>
      </ExercisePanel>
    )
    turns = [
      turn(
        'goal',
        alternate
          ? 'What would you like to observe or practise first?'
          : 'What would you like to take on next?',
        'Choose your own next step',
        'I’d like to …',
        alternate
          ? 'I’d like to shadow one more review before I lead one'
          : 'I’d like to lead our next signup review',
      ),
      turn(
        'help',
        'What support would make that realistic?',
        'Ask Kim for specific support',
        'Could you …?',
        alternate
          ? 'Could you pair me with Priya so I can see how she gives feedback?'
          : 'Could you sit in on the review and give me feedback afterwards?',
      ),
      turn(
        'date',
        'When should we check in?',
        'Agree on a time and confirm your plan',
        'Let’s check in …',
        'Let’s check in two weeks from today to talk about how it went',
      ),
    ]
  }
  if (kind === 'next' && path === '2') {
    turns = [
      turn(
        'priority',
        'Which part of your plan matters most to you?',
        'Explain what you want to learn',
        'The part I really need is …',
        'I need practice leading a review while someone is there to give me feedback',
      ),
      turn(
        'constraint',
        'Your first choice of support is unavailable that week. What else would work?',
        'Negotiate a realistic alternative',
        'In that case, could we …?',
        'Could I pair with Owen instead and ask Priya to read my notes afterwards?',
      ),
      turn(
        'confirm',
        'What have we agreed, and when should we check back?',
        'Confirm the new plan or correct a detail',
        'So I’ll … and we’ll …',
        'I’ll lead the review with Owen on Thursday. Let’s check back the Monday after',
      ),
    ]
  }
  return { index, options, record, turns }
}

export function FeedbackPractice({ kind }: { kind: FeedbackKind }) {
  const [path, setPath] = useState('0')
  const { index, options, record, turns } = feedbackScene(kind, '0')
  const scenes = options.map((_, option) =>
    option === 0 ? turns : feedbackScene(kind, String(option)).turns,
  )
  return (
    <SlidePage
      eyebrow="Your one-on-one"
      {...data.pages[index]!}
      density="compact"
      questionsTitle={null}
      questions={
        <SceneStack>
          {scenes.map((scene, index) => {
            const active = path === String(index)
            return (
              <ScenePanel
                key={options[index]}
                inert={!active}
                aria-hidden={!active}
              >
                <DevStudyOralPractice
                  key={active ? 'active' : 'inactive'}
                  turns={scene}
                  reserveSupport
                />
              </ScenePanel>
            )
          })}
        </SceneStack>
      }
    >
      {record}
      <OptionRow>
        <SegmentedControl
          aria-label="Choose a conversation path"
          options={options.map((label, i) => ({ label, value: String(i) }))}
          value={path}
          onValueChange={setPath}
        />
      </OptionRow>
    </SlidePage>
  )
}
