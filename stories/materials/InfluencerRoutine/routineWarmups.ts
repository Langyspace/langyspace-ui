import type { RoutineBlock } from './InfluencerRoutine.types'

interface RoutineWarmup {
  question: string
  answer: string
  cue: string
  focus: readonly [number, number]
}

const warmups: Readonly<Record<string, RoutineWarmup>> = {
  'V.1.1': {
    question: 'Ana is asleep when the alarm rings. What happens first?',
    answer: 'She wakes up',
    cue: 'The alarm clock is highlighted.',
    focus: [48, 54],
  },
  'V.1.2': {
    question: 'Ana is awake but still under the covers. What does she do next?',
    answer: 'She gets out of bed',
    cue: 'The edge of the bed is highlighted.',
    focus: [8, 88],
  },
  'V.1.3': {
    question: 'How does Ana let more daylight into the room?',
    answer: 'She opens the curtains',
    cue: 'The curtains beside the window are highlighted.',
    focus: [15, 40],
  },
  'V.1.4': {
    question: 'Ana wants the bed to look tidy. What does she do?',
    answer: 'She makes the bed',
    cue: 'The bedspread is highlighted.',
    focus: [26, 66],
  },
  'V.1.5': {
    question:
      'Ana wants a hot drink. What does she do before she fills her mug?',
    answer: 'She makes coffee',
    cue: 'The mug is highlighted.',
    focus: [50, 76],
  },
  'V.1.6': {
    question: 'What does Ana do when she sits down with eggs and toast?',
    answer: 'She has breakfast',
    cue: 'The plate of eggs and toast is highlighted.',
    focus: [65, 88],
  },
  'V.2.1': {
    question: 'Ana hasn’t decided what to wear to the gym. What does she do?',
    answer: 'She chooses an outfit',
    cue: 'The clothes on the hanger are highlighted.',
    focus: [11, 29],
  },
  'V.2.2': {
    question:
      'Ana has chosen her gym clothes. What does she do with them next?',
    answer: 'She gets dressed',
    cue: 'The top Ana is wearing is highlighted.',
    focus: [36, 42],
  },
  'V.2.3': {
    question: 'What does Ana put on her feet before she leaves for the gym?',
    answer: 'She puts on her sneakers',
    cue: 'The shoes on the floor are highlighted.',
    focus: [16, 88],
  },
  'V.2.4': {
    question: 'How does Ana keep her hair off her face during her workout?',
    answer: 'She ties her hair up',
    cue: 'Ana’s ponytail is highlighted.',
    focus: [29, 11],
  },
  'V.2.5': {
    question: 'What does Ana do with the brush by her cheek?',
    answer: 'She puts on makeup',
    cue: 'The brush Ana holds near her face is highlighted.',
    focus: [34, 17],
  },
  'V.2.6': {
    question:
      'How does Ana get her towel and water bottle ready to take with her?',
    answer: 'She packs her gym bag',
    cue: 'The open bag next to the towel is highlighted.',
    focus: [79, 56],
  },
  'V.3.1': {
    question: 'What does Ana do to get her body ready before lifting?',
    answer: 'She warms up',
    cue: 'The exercise mat is highlighted.',
    focus: [12, 83],
  },
  'V.3.2': {
    question: 'What does Ana do with the dumbbells?',
    answer: 'She lifts weights',
    cue: 'One of the dumbbells in Ana’s hands is highlighted.',
    focus: [40, 37],
  },
  'V.3.3': {
    question: 'What does Ana do at the exercise station on the right?',
    answer: 'She uses a machine',
    cue: 'The equipment with a seat and handles is highlighted.',
    focus: [85, 43],
  },
  'V.3.4': {
    question: 'What does Ana do on the bench between sets?',
    answer: 'She takes a break',
    cue: 'The bench is highlighted.',
    focus: [23, 53],
  },
  'V.3.5': {
    question: 'Ana is thirsty during her workout. What does she do?',
    answer: 'She drinks water',
    cue: 'The bottle on the bench is highlighted.',
    focus: [16, 42],
  },
  'V.3.6': {
    question: 'Her workout is over. What does Ana do to loosen up her muscles?',
    answer: 'She stretches',
    cue: 'The foam roller beside the mat is highlighted.',
    focus: [32, 73],
  },
  'V.4.1': {
    question: 'What does Ana use the cotton pads for at night?',
    answer: 'She removes her makeup',
    cue: 'The cotton pads by the sink are highlighted.',
    focus: [22, 92],
  },
  'V.4.2': {
    question: 'Ana has taken her makeup off. What does she do at the sink?',
    answer: 'She washes her face',
    cue: 'The sink is highlighted.',
    focus: [6, 78],
  },
  'V.4.3': {
    question: 'What does Ana do with the cream in the jar?',
    answer: 'She puts on moisturizer',
    cue: 'The open jar of cream is highlighted.',
    focus: [44, 87],
  },
  'V.4.4': {
    question: 'What does Ana do with the clothes on the stool?',
    answer: 'She puts on her pajamas',
    cue: 'The folded clothes on the stool are highlighted.',
    focus: [87, 78],
  },
  'V.4.5': {
    question: 'How does Ana make sure the clock will wake her in the morning?',
    answer: 'She sets an alarm',
    cue: 'The clock on the nightstand is highlighted.',
    focus: [76, 50],
  },
  'V.4.6': {
    question:
      'Ana has finished getting ready for the night. What does she do next?',
    answer: 'She goes to bed',
    cue: 'The pillow and bed are highlighted.',
    focus: [92, 49],
  },
}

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
      focus: round.focus,
      cue: round.cue,
      counter: `${index + 1}/${rounds.length}`,
    }
  })
}
