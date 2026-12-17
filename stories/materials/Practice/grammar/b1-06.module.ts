import grammarAudio1 from '../assets/quiz-audio/e6fe89577dc72da09829a040665f14fe84c6bd81d786303607f599f5a1fb3ee4.mp3'
import grammarAudio2 from '../assets/quiz-audio/931dc08bd6fb42342f46dafe813add7bb9368f5e07ae60783842970f1be03f0a.mp3'
import grammarAudio3 from '../assets/quiz-audio/052f369db74f4b2d2884a0c831958c7fa9d9327d2a9b3f339c4fc0c5b5b10f74.mp3'
import grammarAudio4 from '../assets/quiz-audio/dc0d371878f73e652fe16f36a6c6fb9d6bb8e2ad5ed4e3cc6cd666e182aeaf12.mp3'
import grammarAudio5 from '../assets/quiz-audio/01db8746d3a61ee958f0fe32a0090cc5cb2bdb6be9faa9cfe8ed0ea3a1966913.mp3'
import grammarAudio6 from '../assets/quiz-audio/41a90a9037ee57eb82c5370bbe61140b1568b6e38ada0ff54cfbbdc4830e77d2.mp3'
import grammarAudio7 from '../assets/quiz-audio/6eafb98d41bba9030e948729da1b9b5a0b289be15a4636ae584e922b1fa91c26.mp3'
import grammarAudio8 from '../assets/quiz-audio/7d3011f31f6072d4f8fd614412169a75f0cb080ed8f982f99ec400573941d937.mp3'
import grammarAudio9 from '../assets/quiz-audio/44ad2c65abf9c8073de80da6ce4a74a84c6f6994de131f8016c949eac930e1da.mp3'
import grammarAudio10 from '../assets/quiz-audio/d803a2bc5b4696c8696a950e2acb82bf1b455ba3048906e75ca2d8815bce0604.mp3'
import grammarAudio11 from '../assets/quiz-audio/185ea118ccf11d5bd720990620af4f5d6f7094272fb39808cde6ce3979ef2b00.mp3'
import grammarAudio12 from '../assets/quiz-audio/88204b95f55a8116d48ea7b2b610e60486e9c635b0351c1607b5cd2e81488807.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b1-06.module'
import quiz from './b1-06.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b1-06-q01.prompt',
      text: 'If I took the job, I’d ___ closer to work.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-06-q01.completion',
      text: 'If I took the job, I’d move closer to work.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-06-q02.prompt',
      text: 'What would you ___ in my position?',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-06-q02.completion',
      text: 'What would you do in my position?',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-06-q03.prompt',
      text: 'If the pay ___ better, I’d accept.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-06-q03.completion',
      text: 'If the pay were better, I’d accept.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-06-q04.prompt',
      text: 'I wouldn’t take the job if it ___ longer hours.',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-06-q04.completion',
      text: 'I wouldn’t take the job if it meant longer hours.',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-06-q05.prompt',
      text: 'If I were you, I’d ___ about training.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-06-q05.completion',
      text: 'If I were you, I’d ask about training.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-06-q06.prompt',
      text: 'Would you ___ if they offered you a promotion?',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-06-q06.completion',
      text: 'Would you move if they offered you a promotion?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
