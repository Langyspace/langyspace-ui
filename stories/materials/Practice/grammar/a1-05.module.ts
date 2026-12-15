import grammarAudio1 from '../assets/quiz-audio/57facddd042e747e0b9b1e6baefe614f05121f901b143bb4913c5a50e6599dcd.mp3'
import grammarAudio2 from '../assets/quiz-audio/865008ea57a1f95ccad73bda7de790c707052fba2af24146f7d29d7c3c280ffb.mp3'
import grammarAudio3 from '../assets/quiz-audio/1f1997beca2e7c908f036fa9ded778a030889bc6faed166b8dcdcfbe62c7cb9b.mp3'
import grammarAudio4 from '../assets/quiz-audio/dba5645e7cabbc868650bb054d23fa44c74845ed5ee5a2d52f12c63f87f59d57.mp3'
import grammarAudio5 from '../assets/quiz-audio/e48e399eb599eee3eab993dd34596e7552635c5e95d637828258d4039cb7a59f.mp3'
import grammarAudio6 from '../assets/quiz-audio/c260d16b398cafb3b4ff5ec372525e42e9de067acd46162b05b5ed9dc0c6a4b0.mp3'
import grammarAudio7 from '../assets/quiz-audio/c7442d4354c7e67272f193fdcecc45dc5d167ee21c5e7a86e994a558538a8a3b.mp3'
import grammarAudio8 from '../assets/quiz-audio/9b2c197ed681945f839412654c24bee389889596a5ca45c37c0f8ce385247357.mp3'
import grammarAudio9 from '../assets/quiz-audio/b95667f2495e7e3134a7198988ae1eb40634a579dcca363024ef0e6be03cfa9f.mp3'
import grammarAudio10 from '../assets/quiz-audio/e1b68f1a4683fe94473674baa525916748e7d89fe96700432d49f5e81a9e1bc6.mp3'
import grammarAudio11 from '../assets/quiz-audio/236af12765c3f144bc5a417fac5ef1dcf01b30a4f6b3dc16453f6d843f03b54c.mp3'
import grammarAudio12 from '../assets/quiz-audio/c86c6baf8ffeb357b7092ded50c48367d9f630b5b50e209fc81b66f239803b97.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-05.module'
import quiz from './a1-05.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-05-q01.prompt',
      text: 'I ___ bananas.',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-05-q01.completion',
      text: 'I like bananas.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-05-q02.prompt',
      text: 'She ___ fresh tomatoes.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-05-q02.completion',
      text: 'She likes fresh tomatoes.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-05-q03.prompt',
      text: 'Do you ___ grapes?',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-05-q03.completion',
      text: 'Do you like grapes?',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-05-q04.prompt',
      text: 'My dad doesn’t ___ onions.',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-05-q04.completion',
      text: 'My dad doesn’t like onions.',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-05-q05.prompt',
      text: 'How much ___ these apples?',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-05-q05.completion',
      text: 'How much are these apples?',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-05-q06.prompt',
      text: 'What fruit ___ your sister like?',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-05-q06.completion',
      text: 'What fruit does your sister like?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
