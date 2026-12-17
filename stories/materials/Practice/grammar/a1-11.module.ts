import grammarAudio1 from '../assets/quiz-audio/10aa1711f8a13639c9f5dbaf05c21f2be1858587dcdf30a5d134d4e768d6fe65.mp3'
import grammarAudio2 from '../assets/quiz-audio/c6b79cf1b55694ce7c3c14d7ecb99d4bd66e5f8658cb4e5630ec1779bf0bc384.mp3'
import grammarAudio3 from '../assets/quiz-audio/135b2a2f7607b866c0b358412aade629f1db330d3a0d38d1d2ead9e25ace550e.mp3'
import grammarAudio4 from '../assets/quiz-audio/3271fae655b0846447065da0e1ae552751cf05ddedde5be257da642190a15562.mp3'
import grammarAudio5 from '../assets/quiz-audio/a5448405c40478ae50e069ee8b5def3abfed7956efc26ab8ba09262b63f253e9.mp3'
import grammarAudio6 from '../assets/quiz-audio/2d3586f1e679fce804d7d3c40697e1faf0d88784ab118f3883e4286fea47d368.mp3'
import grammarAudio7 from '../assets/quiz-audio/0217022b9791ce44f447824cea5950da2a6b319798356dffedee877f64048da9.mp3'
import grammarAudio8 from '../assets/quiz-audio/9ff7bfde92bf486dbae19468bf4710526d28a093494c60a60d1dd96ffd1ac518.mp3'
import grammarAudio9 from '../assets/quiz-audio/d89b84fa0eb469543d7c2d218b7c782e14d3b2515440716dc0f0e888d5b4a93e.mp3'
import grammarAudio10 from '../assets/quiz-audio/620ae47eba22e2145f26db347e3b64ccb3d0e9c51a78d42cedd670fddb215ef4.mp3'
import grammarAudio11 from '../assets/quiz-audio/b92b75ffa80ae830921d45537e019006b8de019fb5cc53109ba936e1443eacf4.mp3'
import grammarAudio12 from '../assets/quiz-audio/dbf210e4dd0bb3d3de01153f9f3bc886fa5e7dfa38451982d89c5ceed49211fc.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-11.module'
import quiz from './a1-11.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-11-q01.prompt',
      text: 'I like ___ blue shirt.',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-11-q01.completion',
      text: 'I like this blue shirt.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-11-q02.prompt',
      text: 'How much are ___ jeans?',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-11-q02.completion',
      text: 'How much are those jeans?',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-11-q03.prompt',
      text: 'That jacket ___ too big.',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-11-q03.completion',
      text: 'That jacket is too big.',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-11-q04.prompt',
      text: 'Can I try ___ shoes on?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-11-q04.completion',
      text: 'Can I try these shoes on?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-11-q05.prompt',
      text: 'Do you have ___ dress in red?',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-11-q05.completion',
      text: 'Do you have that dress in red?',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-11-q06.prompt',
      text: 'How much ___ this pair of socks?',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-11-q06.completion',
      text: 'How much is this pair of socks?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
