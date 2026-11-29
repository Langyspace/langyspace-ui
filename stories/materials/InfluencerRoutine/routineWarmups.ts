import type { RoutineBlock } from './InfluencerRoutine.types'

interface RoutineWarmup {
  question: string
  answer: string
  alt: string
}

const warmups: Readonly<Record<string, RoutineWarmup>> = {
  'V.1.1': {
    question: 'Ana is asleep when the alarm rings. What happens first?',
    answer: 'She wakes up',
    alt: 'Ana opens her eyes under the covers with an alarm clock beside the bed.',
  },
  'V.1.2': {
    question: 'Ana is awake. What does she do next?',
    answer: 'She gets out of bed',
    alt: 'Ana sits on the edge of the bed with her feet reaching the floor.',
  },
  'V.1.3': {
    question: 'How does Ana let more daylight into the room?',
    answer: 'She opens the curtains',
    alt: 'Ana pulls the fabric to the side of the bedroom window.',
  },
  'V.1.4': {
    question: 'Ana wants the bed to look tidy. What does she do?',
    answer: 'She makes the bed',
    alt: 'Ana straightens the covers on the empty bed.',
  },
  'V.1.5': {
    question: 'How does Ana get her morning drink ready?',
    answer: 'She makes coffee',
    alt: 'Ana pours a hot drink from a glass pot into a mug.',
  },
  'V.1.6': {
    question: 'What does Ana do when she sits down with eggs and toast?',
    answer: 'She has breakfast',
    alt: 'Ana lifts a bite of food from her plate of eggs and toast.',
  },
  'V.2.1': {
    question: 'Ana hasn’t decided what to wear to the gym. What does she do?',
    answer: 'She chooses an outfit',
    alt: 'Ana compares two gym tops on hangers.',
  },
  'V.2.2': {
    question:
      'Ana has chosen her gym clothes. What does she do with them next?',
    answer: 'She gets dressed',
    alt: 'Ana slips into her pink workout shirt.',
  },
  'V.2.3': {
    question: 'What does Ana put on her feet before she leaves for the gym?',
    answer: 'She puts on her sneakers',
    alt: 'Ana slides a foot into a sneaker before leaving.',
  },
  'V.2.4': {
    question: 'How does Ana keep her hair off her face during her workout?',
    answer: 'She ties her hair up',
    alt: 'Ana gathers her curls with both hands and a hair tie.',
  },
  'V.2.5': {
    question: 'What does Ana do with the brush by her cheek?',
    answer: 'She puts on makeup',
    alt: 'Ana holds a brush against her cheek.',
  },
  'V.2.6': {
    question: 'What does Ana do with her towel before she leaves for the gym?',
    answer: 'She packs her gym bag',
    alt: 'Ana places a folded towel into her open gym bag.',
  },
  'V.3.1': {
    question: 'What does Ana do to get her body ready before lifting?',
    answer: 'She warms up',
    alt: 'Ana marches in place, raising one knee before lifting.',
  },
  'V.3.2': {
    question: 'What does Ana do with the dumbbells?',
    answer: 'She lifts weights',
    alt: 'Ana raises two dumbbells.',
  },
  'V.3.3': {
    question: 'What does Ana do at this exercise station?',
    answer: 'She uses a machine',
    alt: 'Ana grips the handles of a seated resistance machine.',
  },
  'V.3.4': {
    question: 'What does Ana do on the bench between sets?',
    answer: 'She takes a break',
    alt: 'Ana sits on a bench with her hands resting on her legs.',
  },
  'V.3.5': {
    question: 'Ana is thirsty during her workout. What does she do?',
    answer: 'She drinks water',
    alt: 'Ana raises a water bottle to her lips.',
  },
  'V.3.6': {
    question: 'Her workout is over. What does Ana do to loosen up her muscles?',
    answer: 'She stretches',
    alt: 'Ana reaches towards her foot with one leg extended on the mat.',
  },
  'V.4.1': {
    question: 'What does Ana use the cotton pads for at night?',
    answer: 'She removes her makeup',
    alt: 'Ana wipes her cheek with a cotton pad by the vanity.',
  },
  'V.4.2': {
    question: 'What does Ana do at the sink before bed?',
    answer: 'She washes her face',
    alt: 'Ana brings water from the sink to her face.',
  },
  'V.4.3': {
    question: 'What does Ana do with the cream in the jar?',
    answer: 'She puts on moisturizer',
    alt: 'Ana dabs cream onto her cheek with one fingertip.',
  },
  'V.4.4': {
    question: 'What does Ana change into at night?',
    answer: 'She puts on her pajamas',
    alt: 'Ana slips an arm into the sleeve of a pink pajama top.',
  },
  'V.4.5': {
    question: 'How does Ana make sure the clock will wake her in the morning?',
    answer: 'She sets an alarm',
    alt: 'Ana adjusts the knob of the bedside clock.',
  },
  'V.4.6': {
    question:
      'Ana has finished getting ready for the night. What does she do next?',
    answer: 'She goes to bed',
    alt: 'Ana lowers her head towards the pillow and pulls up the blanket.',
  },
}

const images = import.meta.glob<string>('./assets/warmups/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

const correctPositions = [
  [1, 0, 2, 0, 2, 1],
  [2, 1, 0, 2, 1, 0],
  [0, 2, 1, 0, 1, 2],
  [1, 2, 0, 2, 0, 1],
] as const

export function routineWarmups(block: RoutineBlock, blockIndex: number) {
  const rounds = block.vocab.map((word) => warmups[word.id]!)

  return rounds.map((round, index) => {
    const correctIndex = correctPositions[blockIndex]![index]!
    const options = [1, 3].map(
      (offset) => rounds[(index + offset) % rounds.length]!.answer,
    )
    options.splice(correctIndex, 0, round.answer)

    return {
      id: `${block.key}-warmup-${block.vocab[index]!.id}`,
      question: round.question,
      correctIndex,
      options,
      image: {
        src: images[`./assets/warmups/${block.vocab[index]!.id}.webp`]!,
        alt: round.alt,
      },
      counter: `${index + 1}/${rounds.length}`,
    }
  })
}
