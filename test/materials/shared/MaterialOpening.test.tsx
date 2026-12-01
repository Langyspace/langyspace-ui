import { act, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { MaterialApp } from '../../../stories/materials/Standalone/MaterialApp'

const data = vi.hoisted(() => ({
  loading: false,
  release: Promise.withResolvers<void>(),
}))
vi.mock(
  '../../../stories/materials/Course/lessons/b1-01.module',
  async (original) => {
    data.loading = true
    await data.release.promise
    return original()
  },
)

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('keeps one loading status until the actual lesson data and its first slide are mounted', async () => {
  vi.stubGlobal('__MATERIAL_SOURCE_COMMIT__', 'opening-test')
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  )
  const ready: boolean[] = []
  vi.spyOn(window, 'postMessage').mockImplementation((message) => {
    if (message.type === 'langy.material.ready') {
      ready.push(
        Boolean(
          document.querySelector('[data-slide-deck] [data-current="true"]'),
        ),
      )
    }
  })
  render(
    <MaterialApp
      materialKey="b1-01"
      studentPortalOrigin="https://student.langy.space"
    />,
  )
  await waitFor(() => expect(data.loading).toBe(true), { timeout: 5000 })
  expect(screen.getAllByRole('status')).toHaveLength(1)
  expect(screen.getByRole('status')).toHaveTextContent('Carregando material')
  expect(ready).toEqual([])

  await act(async () => {
    data.release.resolve()
  })
  await waitFor(() => expect(ready).toEqual([true]), { timeout: 5000 })
  expect(screen.queryByText('Carregando material')).not.toBeInTheDocument()
}, 15000)
