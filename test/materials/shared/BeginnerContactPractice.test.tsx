import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import {
  NumberReference,
  CallPractice,
} from '../../../stories/materials/A102/A102.sections'
import { callChecks, numbers } from '../../../stories/materials/A102/A102.data'
import audio from '../../../stories/materials/A102/audio-provenance.json'
import extra from '../../../stories/materials/A102/audio-provenance80.json'

const recordings = [...audio.items, ...extra.items]
const checks = callChecks.map((check) => ({
  ...check,
  text: recordings.find((clip) => clip.id === check.id)!.text,
}))
const speech = () => ({
  speak: vi.fn(),
  stop: vi.fn(),
  paused: false,
  togglePause: vi.fn(),
  playingId: undefined,
  error: '',
  has: () => true,
})
afterEach(() => vi.restoreAllMocks())

it('opens and closes every digit independently and replays its own recording on every click, including after showing all', () => {
  const voice = speech()
  render(<NumberReference speech={voice} />)
  for (const number of numbers) {
    const digit = screen.getByRole('button', {
      name: new RegExp(': ' + number.symbol + '$'),
    })
    for (const open of [true, false, true]) {
      fireEvent.click(digit)
      expect(digit).toHaveAttribute('aria-expanded', String(open))
      expect(Boolean(within(digit).queryByText(number.word))).toBe(open)
      expect(voice.speak).toHaveBeenLastCalledWith([number])
    }
  }
  expect(voice.speak).toHaveBeenCalledTimes(30)
  fireEvent.click(
    screen.getByRole('button', { name: 'Hide English number words' }),
  )
  expect(screen.queryByText('zero')).toBeNull()
  fireEvent.click(
    screen.getByRole('button', { name: 'Show English number words' }),
  )
  fireEvent.click(screen.getByRole('button', { name: 'zero' }))
  expect(screen.queryByText('zero')).toBeNull()
  expect(screen.getByText('nine')).toBeVisible()
})

it('asks for two spoken corrections and one confirmation, keeps the live card aligned with the prepared recording and resets each model on replaying the call', () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  const voice = speech()
  render(<CallPractice speech={voice} active lines={checks} />)
  fireEvent.click(screen.getByRole('button', { name: 'Answer' }))
  expect(voice.speak).toHaveBeenLastCalledWith([checks[0]])
  for (const [i, field, value, said, reply] of [
    [1, 'First name', 'Ana', 'E-N-A', 'No, sorry. It’s A-N-A.'],
    [2, 'Last name', 'Souza', 'S-O-U-Z-A', 'Yes, that’s right. S-O-U-Z-A.'],
    [
      3,
      'Phone number',
      '984 221 507',
      '984 221 508',
      'No, sorry. Five zero seven.',
    ],
  ] as const) {
    fireEvent.click(screen.getByRole('button', { name: 'Next question' }))
    expect(voice.speak).toHaveBeenLastCalledWith([checks[i]])
    expect(checks[i]!.text).toContain(said)
    expect(screen.getByText(checks[i]!.text)).toBeVisible()
    expect(screen.getByText(field)).toBeVisible()
    expect(screen.getByText(value)).toBeVisible()
    const hint = screen.getByRole('button', { name: 'Check your reply' })
    expect(hint).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(hint)
    expect(screen.getByText(reply)).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Replay' }))
    expect(voice.speak).toHaveBeenLastCalledWith([checks[i]])
  }
  fireEvent.click(screen.getByRole('button', { name: 'End call' }))
  fireEvent.click(screen.getByRole('button', { name: 'Answer again' }))
  expect(voice.speak).toHaveBeenLastCalledWith([checks[0]])
  expect(screen.queryByText('No, sorry. Five zero seven.')).toBeNull()
})
