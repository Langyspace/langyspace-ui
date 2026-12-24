import { render, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { FreeConversationPage } from '../../../stories/materials/shared/FreeConversationPage'

const identity = vi.hoisted(() => ({
  learner: undefined as { firstName: string; avatarUrl: string } | undefined,
}))
vi.mock('../../../stories/materials/shared/MaterialLearnerContext', () => ({
  useMaterialLearner: () => identity.learner,
}))

beforeEach(() => {
  identity.learner = undefined
})

it('shows the selected student’s photo and first name in the free conversation call', () => {
  identity.learner = {
    firstName: 'Marina',
    avatarUrl: 'https://example.test/marina.jpg',
  }
  render(<FreeConversationPage />)
  const photo = screen.getByRole('img', { name: 'Marina’s photo' })
  expect(photo).toHaveAttribute('src', 'https://example.test/marina.jpg')
  expect(screen.getByText('Marina')).toBeInTheDocument()
  expect(screen.queryByText('Student')).not.toBeInTheDocument()
})

it('keeps the illustrated student when no student is selected', () => {
  render(<FreeConversationPage />)
  expect(
    screen.getByRole('img', {
      name: 'An illustrated student smiling and responding during the conversation',
    }),
  ).toBeInTheDocument()
  expect(screen.getByText('Student')).toBeInTheDocument()
})
