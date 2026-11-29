import { LessonHomeworkGallery } from '../../../stories/materials/shared/LessonHomeworkGallery'
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  NotesHostProvider,
  useNotesCapability,
} from '../../../stories/materials/shared/NotesHostContext'
import { LessonNotesTrigger } from '../../../stories/materials/shared/LessonNotesTrigger'
import { MaterialStudentSelectionMenu } from '../../../stories/materials/shared/MaterialStudentSelection'
import { useLessonNotesPopup } from '../../../stories/materials/shared/useLessonNotesPopup'

function Probe() {
  const capability = useNotesCapability()
  const notes = useLessonNotesPopup('private')
  return <button onClick={notes.open}>{capability.mode}</button>
}
afterEach(() => {
  history.replaceState(null, '', '/')
  vi.restoreAllMocks()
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
