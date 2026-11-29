import type { PreparedPractice } from '../Practice/Practice.types'
import kim from '../Practice/assets/characters/kim.webp'
import owen from '../Practice/assets/characters/owen-harris.webp'
import priya from '../Practice/assets/characters/priya-nair.webp'
import data from './content.json'
import { recordings } from './recordings'

export const portraits = { Kim: kim, Owen: owen, Priya: priya }
export const accent = {
  Kim: 'American English',
  Owen: 'British English',
  Priya: 'Indian English',
}
const previews = import.meta.glob<string>('./assets/cards/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})
const prepared: PreparedPractice = {
  data: {
    key: data.key,
    code: 'DEV.05',
    title: data.title,
    publishedEnvironments: [],
    homeworkCopy: {
      title: 'Revisão de código',
      first:
        'Revise as 20 expressões para conversar sobre uma mudança no código',
      shadowing:
        'Ouça e repita as frases para pedir uma alteração e responder a quem revisou',
      voice:
        'Me mande um áudio de 30 a 60 segundos em inglês. A Priya testou um e-mail preenchido só com espaços. O resultado foi igual nas duas versões. Qual versão você manteria? Explique sua decisão e combine o próximo passo.',
    },
    first: {
      kind: 'flashcards',
      id: 'dev-change-review-flashcards',
      cards: data.cards.map((c) => ({
        ...c,
        imageSrc: previews['./assets/cards/' + c.id + '.webp'],
        visualLabel: c.word,
        audioId: c.id + '.front',
        backAudioId: c.id + '.back',
      })),
    },
    shadowing: {
      id: 'dev-change-review-shadowing',
      speakers: (Object.keys(portraits) as (keyof typeof portraits)[]).map(
        (id) => ({ id, name: id, avatarUrl: id, accentLabel: accent[id] }),
      ),
      phrases: data.shadowing.map((line) => ({
        id: line.id,
        speakerId: line.speaker,
        displayText: line.text,
        translation: line.translation,
      })),
    },
    voice: {
      prompt:
        'Priya tried the field with just spaces. Both versions showed the same error. Which version would you keep, and why?',
      duration: '30–60 seconds',
      starters: [
        'Thanks for checking …',
        'I’d keep … because …',
        'Next, I’ll …',
      ],
      closing: 'Send your teacher your decision and next step',
    },
  },
  recordings,
  images: portraits,
}
export default prepared
