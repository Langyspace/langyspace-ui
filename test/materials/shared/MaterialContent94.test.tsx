import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ReviewedLesson } from '../../../stories/materials/shared/ReviewedLesson'
import type { ReviewedPage } from '../../../stories/materials/shared/ReviewedLesson.types'
import { CourseActivity } from '../../../stories/materials/Course/CourseActivity'
import { PromptExercise } from '../../../stories/materials/shared/LessonExercises'
import { MaterialTheme } from '../../../stories/materials/shared/MaterialTheme'
import source from '../../../stories/materials/A101/A101.review.json'
import { createBrowserStorage } from '../../helpers/browserStorage'
import { reducedMotionDesktop } from '../../helpers/matchMedia'
import { showSlide } from '../../helpers/slideLayout'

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
  vi.stubGlobal('matchMedia', vi.fn(reducedMotionDesktop))
})
afterEach(() => {
  vi.unstubAllGlobals()
  storage.dispose()
})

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
    const slide = within(showSlide(container, 's6'))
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
    const starter = 'I’m staying at … for … days'
    const shown = () =>
      screen.queryAllByText(starter).filter((node) => !node.closest('[inert]'))
    const question = screen.getByRole('button', {
      name: 'Where are you staying, and for how long?',
    })
    const bulb = screen.getByRole('button', {
      name: 'Show hint: Where are you staying, and for how long?',
    })
    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(shown()).toHaveLength(0)
    // An open mission has no model answer: its card opens the sentence starter only.
    fireEvent.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(shown()).toHaveLength(1)
    expect(shown()[0]).toBeVisible()
    expect(screen.queryByText('One possible response')).not.toBeInTheDocument()
    fireEvent.click(question)
    expect(shown()).toHaveLength(0)
    fireEvent.click(bulb)
    expect(shown()).toHaveLength(1)
    expect(screen.queryByText('One possible response')).not.toBeInTheDocument()
  })
})
