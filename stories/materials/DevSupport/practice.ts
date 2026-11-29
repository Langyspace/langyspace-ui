import type { PreparedPractice } from '../Practice/Practice.types'
import niamh from '../Practice/assets/characters/niamh-murphy.webp'
import ruby from '../Practice/assets/characters/ruby-bennett.webp'
import source from './content.json'
import { supportRecordings } from './recordings'

import { supportCardImages } from './cardImages'
const prepared: PreparedPractice = {
  data: {
    key: 'extra-dev-support',
    code: 'DEV.04',
    title: 'A day on support',
    publishedEnvironments: ['staging', 'production'],
    homeworkCopy: {
      title: 'Seu dever de hoje continua o plantão de suporte',
      first: 'Revise os 20 flashcards da aula',
      shadowing:
        'Ouça e repita as frases para investigar um problema com uma colega',
      voice:
        'Me mande um áudio de 30 a 45 segundos em inglês, como se eu fosse assumir seu turno. O que já foi corrigido e testado? O que falta fazer e quem vai cuidar disso?',
    },
    voice: {
      prompt:
        'Send me a 30–45 second handover. What’s fixed, what’s still open and who’s handling it?',
      duration: '30–45 seconds',
      starters: ['Quick handover before I go …'],
      closing: 'Tell me who will follow up',
    },
    first: {
      kind: 'flashcards',
      id: 'dev-support-shift-flashcards',
      title: 'A day on support',
      cards: source.cards.map((card, index) => {
        const imageSrc = './assets/cards/' + (index + 1) + '.webp'
        return supportCardImages[imageSrc] ? { ...card, imageSrc } : card
      }),
    },
    shadowing: {
      id: 'dev-support-shift-shadowing',
      phrases: source.phrases,
      speakers: [
        {
          id: 'ruby',
          name: 'Ruby',
          avatarUrl: 'ruby',
          accentLabel: 'Australian English',
        },
        {
          id: 'niamh',
          name: 'Niamh',
          avatarUrl: 'niamh',
          accentLabel: 'Irish English',
        },
      ],
    },
  },
  recordings: supportRecordings,
  images: { ...supportCardImages, ruby, niamh },
}
export default prepared
