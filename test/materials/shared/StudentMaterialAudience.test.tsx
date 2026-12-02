import { LessonHomeworkGallery } from '../../../stories/materials/shared/LessonHomeworkGallery'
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
  it('removes student selection when the material becomes compact and restores it on desktop', () => {
    const resize = trackCompactViewport(false)
    render(
      <MaterialTheme>
        <MaterialStudentSelectionMenu />
      </MaterialTheme>,
    )
    expect(
      screen.getByRole('button', { name: 'Selecionar aluna' }),
    ).toBeTruthy()
    resize(true)
    expect(
      screen.queryByRole('button', { name: 'Selecionar aluna' }),
    ).toBeNull()
    resize(false)
    expect(
      screen.getByRole('button', { name: 'Selecionar aluna' }),
    ).toBeTruthy()
  })

  it('opens the compact draft while the host is resolving the desktop lesson', () => {
    trackCompactViewport(true)
    const sourceCommit = 'a'.repeat(40)
    vi.stubGlobal('__MATERIAL_SOURCE_COMMIT__', sourceCommit)
    const open = vi.spyOn(window, 'open')
    const post = vi.spyOn(window.parent, 'postMessage')
    render(
      <NotesHostProvider materialKey="a1-01">
        <Probe />
      </NotesHostProvider>,
    )
    act(() =>
      window.dispatchEvent(
        new MessageEvent('message', {
          origin: window.location.origin,
          source: window.parent,
          data: {
            type: 'langy.material.notes.capability',
            version: 1,
            materialKey: 'a1-01',
            sourceCommit,
            mode: 'pending',
            panelSupported: true,
          },
        }),
      ),
    )
    fireEvent.click(screen.getByRole('button', { name: 'pending' }))
    expect(post).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'langy.material.notes.panel.open',
        materialKey: 'a1-01',
      }),
      window.location.origin,
    )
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
