import grammarAudio1 from '../assets/quiz-audio/9b17e55677d3c4362a4a0875fb3c67c61a6f642bc4cfab967ebbf35c8e9d60f3.mp3'
import grammarAudio2 from '../assets/quiz-audio/33b5c91bf647ede75f9f0d3b33c075bb087813070d0c343c79f7006c5b0bb00a.mp3'
import grammarAudio3 from '../assets/quiz-audio/5622cd4fb40d090e89c313edef8bb45cac4902e7b2906136ef3ec1b11aa1217f.mp3'
import grammarAudio4 from '../assets/quiz-audio/50afb7e82e890a5d83e262f3a564862090f4e8081f9313933b6de574130ae3ce.mp3'
import grammarAudio5 from '../assets/quiz-audio/f054eb02e746583ee6b53c645ddf443b5b5cabfbd3d5806ed31917e0dd31779f.mp3'
import grammarAudio6 from '../assets/quiz-audio/349098062690f5cfe1cc4b2637b944dd675bda7996d9a4f3ecdedd6a9de9ee8e.mp3'
import grammarAudio7 from '../assets/quiz-audio/82b5c33fbf2d9fb5042e10d7617c9120bbf9595417f91d9c46df597ef6b3c298.mp3'
import grammarAudio8 from '../assets/quiz-audio/b2423865b35fa7aa44e12d4f04e2914ec6ca7f8d2d1402164b1aa1e774535519.mp3'
import grammarAudio9 from '../assets/quiz-audio/b41a2213e4c47c23303a890e31b4ce0b930a1d938cba6502ee083b2b6a4aba5b.mp3'
import grammarAudio10 from '../assets/quiz-audio/7a1aca857724cae3fa27248a293489c98230ad630a83ed2fad8ea40feff90dcf.mp3'
import grammarAudio11 from '../assets/quiz-audio/ebc1ff06699061ea641c1cad6cd1f6723e63a659369132b63ecaa19ad2f8069c.mp3'
import grammarAudio12 from '../assets/quiz-audio/5fc09d203134f26ece78a2e3d8c700c3b5cf72cfc8e1e1be523934c07e5a64b4.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-08.module'
import quiz from './a1-08.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-08-q01.prompt',
      text: 'Can I ___ a towel, please?',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-08-q01.completion',
      text: 'Can I have a towel, please?',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-08-q02.prompt',
      text: 'Can you ___ me, please?',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-08-q02.completion',
      text: 'Can you help me, please?',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-08-q03.prompt',
      text: 'I can’t ___ the door.',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-08-q03.completion',
      text: 'I can’t open the door.',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-08-q04.prompt',
      text: 'Can we ___ in now?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-08-q04.completion',
      text: 'Can we check in now?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-08-q05.prompt',
      text: 'My key ___ work.',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-08-q05.completion',
      text: 'My key doesn’t work.',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-08-q06.prompt',
      text: 'Can someone ___ my bag upstairs?',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-08-q06.completion',
      text: 'Can someone take my bag upstairs?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
