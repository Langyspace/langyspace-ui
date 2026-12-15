import grammarAudio1 from '../assets/quiz-audio/43681bd713a00fce4ef629c579662e7407a38cfaa3a64cc0e456fa565e7b773f.mp3'
import grammarAudio2 from '../assets/quiz-audio/e52ca1d966dec305bde5273e06a5f09b4571cb2c2eb4145b2cf69a92cdea23a4.mp3'
import grammarAudio3 from '../assets/quiz-audio/5125aff15693ce10b2065b943c694e323d7e5c4e7d8ede02b2cd8cbbbd02e5b7.mp3'
import grammarAudio4 from '../assets/quiz-audio/ea44bcd66bf57a8af06f336250e2787890f660174bc3462a12bf77b19234c0bf.mp3'
import grammarAudio5 from '../assets/quiz-audio/0b82368a24bdf42c54b518963a7407ec7dd214d3205b7605f328035b4db2ef7d.mp3'
import grammarAudio6 from '../assets/quiz-audio/cefe12bc2bcfffab5192ab3736516ef3d71e2e55129304b85c46ed0e1c411bee.mp3'
import grammarAudio7 from '../assets/quiz-audio/af2c8ed6667bb76e7a7c9a1ccb38ed9c94dd550d6382d8189839808b7b1433ca.mp3'
import grammarAudio8 from '../assets/quiz-audio/9183be73dbe5b878dcebdb8fde242b1ece87142085608b121b1d09bb45e69cd2.mp3'
import grammarAudio9 from '../assets/quiz-audio/f42b8b186674484d77cf828e4ee39fa7b25d4c58331738c817a7842b17912373.mp3'
import grammarAudio10 from '../assets/quiz-audio/fe36b9d8ebc3ba031c585eb6f3612f96957dee585a612bd561e5219f844a48a7.mp3'
import grammarAudio11 from '../assets/quiz-audio/4eef39a283b17b2a2dd66fbd0dc7b4597a79731b1f63c5c9d866b0db81c33f9a.mp3'
import grammarAudio12 from '../assets/quiz-audio/3973ac5fe9131989ed61b52b73436d0a92d441d6b969072cc7f500bb5c42d68d.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a2-06.module'
import quiz from './a2-06.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a2-06-q01.prompt',
      text: 'My back ___ every time I bend down.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-06-q01.completion',
      text: 'My back hurts every time I bend down.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-06-q02.prompt',
      text: 'Both my feet ___ after work.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-06-q02.completion',
      text: 'Both my feet hurt after work.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-06-q03.prompt',
      text: 'I’d like to ___ an appointment.',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-06-q03.completion',
      text: 'I’d like to make an appointment.',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-06-q04.prompt',
      text: 'When did the pain ___ yesterday?',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-06-q04.completion',
      text: 'When did the pain start yesterday?',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-06-q05.prompt',
      text: 'Could you ___ the time, please?',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-06-q05.completion',
      text: 'Could you confirm the time, please?',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-06-q06.prompt',
      text: 'My appointment is ___ half past three.',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-06-q06.completion',
      text: 'My appointment is at half past three.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
