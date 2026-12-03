import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ReviewedLesson } from '../../../stories/materials/shared/ReviewedLesson'
import type { ReviewedPage } from '../../../stories/materials/shared/ReviewedLesson.types'
import { CourseActivity } from '../../../stories/materials/Course/CourseActivity'
import { PromptExercise } from '../../../stories/materials/shared/LessonExercises'
import { MaterialTheme } from '../../../stories/materials/shared/MaterialTheme'
import { A101Lesson } from '../../../stories/materials/A101/A101Lesson'
import source from '../../../stories/materials/A101/A101.review.json'
import { createBrowserStorage } from '../../helpers/browserStorage'

let storage: ReturnType<typeof createBrowserStorage>
beforeEach(() => {
  Object.defineProperty(Element.prototype, 'scrollTo', {
    configurable: true,
    value: vi.fn(),
  })
  storage = createBrowserStorage()
  vi.stubGlobal('localStorage', storage.storage)
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
})
afterEach(() => {
  vi.unstubAllGlobals()
  storage.dispose()
})

function showSlide(container: HTMLElement, id: string) {
  const viewport = container.querySelector('[data-slide-viewport]')
  const slide = viewport?.querySelector<HTMLElement>(`[data-slide-id="${id}"]`)
  if (!viewport || !slide) throw new Error(`Missing lesson slide ${id}`)
  const pages = Array.from(viewport.children)
  const current = pages.indexOf(slide)
  vi.spyOn(viewport, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, 800, 600),
  )
  for (const [index, page] of pages.entries()) {
    vi.spyOn(page, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, (index - current) * 600, 800, 600),
    )
  }
  fireEvent.scroll(viewport)
  expect(slide).toHaveAttribute('data-current', 'true')
  return within(slide)
}

describe('authored material question purpose', () => {
  it('keeps comprehension as a numbered answer disclosure beside the recorded conversation', () => {
    const page = source.pages.find((x) => x.id === 's6') as ReviewedPage
    const { container } = render(
      <ReviewedLesson
        code="A1.01"
        title={source.title}
        pages={[page]}
        recordings={[]}
        initialPageId="s6"
      />,
    )
    const slide = showSlide(container, 's6')
    const question = slide.getByRole('button', {
      name: page.kind === 'dialogue' ? page.questions![0]!.prompt : '',
    })
    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(within(question).getByText('1')).toBeInTheDocument()
    expect(slide.queryByText('You')).not.toBeInTheDocument()
    fireEvent.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'true')
    if (page.kind === 'dialogue') {
      const answer = page.questions![0]!.answer
      expect(answer).toBeDefined()
      expect(slide.getByText(answer!)).toBeVisible()
    }
    fireEvent.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
  })
  it('keeps the personal introduction as open teacher/learner practice', () => {
    const { container } = render(<A101Lesson initialPageId="s_personal111" />)
    const slide = showSlide(container, 's_personal111')
    expect(slide.getByText(/Nice to meet you/)).toBeVisible()
    expect(slide.getByText(/Where are you from\?/)).toBeVisible()
    expect(slide.getByText('How are you today?')).toBeVisible()
    for (const field of ['Greeting', 'First feeling', 'Country']) {
      expect(
        slide.getByRole('textbox', { name: `You: ${field}` }),
      ).toBeVisible()
    }
  })
  it('keeps one question open as hints and answers are revealed', () => {
    render(
      <MaterialTheme>
        <PromptExercise
          items={[
            {
              id: 'one',
              prompt: 'Who is speaking?',
              hint: 'Listen to the greeting',
              answer: 'Kim',
            },
            {
              id: 'two',
              prompt: 'Where is she?',
              hint: 'Listen for a place',
              answer: 'At the café',
            },
          ]}
        />
      </MaterialTheme>,
    )
    const first = screen.getByRole('button', { name: 'Who is speaking?' })
    fireEvent.click(
      screen.getByRole('button', { name: 'Show hint: Who is speaking?' }),
    )
    expect(screen.getByText('Listen to the greeting')).toBeVisible()
    expect(
      screen.getByText('Listen for a place').closest('[aria-hidden]'),
    ).toHaveAttribute('aria-hidden', 'true')
    expect(first).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(
      screen.getByRole('button', { name: 'Show hint: Where is she?' }),
    )
    expect(screen.getByText('Listen for a place')).toBeVisible()
    expect(first).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Kim')).toBeVisible()
    expect(screen.getByText('Listen for a place')).not.toBeVisible()
  })
  it('keeps an open mission actionable without presenting its placeholder as an answer', () => {
    render(
      <MaterialTheme>
        <CourseActivity
          activity={{
            type: 'facts',
            title: 'Arrival card',
            facts: [{ id: 'stay', label: 'Stay', value: 'Five days' }],
            questionPurpose: 'response',
            questions: [
              {
                id: 'arrival',
                prompt: 'Where are you staying, and for how long?',
                cue: 'Answer using your travel card',
                hint: 'I’m staying at … for … days',
                answer: 'One possible response',
              },
            ],
          }}
        />
      </MaterialTheme>,
    )
    expect(screen.getByText('Answer using your travel card')).toBeVisible()
    expect(screen.queryByText('One possible response')).not.toBeInTheDocument()
    const prompt = screen.getByRole('button', {
      name: 'Where are you staying, and for how long?',
    })
    fireEvent.click(prompt)
    expect(prompt).toHaveAttribute('aria-expanded', 'true')
    const hints = screen.getAllByText('I’m staying at … for … days')
    expect(
      hints.filter((hint) => !hint.closest('[aria-hidden="true"]')),
    ).toHaveLength(1)
    expect(screen.queryByText('One possible response')).not.toBeInTheDocument()
  })
})
