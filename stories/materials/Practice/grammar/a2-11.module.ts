import grammarAudio1 from '../assets/quiz-audio/75aaed351bd42877e1c3894b5e12e6c4cd3171f8fb8fa803854f532422c8cc29.mp3'
import grammarAudio2 from '../assets/quiz-audio/6e1e0b7111a5061143b7bc31e0363d7424fd507741cf0679dbd925639edc0338.mp3'
import grammarAudio3 from '../assets/quiz-audio/9d47683bce272324a061dc8eba048ac990ebf125e325f4c97e01bfd001defe1a.mp3'
import grammarAudio4 from '../assets/quiz-audio/18a2a79b3a9d64416d73e88f38f1863892e787f9c1b83a48ab9c0c53c9b437c8.mp3'
import grammarAudio5 from '../assets/quiz-audio/b92c276cde6152a4f26f2b5374658a7415e4818ef15fc8337c0f76a33751462a.mp3'
import grammarAudio6 from '../assets/quiz-audio/e15077e7123ef606fd508885a6385b7d750f47c041252593865410b6a12d713f.mp3'
import grammarAudio7 from '../assets/quiz-audio/432734d73a32c742bf45429f48c4addc524594a547bebef6496a175f5de4cebf.mp3'
import grammarAudio8 from '../assets/quiz-audio/68221e55b1ced3225f8c25b568a02b1e30c2a01aa019ad7358177395cf5c9c1f.mp3'
import grammarAudio9 from '../assets/quiz-audio/91b9f9f1c4a79390ec59e5b37b8d09dd279581d4c765415ae3bb2c120e508581.mp3'
import grammarAudio10 from '../assets/quiz-audio/fed7991946ea2059a841466db8c526431cfa52025000ce28ec5dab9a8d291a53.mp3'
import grammarAudio11 from '../assets/quiz-audio/8e4a3a5617736e918c89ff11304e434a4cad9a2ec6a559965b72d002d7518326.mp3'
import grammarAudio12 from '../assets/quiz-audio/eacafb84bcb9d806a230ec94d2b47c2310db9b92b23c4195c03fc73b0ec9d9d1.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a2-11.module'
import quiz from './a2-11.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a2-11-q01.prompt',
      text: 'If it ___, we’ll eat inside.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-11-q01.completion',
      text: 'If it rains, we’ll eat inside.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-11-q02.prompt',
      text: 'We’ll go hiking if the sun ___ out.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-11-q02.completion',
      text: 'We’ll go hiking if the sun comes out.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-11-q03.prompt',
      text: 'If it doesn’t ___, we’ll have a picnic.',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-11-q03.completion',
      text: 'If it doesn’t rain, we’ll have a picnic.',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-11-q04.prompt',
      text: 'What ___ if the park closes?',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-11-q04.completion',
      text: 'What will we do if the park closes?',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-11-q05.prompt',
      text: 'We won’t ___ outside if it’s cold.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-11-q05.completion',
      text: 'We won’t sit outside if it’s cold.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-11-q06.prompt',
      text: 'If the buses ___ running, we can walk.',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-11-q06.completion',
      text: 'If the buses stop running, we can walk.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
