import type { PreparedPractice } from '../Practice/Practice.types'
import { recordings } from './recordings'
import homework from './homework.json'
import ana from '../Practice/assets/characters/ana.webp'
import cian from '../Practice/assets/characters/cian-walsh.webp'

export const materialKey = 'bp-viagem-01'
const prepared: PreparedPractice = {
  data: {
    key: materialKey,
    code: 'BP.V01',
    title: 'Check-in, please!',
    publishedEnvironments: ['staging'],
    first: {
      kind: 'flashcards',
      id: materialKey + '-flashcards',
      title: 'At the check-in desk',
      cards: homework.cards,
    },
    shadowing: {
      id: materialKey + '-shadowing',
      phrases: homework.phrases,
      speakers: [
        {
          id: 'cian',
          name: 'Cian Walsh',
          avatarUrl: 'cian',
          accentLabel: 'Irish English',
        },
        {
          id: 'ana',
          name: 'Ana',
          avatarUrl: 'ana',
          accentLabel: 'American English',
        },
      ],
    },
    voice: {
      prompt:
        'Send me a voice note doing your own check-in. Ask for a seat, check a bag and ask one question about your flight.',
      duration: 'About 30 seconds',
      starters: [
        'I’d like to check …',
        'Could I have …?',
        'Could you tell me …?',
      ],
      closing: 'Thank you, have a nice day!',
    },
    homeworkCopy: {
      title: 'Dever de casa · Check-in, please!',
      first:
        'Revise as 20 palavras e expressões para fazer o check-in no aeroporto',
      shadowing: 'Ouça e repita as frases do balcão de check-in',
      voice:
        'Me mande um áudio de uns 30 segundos em inglês fazendo o seu check-in: peça um assento, despache uma mala e faça uma pergunta sobre o voo.',
    },
  },
  images: { ana, cian },
  recordings,
}
export default prepared
