import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import a101 from '../../../stories/materials/A101/A101.review.json'

const items = [
  {
    id: 'kim',
    prompt: 'Where is Kim from?',
    hint: 'Look at the greeting',
    answer: 'She’s from Korea',
  },
  {
    id: 'ana',
    prompt: 'How does Ana feel?',
    hint: 'Look for two feelings',
    answer: 'She’s good and hungry',
  },
  {
    id: 'personal',
    prompt: 'What can you say about yourself?',
    cue: 'Use a name, a country and a feeling',
  },
]

it('renders its semantic list and native controls on the server without a browser', () => {
  const html = renderToString(<QuestionList items={items} />)
  expect(html).toContain('lsui-sc-question-list')
  expect(html).toContain('<ol')
  expect(html).toContain('Show hint: Where is Kim from?')
  expect(html).toContain('aria-hidden="true"')
})

it('places each hint control in its own card and keeps every prompt visible', () => {
  render(
    <SlidePage title="Meet Ana" questions={<QuestionList items={items} />}>
      <p>Dialogue</p>
    </SlidePage>,
  )
  const questions = screen.getByRole('complementary', { name: 'Questions' })
  const cards = within(questions).getAllByRole('listitem')
  expect(cards).toHaveLength(3)
  for (const [index, item] of items.entries()) {
    const card = within(cards[index]!)
    expect(card.getByText(item.prompt)).toBeVisible()
    const hint = card.queryByRole('button', {
      name: `Show hint: ${item.prompt}`,
    })
    if (item.hint) {
      expect(hint).toBeVisible()
      expect(
        document.getElementById(hint!.getAttribute('aria-controls')!),
      ).toHaveTextContent(item.hint)
    } else {
      expect(hint).toBeNull()
    }
  }
  expect(screen.queryByRole('button', { name: items[2]!.prompt })).toBeNull()
})

it('opens one answer at a time by keyboard and keeps the closed answer inert', async () => {
  const user = userEvent.setup()
  render(<QuestionList items={items} />)
  const first = screen.getByRole('button', { name: items[0]!.prompt })
  const second = screen.getByRole('button', { name: items[1]!.prompt })
  first.focus()
  await user.keyboard('{Enter}')
  expect(first).toHaveAttribute('aria-expanded', 'true')
  const answer = screen.getByText(items[0]!.answer!).closest('[aria-hidden]')
  expect(answer).not.toHaveAttribute('inert')
  await user.tab()
  expect(
    screen.getByRole('button', { name: `Show hint: ${items[0]!.prompt}` }),
  ).toHaveFocus()
  await user.tab()
  expect(second).toHaveFocus()
  await user.keyboard(' ')
  expect(first).toHaveAttribute('aria-expanded', 'false')
  expect(answer).toHaveAttribute('inert')
  expect(second).toHaveAttribute('aria-expanded', 'true')
  await user.keyboard('{Enter}')
  expect(second).toHaveAttribute('aria-expanded', 'false')
})

it('opens a specific hint directly and keeps one hint or answer visible', async () => {
  const user = userEvent.setup()
  render(<QuestionList items={items} />)
  const first = screen.getByRole('button', { name: items[0]!.prompt })
  const second = screen.getByRole('button', { name: items[1]!.prompt })
  const firstHint = screen.getByRole('button', {
    name: `Show hint: ${items[0]!.prompt}`,
  })
  const secondHint = screen.getByRole('button', {
    name: `Show hint: ${items[1]!.prompt}`,
  })
  secondHint.focus()
  await user.keyboard('{Enter}')
  expect(secondHint).toHaveAttribute('aria-expanded', 'true')
  expect(second).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText(items[1]!.hint!)).toBeVisible()
  expect(screen.getByText(items[0]!.hint!)).not.toBeVisible()
  await user.click(firstHint)
  expect(secondHint).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText(items[0]!.hint!)).toBeVisible()
  await user.click(first)
  expect(first).toHaveAttribute('aria-expanded', 'true')
  expect(firstHint).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText(items[0]!.answer!)).toBeVisible()
  await user.click(secondHint)
  expect(first).toHaveAttribute('aria-expanded', 'false')
  await user.click(
    screen.getByRole('button', { name: `Hide hint: ${items[1]!.prompt}` }),
  )
  expect(secondHint).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText(items[1]!.hint!)).not.toBeVisible()
})

it('keeps at least three grounded questions and full-sentence answers in the A101 pilot', () => {
  const groups = a101.pages.filter((page) => 'questions' in page)
  expect(groups).toHaveLength(1)
  for (const page of groups)
    expect(page.questions!.length).toBeGreaterThanOrEqual(3)
  expect(groups[0]!.questions!.map((item) => item.answer)).toEqual([
    'They meet in the morning',
    'Ana is from Brazil',
    'Kim is very happy today',
  ])
})
