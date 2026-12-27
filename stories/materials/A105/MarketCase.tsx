import { VocabularyGrid, RolePlayExercise } from '@langyspace/ui'
import { MaterialQuestions } from '../shared/MaterialQuestions'
import { produce, scene } from './A105.data'

// These static pictures have no buttons. Only a scrolling grid needs a tab stop.
function enableKeyboardScroll(grid: HTMLDivElement | null) {
  if (!grid) return
  const sync = () => {
    if (grid.scrollHeight > grid.clientHeight) grid.tabIndex = 0
    else grid.removeAttribute('tabindex')
  }
  sync()
  if (typeof ResizeObserver === 'undefined') return
  const observer = new ResizeObserver(sync)
  observer.observe(grid)
  for (const card of Array.from(grid.children)) observer.observe(card)
  return () => observer.disconnect()
}

export function MarketCase({ request = false }: { request?: boolean }) {
  const items = produce.filter((item) =>
    ['banana', 'apple', 'mango', 'orange'].includes(item.id),
  )
  return (
    <RolePlayExercise
      presentation="instructions"
      situation=""
      steps={[]}
      completedIds={[]}
      onStepToggle={() => undefined}
      tracker={
        <MaterialQuestions
          items={[
            request
              ? {
                  id: 'request',
                  question: 'What fruit does Kim want?',
                  cue: 'Name both fruits from her message',
                  hint: 'She wants a … and a …',
                }
              : {
                  id: 'order',
                  question: 'What fruit do you like?',
                  cue: 'Choose two fruits from the pictures',
                  hint: 'I like … and …',
                },
            {
              id: 'quantity',
              question: request ? 'One banana or two?' : 'How many?',
              cue: 'Tell the seller how many of each fruit you need',
              hint: request
                ? 'One … and one …, please'
                : 'Two … and three …, please',
            },
            {
              id: 'price',
              question: 'Here’s your fruit. Anything else?',
              cue: 'Ask the seller. Swap roles and give the total',
              hint: 'How much are they? / They’re … dollars',
            },
          ]}
        />
      }
    >
      <VocabularyGrid
        ref={enableKeyboardScroll}
        columns={2}
        density="regular"
        imageVariant="isolated"
        imageFit="contain"
        surface="plain"
        interaction="static"
        items={items.map((item) => ({
          ...item,
          imageUrl: scene(item.id),
          imageAlt: item.translation,
          badge: `$${item.price} each`,
        }))}
        revealedIds={[]}
      />
    </RolePlayExercise>
  )
}
