import { afterEach, describe, expect, it, vi } from 'vitest'
import { recoverMaterialHost } from '../../../stories/materials/Standalone/recoverMaterialHost'

const previous = 'a'.repeat(40)
const current = 'b'.repeat(40)
const origin = 'https://teacher.langy.space'

function reader(
  options: { search?: string; path?: string; parentOrigin?: string } = {},
) {
  const reload = vi.fn()
  const workers = Object.assign(new EventTarget(), {
    controller: { postMessage: vi.fn() },
    getRegistration: vi.fn().mockResolvedValue({ update: vi.fn() }),
  })
  const parent = {
    location: {
      origin: options.parentOrigin ?? origin,
      pathname: options.path ?? '/materiais/interactive-a1-02/apresentar',
      reload,
    },
  }
  vi.stubGlobal('navigator', { serviceWorker: workers })
  vi.stubGlobal('window', {
    parent,
    location: { search: options.search ?? '?revision=' + previous, origin },
    setTimeout,
    clearTimeout,
  })
  return { reload, workers }
}

const workerWithVersion = (sha: string) =>
  vi.fn((_, [port]: [MessagePort]) => {
    port.postMessage({
      type: 'LANGY_MATERIAL_HOST_VERSION',
      version: 1,
      sourceCommit: sha,
    })
    port.close()
  })

afterEach(() => {
  vi.unstubAllGlobals()
  sessionStorage.clear()
})

describe('recoverMaterialHost', () => {
  it('updates a stale reader only after its controller confirms this material release, once per transition', async () => {
    const { reload, workers } = reader()
    workers.controller.postMessage = workerWithVersion(previous)
    const dispose = recoverMaterialHost('a1-02', current)
    await vi.waitFor(() =>
      expect(workers.controller.postMessage).toHaveBeenCalledTimes(2),
    )
    expect(reload).not.toHaveBeenCalled()
    workers.controller = { postMessage: workerWithVersion(current) }
    workers.dispatchEvent(new Event('controllerchange'))
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1))
    const second = recoverMaterialHost('a1-02', current)
    await vi.waitFor(() =>
      expect(workers.controller.postMessage).toHaveBeenCalledTimes(3),
    )
    expect(reload).toHaveBeenCalledTimes(1)
    dispose?.()
    second?.()
  })

  it.each([
    { search: '?revision=' + current },
    { search: '?revision=other' },
    { search: '?audience=student&revision=' + previous },
    { parentOrigin: 'https://student.langy.space' },
    { path: '/materiais/interactive-a1-03/apresentar' },
  ])('leaves matching, unrelated and student sessions alone: %o', (options) => {
    const { reload, workers } = reader(options)
    expect(recoverMaterialHost('a1-02', current)).toBeUndefined()
    expect(workers.getRegistration).not.toHaveBeenCalled()
    expect(reload).not.toHaveBeenCalled()
  })
})
