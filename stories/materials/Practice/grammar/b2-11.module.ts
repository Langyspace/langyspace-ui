import grammarAudio1 from '../assets/quiz-audio/2a89404a22772acd9b2272f21242dfca9ed75d38731d3f89c7d8f0cf9c710620.mp3'
import grammarAudio2 from '../assets/quiz-audio/afeae99088178c24e70053eeb2be11664eae68e2f49998003386413a95773402.mp3'
import grammarAudio3 from '../assets/quiz-audio/30e1502cb86c6679b10aaa1ea2c70ebc2316302664bb5681c4749898564a2d98.mp3'
import grammarAudio4 from '../assets/quiz-audio/89219104aac6dee49743dfbfdb162e4996901140971b1a509af93433d83f2763.mp3'
import grammarAudio5 from '../assets/quiz-audio/4619a3db628f72de4a3fffc9d4f51dbc24bb5060097027d3838c7825c876c2cc.mp3'
import grammarAudio6 from '../assets/quiz-audio/f60520b097fb7bf8113c44c1d555fd760be99d7ac87fe235a519e58e1792054a.mp3'
import grammarAudio7 from '../assets/quiz-audio/7933de7dece32d488038ba53617544f9ee3dc67ab972cc38df9c3227b97ef309.mp3'
import grammarAudio8 from '../assets/quiz-audio/291213667e28f2b73ba495c4c75c11324e747ebf6e3fb489a722a17dd9ebd71d.mp3'
import grammarAudio9 from '../assets/quiz-audio/d3c0a904bfe51d3a2c14ec1a6d4d30d9b8dc05841399597dfddb2538db89da7d.mp3'
import grammarAudio10 from '../assets/quiz-audio/3ad28c428edde0d4f2a2b464acdeaffe427838d8ccd283c9d9a44e3d1bb0d1a1.mp3'
import grammarAudio11 from '../assets/quiz-audio/701f084c7895d9f71e4e456a3dc514a034d8e3164a1bedb8015a5dd2667ff470.mp3'
import grammarAudio12 from '../assets/quiz-audio/34b4955d6c97b17403d3dd2815bd2c2aba2615ddb12c0d11e3f6bb1cef46c669.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b2-11.module'
import quiz from './b2-11.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b2-11-q01.prompt',
      text: 'I’d suggest ___ shorter updates.',
      src: grammarAudio1,
    },
    {
      id: 'course-b2-11-q01.completion',
      text: 'I’d suggest sending shorter updates.',
      src: grammarAudio2,
    },
    {
      id: 'course-b2-11-q02.prompt',
      text: 'We could save time ___ everyone reads the notes.',
      src: grammarAudio3,
    },
    {
      id: 'course-b2-11-q02.completion',
      text: 'We could save time provided everyone reads the notes.',
      src: grammarAudio4,
    },
    {
      id: 'course-b2-11-q03.prompt',
      text: 'Having ___ that, we still need time for questions.',
      src: grammarAudio5,
    },
    {
      id: 'course-b2-11-q03.completion',
      text: 'Having said that, we still need time for questions.',
      src: grammarAudio6,
    },
    {
      id: 'course-b2-11-q04.prompt',
      text: 'What if we ___ the new format for a week?',
      src: grammarAudio7,
    },
    {
      id: 'course-b2-11-q04.completion',
      text: 'What if we tried the new format for a week?',
      src: grammarAudio8,
    },
    {
      id: 'course-b2-11-q05.prompt',
      text: 'We need someone responsible ___ answering questions.',
      src: grammarAudio9,
    },
    {
      id: 'course-b2-11-q05.completion',
      text: 'We need someone responsible for answering questions.',
      src: grammarAudio10,
    },
    {
      id: 'course-b2-11-q06.prompt',
      text: 'I’d be open to ___ it for a month.',
      src: grammarAudio11,
    },
    {
      id: 'course-b2-11-q06.completion',
      text: 'I’d be open to testing it for a month.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
