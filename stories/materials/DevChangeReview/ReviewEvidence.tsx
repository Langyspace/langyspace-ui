import type { ReactNode } from 'react'
import { ThemeProvider } from 'styled-components'
import { theme } from '../../../src/foundations/theme/theme'
import { Button } from '../../../src/components/Button/Button'
import { Avatar } from '../../../src/components/Avatar/Avatar'
import { StatusChip } from '../../../src/components/StatusChip/StatusChip'
import { KeyValueList } from '../../../src/components/Details/KeyValueList'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import * as M from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { portraits } from './practice'

const moments = [
  {
    person: 'Owen',
    before: 'Draft',
    after: 'Review requested',
    detail: 'signup-form → main',
    tone: 'info',
  },
  {
    person: 'Owen',
    before: 'Old form',
    after: 'New form',
    detail: '“Let me show you what changed”',
    tone: 'brand',
  },
  {
    person: 'Priya',
    before: 'Paris → 8 results',
    after: '“   ” → ?',
    detail: 'Search places',
    tone: 'warning',
  },
  {
    person: 'Priya',
    before: 'Valid email ✓',
    after: 'Empty email ?',
    detail: 'Signup checks · 1 of 2 tested',
    tone: 'info',
  },
  {
    person: 'Owen',
    before: 'Help link ↗',
    after: '404 · Not found',
    detail: '“Please fix this link before we merge”',
    tone: 'danger',
  },
  {
    person: 'Owen',
    before: 'Help link ↗',
    after: 'Help center ✓',
    detail: 'Comment resolved · Ready to merge',
    tone: 'success',
  },
] as const

export function ReviewMoment({ index }: { index: number }) {
  const { person, before, after, detail, tone } = moments[index]!
  return (
    <ThemeProvider theme={theme}>
      <M.Surface data-review-illustration={index}>
        <M.Row $justify="center">
          <StatusChip>{before}</StatusChip>
          <span aria-hidden="true">→</span>
          <StatusChip tone={tone}>{after}</StatusChip>
        </M.Row>
        <M.Row $justify="center">
          <Avatar
            size="xs"
            imageUrl={portraits[person]}
            initials={person.slice(0, 1)}
          />
          <M.Paragraph>{detail}</M.Paragraph>
        </M.Row>
      </M.Surface>
    </ThemeProvider>
  )
}

export function SignupEvidence({
  stage,
}: {
  stage: 'original' | 'comparison'
}) {
  return (
    <ThemeProvider theme={theme}>
      {stage === 'original' ? (
        <M.Stack>
          <M.Heading>Create your account</M.Heading>
          <KeyValueList
            density="compact"
            items={[
              { id: 'email', label: 'Email', value: 'customer@example.com' },
            ]}
          />
          <M.Row>
            <StatusChip tone="brand">Create account</StatusChip>
            <small>Sending request…</small>
          </M.Row>
          <M.Paragraph>
            “I clicked twice. Did I just sign up twice?”
          </M.Paragraph>
        </M.Stack>
      ) : (
        <M.Columns>
          <M.Surface>
            <StatusChip tone="success">Successful response</StatusChip>
            <M.Heading>Welcome!</M.Heading>
            <M.Paragraph>Your account is ready</M.Paragraph>
          </M.Surface>
          <M.Surface>
            <StatusChip tone="danger">Failed response</StatusChip>
            <M.Heading>Please try again</M.Heading>
            <Button variant="secondary" size="sm" disabled>
              Create account
            </Button>
          </M.Surface>
        </M.Columns>
      )}
    </ThemeProvider>
  )
}

export function HelperEvidence() {
  return (
    <ThemeProvider theme={theme}>
      <M.Stack>
        <M.Heading data-card-helper>
          Make the empty-email check easier to read
        </M.Heading>
        <KeyValueList
          density="compact"
          items={[
            {
              id: 'before',
              label: 'Before',
              value: <code>if (!email.trim())</code>,
            },
            {
              id: 'after',
              label: 'After',
              value: <code>if (isBlank(email))</code>,
            },
          ]}
        />
        <M.Row>
          <StatusChip>Used in one place</StatusChip>
          <M.Paragraph>Spaces only → Enter your email</M.Paragraph>
        </M.Row>
      </M.Stack>
    </ThemeProvider>
  )
}

export function ReviewMonitor({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) {
  return (
    <ThemeProvider theme={theme}>
      <ExercisePanel variant="monitor" title={title} screenAspectRatio={4 / 3}>
        {children}
      </ExercisePanel>
    </ThemeProvider>
  )
}

export function ReviewRequests() {
  return (
    <ReviewMonitor title="Owen · Prevent duplicate signups">
      <M.Stack>
        <StatusChip tone="danger">Failed response</StatusChip>
        <M.Heading>Please try again</M.Heading>
        <div>
          <Button variant="secondary" size="sm" disabled>
            Create account
          </Button>
        </div>
        <KeyValueList
          density="compact"
          layout="stacked"
          items={[
            {
              id: 'name',
              label: 'Naming suggestion',
              value: <code>saving → isSubmitting</code>,
            },
            {
              id: 'qa',
              label: 'Priya · QA',
              value:
                'One check before lunch. Send the steps and expected result by 11:30',
            },
          ]}
        />
      </M.Stack>
    </ReviewMonitor>
  )
}

export function TestResults() {
  return (
    <ReviewMonitor title="Prevent duplicate signups · Test results">
      <M.Stack>
        <M.Surface>
          <M.Row>
            <StatusChip tone="success">Passed</StatusChip>
            <strong>Two quick clicks</strong>
          </M.Row>
          <M.Paragraph>Slow connection → One signup request sent</M.Paragraph>
        </M.Surface>
        <M.Surface>
          <M.Row>
            <StatusChip tone="success">Passed</StatusChip>
            <strong>First request fails</strong>
          </M.Row>
          <M.Paragraph>
            Button available → Retry succeeds → Welcome!
          </M.Paragraph>
        </M.Surface>
      </M.Stack>
    </ReviewMonitor>
  )
}
