const hostVersionMessage = 'LANGY_MATERIAL_HOST_VERSION'

function matchesHostVersion(
  worker: ServiceWorker,
  sourceCommit: string,
): Promise<boolean> {
  return new Promise((resolve) => {
    const channel = new MessageChannel()
    const finish = (matched: boolean) => {
      window.clearTimeout(timeout)
      channel.port1.close()
      resolve(matched)
    }
    const timeout = window.setTimeout(() => finish(false), 2000)
    channel.port1.onmessage = ({ data }) =>
      finish(
        data?.type === hostVersionMessage &&
          data.version === 1 &&
          data.sourceCommit === sourceCommit,
      )
    try {
      worker.postMessage({ type: hostVersionMessage, version: 1 }, [
        channel.port2,
      ])
    } catch {
      finish(false)
    }
  })
}

/** Recover only a newly opened Teacher reader whose host cannot accept its ready message. */
export function recoverMaterialHost(materialKey: string, sourceCommit: string) {
  const params = new URLSearchParams(window.location.search)
  const expected = params.get('revision')
  if (
    window.parent === window ||
    params.get('audience') === 'student' ||
    !expected ||
    !/^[a-f0-9]{40}$/.test(expected) ||
    expected === sourceCommit
  )
    return

  const path = '/materiais/interactive-' + materialKey
  const isSameReader = () => {
    try {
      const parent = window.parent.location
      const currentPath = parent.pathname.replace(/\/$/, '')
      return (
        parent.origin === window.location.origin &&
        (currentPath === path || currentPath === path + '/apresentar')
      )
    } catch {
      return false
    }
  }
  if (!isSameReader()) return

  const key = 'langy.material.host-recovery.' + materialKey
  const attempt = expected + '/' + sourceCommit
  const reload = () => {
    if (!isSameReader()) return
    try {
      if (sessionStorage.getItem(key) === attempt) return
      sessionStorage.setItem(key, attempt)
    } catch {
      return
    }
    window.parent.location.reload()
  }
  const workers = navigator.serviceWorker
  if (!workers?.controller) {
    reload()
    return
  }

  let disposed = false
  const checkController = async () => {
    const controller = workers.controller
    if (!controller || !(await matchesHostVersion(controller, sourceCommit)))
      return
    if (!disposed && workers.controller === controller) reload()
  }
  workers.addEventListener('controllerchange', checkController)
  void checkController()
  void workers
    .getRegistration()
    .then((registration) => registration?.update())
    .then(checkController)
    .catch(() => undefined)
  return () => {
    disposed = true
    workers.removeEventListener('controllerchange', checkController)
  }
}
