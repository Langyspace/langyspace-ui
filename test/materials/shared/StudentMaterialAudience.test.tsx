import {
  LessonHomeworkGallery,
  OptionalGrammarQuiz,
} from '../../../stories/materials/shared/LessonHomeworkGallery'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  NotesHostProvider,
  useNotesCapability,
} from '../../../stories/materials/shared/NotesHostContext'
import { LessonNotesTrigger } from '../../../stories/materials/shared/LessonNotesTrigger'
import { MaterialTheme } from '../../../stories/materials/shared/MaterialTheme'
import { MaterialStudentSelectionMenu } from '../../../stories/materials/shared/MaterialStudentSelection'
import { useLessonNotesPopup } from '../../../stories/materials/shared/useLessonNotesPopup'

function Probe() {
  const capability = useNotesCapability()
  const notes = useLessonNotesPopup('private')
  return <button onClick={notes.open}>{capability.mode}</button>
}

function trackCompactViewport(initial: boolean) {
  const query = Object.assign(new EventTarget(), { matches: initial })
  vi.stubGlobal('matchMedia', (media: string) =>
    media === '(max-width: 700px), (pointer: coarse)'
      ? query
      : Object.assign(new EventTarget(), { matches: false }),
  )
  return (matches: boolean) => {
    act(() => {
      query.matches = matches
      query.dispatchEvent(new Event('change'))
    })
  }
}
afterEach(() => {
  history.replaceState(null, '', '/')
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Teacher material on a compact viewport', () => {
  it('hides Notes and student selection at compact widths and restores both on desktop', () => {
    const resize = trackCompactViewport(false)
    render(
      <MaterialTheme>
        <MaterialStudentSelectionMenu />
        <LessonNotesTrigger open={false} onClick={vi.fn()} />
      </MaterialTheme>,
    )
    expect(
      screen.getByRole('button', { name: 'Selecionar aluna' }),
    ).toBeTruthy()
    expect(screen.getByRole('button', { name: /Notes, abrir/ })).toBeTruthy()
    resize(true)
    expect(
      screen.queryByRole('button', { name: 'Selecionar aluna' }),
    ).toBeNull()
    expect(screen.queryByRole('button', { name: /Notes, abrir/ })).toBeNull()
    resize(false)
    expect(
      screen.getByRole('button', { name: 'Selecionar aluna' }),
    ).toBeTruthy()
    expect(screen.getByRole('button', { name: /Notes, abrir/ })).toBeTruthy()
  })

  it('does not open a Notes window from a compact material', () => {
    trackCompactViewport(true)
    const open = vi.spyOn(window, 'open')
    render(<Probe />)
    fireEvent.click(screen.getByRole('button', { name: 'preview-local' }))
    expect(open).not.toHaveBeenCalled()
  })
})
describe('Student material audience', () => {
  it('returns homework practice to the authorized host instead of mounting embedded exercise content', () => {
    history.replaceState(null, '', '/?audience=student')
    render(<LessonHomeworkGallery materialKey="a1-02" active />)
    expect(
      screen.getByRole('button', { name: 'Open your exercises' }),
    ).toBeTruthy()
    expect(
      screen.queryByRole('button', { name: /Flip|Next card|Choose/i }),
    ).toBeNull()
  })
  it('offers no Notes, roster selection, notes bridge or popup', () => {
    history.replaceState(null, '', '/?audience=student')
    const open = vi.spyOn(window, 'open')
    const post = vi.spyOn(window.parent, 'postMessage')
    render(
      <NotesHostProvider materialKey="a1-01">
        <LessonNotesTrigger open={false} onClick={vi.fn()} />
        <MaterialStudentSelectionMenu />
        <Probe />
      </NotesHostProvider>,
    )
    expect(
      screen.queryByRole('button', { name: /Notes|Selecionar aluna/i }),
    ).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'student' }))
    expect(open).not.toHaveBeenCalled()
    expect(post).not.toHaveBeenCalled()
  })
})

describe('Optional grammar on the last teacher page', () => {
  it('keeps the assigned activities intact and models the correct sentence after an error', async () => {
    trackCompactViewport(false)
    render(
      <MaterialTheme>
        <OptionalGrammarQuiz materialKey="a1-02" active />
      </MaterialTheme>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Extra quiz' }))
    expect(
      await screen.findByRole(
        'button',
        { name: 'Ouvir o enunciado' },
        { timeout: 5000 },
      ),
    ).toBeTruthy()
    expect(screen.queryByText(/complete the sentence/i)).toBeNull()
    fireEvent.click(screen.getByText('you'))
    expect(await screen.findByText('What’s your first name?')).toBeTruthy()
    expect(
      screen.getByRole('button', { name: 'Ouvir a frase correta' }),
    ).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
  it('does not duplicate assigned quizzes or expose extensions in learner materials', () => {
    const { rerender } = render(
      <OptionalGrammarQuiz materialKey="a1-09" active />,
    )
    expect(screen.queryByText('Extra quiz')).toBeNull()
    rerender(<OptionalGrammarQuiz materialKey="a1-01" active />)
    expect(screen.getByText('Extra quiz')).toBeTruthy()
    history.replaceState(null, '', '/?audience=student')
    rerender(<OptionalGrammarQuiz materialKey="a1-02" active />)
    expect(screen.queryByText('Extra quiz')).toBeNull()
  })
})
