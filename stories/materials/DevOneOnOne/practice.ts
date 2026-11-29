import type { PreparedPractice } from '../Practice/Practice.types'
import { recordings } from './recordings'
import homework from './homework.json'
import kim from '../Practice/assets/characters/kim.webp'
import owen from '../Practice/assets/characters/owen-harris.webp'
import priya from '../Practice/assets/characters/priya-nair.webp'
import meeting from '../C101/assets/catalog-cover40.webp'

const cardImages = import.meta.glob<string>('./assets/cards/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

export const materialKey = 'extra-dev-one-on-one'
const prepared: PreparedPractice = {
  data: {
    key: materialKey,
    code: 'DEV.06',
    title: 'Your one-on-one with your manager',
    publishedEnvironments: ['staging', 'production'],
    first: {
      kind: 'flashcards',
      id: materialKey + '-flashcards',
      title: 'Your one-on-one',
      cards: homework.cards.map((card) => ({
        ...card,
        imageSrc:
          card.id === 'one-on-one-7'
            ? 'meeting'
            : './assets/cards/' + card.id.replace('one-on-one-', '') + '.webp',
      })),
    },
    shadowing: {
      id: materialKey + '-shadowing',
      phrases: homework.phrases,
      speakers: [
        {
          id: 'kim',
          name: 'Kim',
          avatarUrl: 'kim',
          accentLabel: 'American English',
        },
        {
          id: 'owen',
          name: 'Owen Harris',
          avatarUrl: 'owen',
          accentLabel: 'British English',
        },
        {
          id: 'priya',
          name: 'Priya Nair',
          avatarUrl: 'priya',
          accentLabel: 'Indian English',
        },
      ],
    },
    voice: {
      prompt:
        'Send me a voice note about one contribution and your next step. What support would help, and when should we check in?',
      duration: 'Up to 1 minute',
      starters: [
        'One contribution I’m proud of is …',
        'My next step is …',
        'It would help if …',
      ],
      closing: 'Could we check in on …?',
    },
    homeworkCopy: {
      title: 'Dever de casa · Your one-on-one with your manager',
      first:
        'Revise as 20 expressões para conversar sobre seu trabalho e seu desenvolvimento',
      shadowing: 'Ouça e repita as frases de uma reunião com sua gestora',
      voice:
        'Me mande um áudio de até 1 minuto em inglês. Conte uma contribuição sua e seu próximo passo. De que apoio você precisa? Quando podemos conversar de novo?',
    },
  },
  images: { ...cardImages, kim, owen, priya, meeting },
  recordings,
}
export default prepared
