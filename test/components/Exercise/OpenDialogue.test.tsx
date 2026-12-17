import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { LearningDialogue } from '../../../src/components/Exercise/LearningDialogue'
import { MaterialPersonalDialogue } from '../../../stories/materials/shared/MaterialPersonalDialogue'
import conversation from '../../../stories/materials/A101/A101.personal-conversations.json'
import type { MaterialPersonalDialogueTurn } from '../../../stories/materials/shared/MaterialPersonalDialogue.types'

const identities = vi.hoisted(() => ({
  teacher: {
    name: 'Adriana',
    avatarUrl: 'https://example.test/teacher.jpg',
    identified: true,
  },
  learner: {
    firstName: 'Maria',
    avatarUrl: 'https://example.test/learner.jpg',
  },
}))
vi.mock('../../../stories/materials/shared/MaterialTeacherContext', () => ({
  useMaterialTeacher: () => identities.teacher,
}))
vi.mock('../../../stories/materials/shared/MaterialLearnerContext', () => ({
  useMaterialLearner: () => identities.learner,
}))

function OpenExample({ translate = false }: { translate?: boolean }) {
  const [translatedIds, setTranslatedIds] = useState<string[]>([])
  const [gapValues, setGaps] = useState<Record<string, string>>({})
  return (
    <LearningDialogue
      lines={[
        {
          id: 'line',
          speaker: 'You',
          side: 'end',
          content: 'I’m from …',
          translation: 'Eu sou de …',
          parts: [
            'I’m from ',
            { kind: 'open', id: 'country', label: 'Country' },
            '!',
            { id: 'fixed', answer: 'Brazil' },
          ],
        },
      ]}
      gapValues={gapValues}
      translatedIds={translatedIds}
      onTranslate={translate ? (id) => setTranslatedIds([id]) : undefined}
      onGapChange={(id, value) => setGaps((old) => ({ ...old, [id]: value }))}
    />
  )
}
it('accepts arbitrary personal answers and keeps fixed reveal gaps as a separate interaction', () => {
  render(<OpenExample />)
  const input = screen.getByRole('textbox', { name: 'You: Country' })
  for (const value of [
    'Brazil',
    'the United States',
    'São Paulo',
    'somewhere else',
  ]) {
    fireEvent.change(input, { target: { value } })
    expect(input).toHaveValue(value)
    expect(input).not.toHaveAttribute('aria-invalid')
  }
  expect(
    screen.getByRole('button', { name: 'Reveal answer 4' }),
  ).toHaveAttribute('aria-expanded', 'false')
  expect(screen.queryByRole('status')).toBeNull()
  expect(screen.queryByRole('audio')).toBeNull()
})
it('lets the learner type in a translated line and open its translation separately', async () => {
  const user = userEvent.setup()
  render(<OpenExample translate />)
  const translation = screen.getByRole('button', {
    name: 'Translation for You, line 1',
  })
  const input = screen.getByRole('textbox', { name: 'You: Country' })
  expect(input.closest('button, [role="button"]')).toBeNull()
  await user.tab()
  expect(translation).toHaveFocus()
  await user.tab()
  expect(input).toHaveFocus()
  await user.keyboard('Brazil and Japan{Enter}')
  expect(input).toHaveValue('Brazil and Japan')
  expect(translation).toHaveAttribute('aria-expanded', 'false')
  await user.tab({ shift: true })
  expect(translation).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(translation).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByText('Eu sou de …')).toBeVisible()
  expect(input).toHaveValue('Brazil and Japan')
})

it('binds both participant identities, preserves independent gaps and clears answers on participant replacement', () => {
  const lines = conversation.someone as readonly MaterialPersonalDialogueTurn[]
  const view = render(<MaterialPersonalDialogue lines={lines} />)
  expect(screen.getAllByText('Adriana')).toHaveLength(4)
  expect(screen.getAllByText('Maria')).toHaveLength(3)
  expect(view.container.querySelector('img')).toHaveAttribute(
    'src',
    identities.teacher.avatarUrl,
  )
  expect(
    screen.queryByRole('textbox', { name: 'Adriana: Greeting' }),
  ).toBeNull()
  expect(screen.getAllByRole('textbox')).toHaveLength(3)
  fireEvent.change(
    screen.getByRole('textbox', { name: 'Maria: Friend’s country' }),
    {
      target: { value: 'Brazil' },
    },
  )
  expect(
    screen.getByRole('textbox', { name: 'Maria: Friend’s country' }),
  ).toHaveValue('Brazil')
  identities.learner = {
    firstName: 'Bia',
    avatarUrl: 'https://example.test/bia.jpg',
  }
  view.rerender(<MaterialPersonalDialogue lines={lines} />)
  expect(
    screen.getByRole('textbox', { name: 'Bia: Friend’s country' }),
  ).toHaveValue('')
  expect(view.container.querySelector('audio')).toBeNull()
})
