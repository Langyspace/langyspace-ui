import grammarAudio1 from '../assets/quiz-audio/255cfc6d32a1de05e7d46c2ecdcc6c43eae5652433fed66a178ab7f9a51665f9.mp3'
import grammarAudio2 from '../assets/quiz-audio/38c6e19e115987f7c201ddced37f34771f6785fae9ffe73067de0f4eb8d2ff60.mp3'
import grammarAudio3 from '../assets/quiz-audio/4435ac5f7f2719adb4e3ab37ebd704e618cdbd4f934640659b69180bee214a42.mp3'
import grammarAudio4 from '../assets/quiz-audio/e275592d18e8852ad79629667cdd8f2704bb790836f0f4d24281ea91a1326489.mp3'
import grammarAudio5 from '../assets/quiz-audio/cbe318cb3be66f3b0e2515058212a007c83a903bcf93b54baa4316cd6b954482.mp3'
import grammarAudio6 from '../assets/quiz-audio/e2f105d83d57e4f139eedbb8f1e5e999efd5621204316ba0cfe43b1e09afe64a.mp3'
import grammarAudio7 from '../assets/quiz-audio/e7ee35c19be5524d74c1322229c821c322ff1dfece4113fe2716f658d2ee57c9.mp3'
import grammarAudio8 from '../assets/quiz-audio/a0c836df61782b7fe366dd010e0356e248541c6b67da73f5c9da027d5f17e014.mp3'
import grammarAudio9 from '../assets/quiz-audio/f1ba0368596173b7cf20d22d6dca5ffada7c487ba20a1147178cb632c73891eb.mp3'
import grammarAudio10 from '../assets/quiz-audio/e870acfea1abe21a57ac69d0fce6e48321231ee19d554bf785c3642b5d407fd8.mp3'
import grammarAudio11 from '../assets/quiz-audio/b4bd3c1e780a313bd040639c6934004889f01884b25c46e895187f32096555dd.mp3'
import grammarAudio12 from '../assets/quiz-audio/5471cc034fea146b61dd4a677642196d356ad37d27ff527bca34ac64e0dc81f1.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a2-01.json'
import asset0 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.01.mp3'
import asset1 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.02.mp3'
import asset2 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.03.mp3'
import asset3 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.04.mp3'
import asset4 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.05.mp3'
import asset5 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.06.mp3'
import asset6 from '../assets/characters/anna.webp'
import asset7 from '../assets/characters/ben.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a2-01-q01.prompt',
      text: 'She’s ___ coffee now.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-01-q01.completion',
      text: 'She’s making coffee now.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-01-q02.prompt',
      text: 'She usually ___ from home.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-01-q02.completion',
      text: 'She usually works from home.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-01-q03.prompt',
      text: 'What ___ you usually cook?',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-01-q03.completion',
      text: 'What do you usually cook?',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-01-q04.prompt',
      text: 'What ___ cooking?',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-01-q04.completion',
      text: 'What are you cooking?',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-01-q05.prompt',
      text: 'He doesn’t ___ TV in the morning.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-01-q05.completion',
      text: 'He doesn’t watch TV in the morning.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-01-q06.prompt',
      text: 'They usually work on Mondays, but today they’re ___ home.',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-01-q06.completion',
      text: 'They usually work on Mondays, but today they’re staying home.',
      src: grammarAudio12,
    },
    { id: 'a2-01.shadowing.01', text: 'Hey! What are you doing?', src: asset0 },
    {
      id: 'a2-01.shadowing.02',
      text: "I'm cooking dinner. What about you?",
      src: asset1,
    },
    { id: 'a2-01.shadowing.03', text: "I'm watching a movie.", src: asset2 },
    {
      id: 'a2-01.shadowing.04',
      text: 'Nice! Do you usually watch movies at night?',
      src: asset3,
    },
    {
      id: 'a2-01.shadowing.05',
      text: 'Yes, but I usually read before bed. Do you cook every day?',
      src: asset4,
    },
    {
      id: 'a2-01.shadowing.06',
      text: "Not really. I usually order food, but today I'm making pasta.",
      src: asset5,
    },
  ],
  images: {
    '/flashcards/course-characters/anna/image.webp': asset6,
    '/flashcards/course-characters/ben/image.webp': asset7,
  },
}
export default prepared
