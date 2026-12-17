import grammarAudio1 from '../assets/quiz-audio/d18c0f4f234289b847366726b4b2fcb0d145f714d5a17f8708a6ddac9d144206.mp3'
import grammarAudio2 from '../assets/quiz-audio/cbe242807c203b0fb77f4a9ddc6301fff16c79b195a4e6d30b62d445d77c605b.mp3'
import grammarAudio3 from '../assets/quiz-audio/714ae9e1aedf21bc385467385d1b8e14cc7836907453cc694f8b5793eec4aabd.mp3'
import grammarAudio4 from '../assets/quiz-audio/d6c51100e595f285049abc7ed55bdb7d06ee41642b5c21b0b95396ed56b1ba26.mp3'
import grammarAudio5 from '../assets/quiz-audio/d55fa17ff4746da023975b58b4a3ff91261969471fb5198794284fd0897cae3c.mp3'
import grammarAudio6 from '../assets/quiz-audio/f06d86985971604c316b8980ad131481b0a945cd37e481c7654e5a5ae88eecdb.mp3'
import grammarAudio7 from '../assets/quiz-audio/a88aa15b112c347083f4f351f42860ee2fcd6cc0a34df371b4521b976952cb4c.mp3'
import grammarAudio8 from '../assets/quiz-audio/d8e93913752bef19decbd33d773c5e516e27c954b5cc297cf1f72957a55fa1c1.mp3'
import grammarAudio9 from '../assets/quiz-audio/8c37ee7ea8a053a0afc5cb708768a4d0fe238098e06333e1d96dfdb1b22370f9.mp3'
import grammarAudio10 from '../assets/quiz-audio/fc2042d4a0e7a0a7a5e7c70d182c9b5aef1ef8cce6eef640fd3e42822a6b991b.mp3'
import grammarAudio11 from '../assets/quiz-audio/9baada93a54062bdf6ed6b1171d32b99ed9a73bacea161d1f50615ad83a2b715.mp3'
import grammarAudio12 from '../assets/quiz-audio/b991d9010f05e5f136fc3083844752e9d16220c370b1a25bf24a8f65e7b59dec.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a2-05.module'
import quiz from './a2-05.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a2-05-q01.prompt',
      text: 'I’ll ___ that bag for you.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-05-q01.completion',
      text: 'I’ll carry that bag for you.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-05-q02.prompt',
      text: 'We’re going to ___ a van tomorrow.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-05-q02.completion',
      text: 'We’re going to rent a van tomorrow.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-05-q03.prompt',
      text: 'Will you ___ the door for me?',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-05-q03.completion',
      text: 'Will you hold the door for me?',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-05-q04.prompt',
      text: 'She ___ going to help us move.',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-05-q04.completion',
      text: 'She is going to help us move.',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-05-q05.prompt',
      text: 'I won’t ___ you wait.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-05-q05.completion',
      text: 'I won’t make you wait.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-05-q06.prompt',
      text: 'Who’s going to ___ the boxes upstairs?',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-05-q06.completion',
      text: 'Who’s going to take the boxes upstairs?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
