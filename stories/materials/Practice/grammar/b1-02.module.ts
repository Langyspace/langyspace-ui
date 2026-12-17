import grammarAudio1 from '../assets/quiz-audio/182c2c90f5fce3a2f47edd826236742d08ec741bee547edfba10dc1dbd825e22.mp3'
import grammarAudio2 from '../assets/quiz-audio/0471ad2aec3b8475300f0341aa80f4a6659f7cd0c7fbe6571f209dc844febcc6.mp3'
import grammarAudio3 from '../assets/quiz-audio/a2ca8c955b188cf626d75aeac72669ac1225e7354f135724f72685aa898604c2.mp3'
import grammarAudio4 from '../assets/quiz-audio/19dd1f473886fa1ef78df4f7fa2d61825ca5faae07e8d109d8bbb467a97fb276.mp3'
import grammarAudio5 from '../assets/quiz-audio/7470353c9e56357928932e729dbee044510ae6bcb73a32455daef56b3d7f68fa.mp3'
import grammarAudio6 from '../assets/quiz-audio/206a910f60680bb6dfc6f3b2c661fa1607f0e1f2e6d457f6c4f98cb0ccdc6415.mp3'
import grammarAudio7 from '../assets/quiz-audio/ff9f01c9da285a46e3c525b1a31fabab23f2e178ea8f8a3d147be68c7169f4fd.mp3'
import grammarAudio8 from '../assets/quiz-audio/c60d93a8b2b3b1a81f7ea70de65efb09c6759915e33a9a96b1c63fd5c7e819bb.mp3'
import grammarAudio9 from '../assets/quiz-audio/ad4fd8bbfc37072bae5105d5f18f06295e64b4ddcef19f9462a91687e1fcd771.mp3'
import grammarAudio10 from '../assets/quiz-audio/9d1a43b0f47cbd30b5d3f7f6f7c77433193b197fc64c8b2a3392d845436af082.mp3'
import grammarAudio11 from '../assets/quiz-audio/25dc805649287f9ccb116a51517d084261c7121e75ddfd3c7713b8414cff2374.mp3'
import grammarAudio12 from '../assets/quiz-audio/7747f83b71234e615139eeb869a90d24a0540e6fd631c603d5d3fad59f82ee24.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b1-02.module'
import quiz from './b1-02.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b1-02-q01.prompt',
      text: 'There used to ___ a cinema here.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-02-q01.completion',
      text: 'There used to be a cinema here.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-02-q02.prompt',
      text: 'My neighbours used to ___ a small bakery.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-02-q02.completion',
      text: 'My neighbours used to run a small bakery.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-02-q03.prompt',
      text: 'Did you use to ___ here?',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-02-q03.completion',
      text: 'Did you use to live here?',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-02-q04.prompt',
      text: 'We didn’t use to ___ a park nearby.',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-02-q04.completion',
      text: 'We didn’t use to have a park nearby.',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-02-q05.prompt',
      text: 'Did the old market use to ___ here?',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-02-q05.completion',
      text: 'Did the old market use to stand here?',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-02-q06.prompt',
      text: 'This café used to ___ a post office.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-02-q06.completion',
      text: 'This café used to be a post office.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
