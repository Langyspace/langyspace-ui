import grammarAudio1 from '../assets/quiz-audio/703cf086ef45462710170d703c3c9d59326b400abd30576063a042afaa717bf1.mp3'
import grammarAudio2 from '../assets/quiz-audio/18f01f047cd647802f9b1a4d8509e255ba81eac7bef7bebb95c46791f7f78997.mp3'
import grammarAudio3 from '../assets/quiz-audio/d7d4abe1d41698618f354554b35bab6d25bfb7c710e8f072289b830882c14764.mp3'
import grammarAudio4 from '../assets/quiz-audio/623a9980a85922d1f0c4c7fd9598e464caba08384382843fef57f362d04a714c.mp3'
import grammarAudio5 from '../assets/quiz-audio/2d9bc7f6a90f6d33a3c0758da15b857ef13a7c7bfa3506bc03ab2e1a781ad4b6.mp3'
import grammarAudio6 from '../assets/quiz-audio/3e53839ef78f21d792d21224ddbaf8abc073fc3bb132c4802053512e95871fd0.mp3'
import grammarAudio7 from '../assets/quiz-audio/bb0122955e8bb94c623556db58a731b362794c662990df3560815d6b919000f7.mp3'
import grammarAudio8 from '../assets/quiz-audio/66831d8c527cb75203a97ed39b28e2c86303e43375ac8253fb0bd9c210cd9d1f.mp3'
import grammarAudio9 from '../assets/quiz-audio/55158a1e20751d7ed31d2cc7fc0beba8fc620090fa8ce4202990edb345ef8a29.mp3'
import grammarAudio10 from '../assets/quiz-audio/3415517ef7cb3e04973e65a60b21382716c11ddb3ca130a0fca77405b55ed8b0.mp3'
import grammarAudio11 from '../assets/quiz-audio/1c78d5919e81eb4a4428326de6d70a40c861fd45a32081f9ec023fbeb7cd2e34.mp3'
import grammarAudio12 from '../assets/quiz-audio/f409f6608a196261668785d97ced42959f25b47b0180a9eb561b928b7eb4da42.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a2-08.module'
import quiz from './a2-08.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a2-08-q01.prompt',
      text: 'Have you ever ___ to Lisbon?',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-08-q01.completion',
      text: 'Have you ever been to Lisbon?',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-08-q02.prompt',
      text: 'I’ve never ___ a castle.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-08-q02.completion',
      text: 'I’ve never visited a castle.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-08-q03.prompt',
      text: 'When did you ___ there?',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-08-q03.completion',
      text: 'When did you go there?',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-08-q04.prompt',
      text: 'We ___ the old town last summer.',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-08-q04.completion',
      text: 'We explored the old town last summer.',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-08-q05.prompt',
      text: 'Has Ana ever ___ a tram?',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-08-q05.completion',
      text: 'Has Ana ever taken a tram?',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-08-q06.prompt',
      text: 'What did she ___ on her first trip?',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-08-q06.completion',
      text: 'What did she see on her first trip?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
