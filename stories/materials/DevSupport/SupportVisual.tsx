import type { ReactNode } from 'react'
import { ThemeProvider } from 'styled-components'
import { theme } from '../../../src/foundations/theme/theme'
import { MobileFrame } from '../../../src/components/Device/MobileFrame'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { TaskBoard } from '../../../src/components/TaskBoard/TaskBoard'
import niamh from '../Practice/assets/characters/niamh-murphy.webp'
import ruby from '../Practice/assets/characters/ruby-bennett.webp'
import * as S from './SupportVisual.styles'

export const portraits = { Ruby: ruby, Niamh: niamh }
export const supportTickets = [
  {
    id: '241',
    platform: 'Mobile',
    report: 'I can’t send the reset link on my phone. I’m locked out',
  },
  {
    id: '242',
    platform: 'Mobile',
    report:
      'I entered my email on my phone, but I still can’t reset my password',
  },
  {
    id: '243',
    platform: 'Desktop',
    report: 'The heading on my dashboard is off-centre. The page still works',
  },
]

function Keyboard() {
  return (
    <S.Keys aria-label="On-screen keyboard">
      {['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row) => (
        <span key={row} aria-hidden="true">
          {row.split('').map((letter) => (
            <i key={letter}>{letter}</i>
          ))}
        </span>
      ))}
    </S.Keys>
  )
}

export type FormState = 'ready' | 'blocked' | 'reachable' | 'sent'

export function ResetForm({ state }: { state: FormState }) {
  return (
    <S.App aria-label="Customer portal reset form">
      <S.Detail>Customer portal</S.Detail>
      <strong>
        {state === 'sent' ? 'Check your email' : 'Reset your password'}
      </strong>
      {state === 'sent' ? (
        <S.Detail $tone="success">
          A reset link has been requested for dana@example.com
        </S.Detail>
      ) : (
        <>
          <span>Email address</span>
          <S.FormField>
            {state === 'ready' ? 'Your email' : 'dana@example.com'}
          </S.FormField>
          {state !== 'blocked' && <S.Send>Send link</S.Send>}
          {state !== 'ready' && <Keyboard />}
        </>
      )}
    </S.App>
  )
}

export function PortalPhone({
  state,
  title,
}: {
  state: FormState
  title: string
}) {
  return (
    <ThemeProvider theme={theme}>
      <MobileFrame title={title}>
        <ResetForm state={state} />
      </MobileFrame>
    </ThemeProvider>
  )
}

function Monitor({ title, children }: { title: string; children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <ExercisePanel variant="monitor" title={title} screenAspectRatio={4 / 3}>
        {children}
      </ExercisePanel>
    </ThemeProvider>
  )
}

export function TicketQueue() {
  return (
    <Monitor title="Support inbox">
      <S.App>
        {supportTickets.map((ticket) => (
          <S.Ticket key={ticket.id}>
            <strong>
              #{ticket.id} · {ticket.platform}
            </strong>
            <S.Detail>{ticket.report}</S.Detail>
          </S.Ticket>
        ))}
      </S.App>
    </Monitor>
  )
}

export function ShiftBoard() {
  return (
    <Monitor title="End of shift">
      <TaskBoard
        aria-label="Support tickets and owners"
        columns={[
          {
            id: 'released',
            title: 'Released',
            cards: [
              {
                id: '241',
                title: '#241 · Reset link requested on iPhone Safari',
                assignee: { name: 'Ruby', imageUrl: ruby },
              },
            ],
          },
          {
            id: 'waiting',
            title: 'Waiting',
            cards: [
              {
                id: '242',
                title: '#242 · Waiting for the second customer',
                assignee: { name: 'Niamh', imageUrl: niamh },
              },
            ],
          },
          {
            id: 'open',
            title: 'Open',
            cards: [
              {
                id: '243',
                title: '#243 · Heading off-centre on desktop',
                assignee: { name: 'Next shift' },
              },
            ],
          },
        ]}
      />
    </Monitor>
  )
}
