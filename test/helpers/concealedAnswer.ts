import { screen } from '@testing-library/react'
import { expect } from 'vitest'

/**
 * Reveal tables keep the answer mounted so the row never changes size. Until it is
 * revealed the text must be invisible, inert and outside the accessibility tree.
 */
export function expectConcealedAnswer(text: string) {
  const answer = screen.getByText(text)
  const holder = answer.closest('[inert]')
  expect(holder, text).not.toBeNull()
  expect(holder, text).toHaveAttribute('aria-hidden', 'true')
  expect(answer, text).not.toBeVisible()
}

export function expectRevealedAnswer(text: string) {
  const answer = screen.getByText(text)
  expect(answer.closest('[inert], [aria-hidden="true"]'), text).toBeNull()
  expect(answer, text).toBeVisible()
}
