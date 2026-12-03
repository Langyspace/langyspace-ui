import { setMaterialErrorReporter } from '../../../src/internal/materialErrorReporting'
import { isStudentMaterialView } from '../shared/materialAudience'

export function startMaterialErrorForwarding(
  materialKey: string,
  sourceCommit: string,
) {
  if (window.parent === window || isStudentMaterialView()) return
  return setMaterialErrorReporter((failure) => {
    const pageId = document
      .querySelector('[data-current=true][data-slide-id]')
      ?.getAttribute('data-slide-id')
    window.parent.postMessage(
      {
        type: 'langy.material.error',
        version: 1,
        materialKey,
        sourceCommit,
        failure: {
          ...failure,
          pageId: pageId ?? undefined,
          occurredAt: Date.now(),
          online: navigator.onLine,
        },
      },
      window.location.origin,
    )
  })
}
