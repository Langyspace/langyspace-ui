import type { MaterialVideoPageContent } from '../shared/MaterialVideoPage.types'

export const video = {
  videoId: 'CotW36ApEto',
  title: 'Monica’s Christmas Tree',
  credit: 'Friends',
  startSeconds: 0,
  endSeconds: 61,
}

// Page 2 of the handout. The turn starts at 0:36, before the reaction at 0:42.
export const watches: MaterialVideoPageContent[] = [
  {
    video,
    eyebrow: '01 · First watch',
    title: 'What’s happening?',
    instruction: 'Watch once. Tell the story in two or three sentences.',
    items: [
      {
        id: 'who',
        prompt: 'Who can you see?',
        cue: 'I can see …',
        answer: 'I can see Monica and her friends.',
      },
      {
        id: 'where',
        prompt: 'Where are they?',
        cue: 'They’re in …',
        answer: 'They’re in Monica’s apartment.',
      },
      {
        id: 'what',
        prompt: 'What are they doing?',
        cue: 'I think they’re …',
        answer: 'They’re decorating a Christmas tree.',
      },
    ],
  },
  {
    video,
    eyebrow: '02 · The scene',
    title: 'What can you see?',
    instruction:
      'Describe the scene first. Then answer the second question. For a guess, try “I think … because …”.',
    items: [
      {
        id: 'chandler',
        answerSeconds: 6,
        prompt: 'What is Chandler holding?',
        answer: 'He’s holding Christmas lights.',
        cue: 'Does he prefer big lights or small lights? Take a guess.',
      },
      {
        id: 'ross',
        answerSeconds: 18,
        prompt: 'What is Ross wearing over his sweater?',
        answer: 'He’s wearing a coat over his sweater.',
        cue: 'Do people usually wear coats indoors?',
      },
      {
        id: 'help',
        answerSeconds: 24,
        prompt: 'Is Monica letting her friends help?',
        answer: 'Yes, she’s letting them decorate the tree.',
        cue: 'Does she usually let them help? Take a guess.',
      },
    ],
  },
  {
    video,
    eyebrow: '02 · The scene',
    title: 'What changes at the end?',
    instruction:
      'Replay each moment. Compare the two sides of the tree and explain your last guess.',
    items: [
      {
        id: 'side',
        answerSeconds: 30,
        prompt: 'Are they all decorating the same side?',
        answer:
          'No. Monica is decorating one side and her friends are decorating the other.',
        cue: 'Do the two sides look the same?',
      },
      {
        id: 'rachel',
        answerSeconds: 41,
        prompt: 'What color is Rachel wearing?',
        answer: 'She’s wearing red.',
        cue: 'Do people often wear red at Christmas?',
      },
      {
        id: 'turn',
        answerSeconds: 36,
        prompt: 'What is Monica doing to the tree?',
        answer: 'She’s turning the tree around.',
        cue: 'Which side does she like better? Take a guess.',
      },
    ],
  },
]
