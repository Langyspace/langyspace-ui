import grammarAudio1 from '../assets/quiz-audio/407b6ce014e790f2ac523bc001f5e37695d3e112f994bcd5d18aa23eccbfbc2f.mp3'
import grammarAudio2 from '../assets/quiz-audio/98c9332eaa285c0c681713eb131c9b98f59c4983da24f2723dbb64e258f47f2c.mp3'
import grammarAudio3 from '../assets/quiz-audio/e13d5f3d0f4bd5fb88a8fcf088d64e8966f7ac78137cda1c49e3d73be2a970d5.mp3'
import grammarAudio4 from '../assets/quiz-audio/2d5786ccbd8bf93b62890b30780a55297c54971d86c053bb0fa493c9e2143de3.mp3'
import grammarAudio5 from '../assets/quiz-audio/e47c0ad6306ccc2430355930bf86730180b652e87d0db3aad981b85819c0b9d1.mp3'
import grammarAudio6 from '../assets/quiz-audio/0b87c6fa2b950ab7f62d970e2be37d2d2d9872a1be4522f8a3ac3a7407c7f44c.mp3'
import grammarAudio7 from '../assets/quiz-audio/828bd3c136b8f2899ac1dd8cd317924c7aee8b44afd1c342d206d2604f6d1954.mp3'
import grammarAudio8 from '../assets/quiz-audio/1c1d716f2de1f812f95455ce0c7c81c5b2ea72ca6e3328bed0addaa01f83f19a.mp3'
import grammarAudio9 from '../assets/quiz-audio/a370d5c54b1278df540233e61a006a83d1ff59bd1ea3e299185cddbd0e9564d2.mp3'
import grammarAudio10 from '../assets/quiz-audio/09fa90e9152df91de3a6c4e5741221020b06f9c11d604721a64c177916ccdc4f.mp3'
import grammarAudio11 from '../assets/quiz-audio/9823035d8c9acaf8e9f18ea836e04edebb6a0f600304bb4aedbfa22ed3a106fa.mp3'
import grammarAudio12 from '../assets/quiz-audio/2fbc29aa303ee94f7f7f856931409303e8f23e1eee5246d7fb6b21dbe4eeb0ee.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-03.module'
import quiz from './a1-03.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-03-q01.prompt',
      text: 'This ___ my sister.',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-03-q01.completion',
      text: 'This is my sister.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-03-q02.prompt',
      text: 'These ___ my parents.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-03-q02.completion',
      text: 'These are my parents.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-03-q03.prompt',
      text: 'Who ___ this?',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-03-q03.completion',
      text: 'Who is this?',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-03-q04.prompt',
      text: 'Are ___ your cousins?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-03-q04.completion',
      text: 'Are these your cousins?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-03-q05.prompt',
      text: 'My brother ___ a teacher.',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-03-q05.completion',
      text: 'My brother is a teacher.',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-03-q06.prompt',
      text: 'Who ___ they?',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-03-q06.completion',
      text: 'Who are they?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
