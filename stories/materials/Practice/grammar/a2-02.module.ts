import grammarAudio1 from '../assets/quiz-audio/5947e20bcbc47e8bcb52dac47d657d4d0b46ee92eaa3c87c76daf69cb7e99867.mp3'
import grammarAudio2 from '../assets/quiz-audio/dd8e1264b6c6f3514b5b3ebc41bc85972552239d35d9831d98f1e08f5513f2d1.mp3'
import grammarAudio3 from '../assets/quiz-audio/0e554d317de4b8a28d4bb2779361127c569db7f615af08e679bccce679fde783.mp3'
import grammarAudio4 from '../assets/quiz-audio/b64a25bf94e8c21e52965d062301f8d7d97b99252b141dc1116a565b81de1953.mp3'
import grammarAudio5 from '../assets/quiz-audio/e46f824c9c51a8bb37471c7eb46f1e29bd80f239ef2206f726d2a2154b77633a.mp3'
import grammarAudio6 from '../assets/quiz-audio/e00c26fa313ac3cc67f4cbbdfb299a7475404e17bb49b234adf667e3bbca839a.mp3'
import grammarAudio7 from '../assets/quiz-audio/0612ca109b622296f794378c4d1a9807016335d950f196fb2e30c1bf2a9084dd.mp3'
import grammarAudio8 from '../assets/quiz-audio/2ea788853de00b82329dea95f2c7241bd5be8a4cc775a849292fca73a23ba965.mp3'
import grammarAudio9 from '../assets/quiz-audio/55d1c4c52c3f5ef8ea619d0f42f9bb096bea05fba371770e447ee7e56c01e557.mp3'
import grammarAudio10 from '../assets/quiz-audio/f907d257f4052e8c7ade11f8c398f1d1a3674666ed4f5d6e3798881dfae15e8a.mp3'
import grammarAudio11 from '../assets/quiz-audio/4826eb491a3bb2e8be30157643805493aa4b7faaf3596a2c79c45379eb7af5f7.mp3'
import grammarAudio12 from '../assets/quiz-audio/5b9f1f6cf4f5dde499c6cd0b3f2cc92a2ba4f253b3b3db9c00ea41122bd43915.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a2-02.module'
import quiz from './a2-02.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a2-02-q01.prompt',
      text: 'We ___ to the beach last Saturday.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-02-q01.completion',
      text: 'We went to the beach last Saturday.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-02-q02.prompt',
      text: 'What did you ___ there?',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-02-q02.completion',
      text: 'What did you do there?',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-02-q03.prompt',
      text: 'The waves ___ huge.',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-02-q03.completion',
      text: 'The waves were huge.',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-02-q04.prompt',
      text: 'I didn’t ___ in the sea.',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-02-q04.completion',
      text: 'I didn’t swim in the sea.',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-02-q05.prompt',
      text: 'My friends ___ volleyball yesterday.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-02-q05.completion',
      text: 'My friends played volleyball yesterday.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-02-q06.prompt',
      text: 'How ___ your weekend?',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-02-q06.completion',
      text: 'How was your weekend?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
