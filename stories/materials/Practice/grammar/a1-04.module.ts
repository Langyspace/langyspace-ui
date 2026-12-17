import grammarAudio1 from '../assets/quiz-audio/4ba7dc617182b48b2dac0bd07ae48551c533ed0b45243894462ebef436bf2a72.mp3'
import grammarAudio2 from '../assets/quiz-audio/76daa366e6783e960d78352446f8480c390060aa57b2af0a71728c51e9c1c829.mp3'
import grammarAudio3 from '../assets/quiz-audio/ae074d51d1daf3e9b942076bd7dea9f956e8aad3b4b149276aceb4aee66185de.mp3'
import grammarAudio4 from '../assets/quiz-audio/68b03719a827965b542d6ecd1002ca3a510510d685835f07c4f28605e3310a9a.mp3'
import grammarAudio5 from '../assets/quiz-audio/4f833c89d29281958fb6b044060737c76f5eada0078b7adfd73af2fd3c421440.mp3'
import grammarAudio6 from '../assets/quiz-audio/5bc2c3a0f462ca4d72742ca9e8241254b38a0120aaa93ade3b4e7fb36336ec46.mp3'
import grammarAudio7 from '../assets/quiz-audio/0bba57f15c7fde1c4918a2f8c6e273b092d3f39ea8ddadc95b048a99fc50526b.mp3'
import grammarAudio8 from '../assets/quiz-audio/b5b39e4ae85be33767a0629acce63d4de43217e87c2604c319fe670a01b4bb72.mp3'
import grammarAudio9 from '../assets/quiz-audio/f89a77a61db539c206e80cc068c5d0bd30a910d75297ba6e8b5edb623d992950.mp3'
import grammarAudio10 from '../assets/quiz-audio/d75be3177499c62799d510aa906dc1f9a8c61a012a36604206d367aca2b1cae0.mp3'
import grammarAudio11 from '../assets/quiz-audio/7e884f065375f62089487c4a0e82005a63742461fab5a963843d71e9593e509d.mp3'
import grammarAudio12 from '../assets/quiz-audio/b61343c1da8685d8945730737b260506b22287381f22ced3138fea8a8c474449.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-04.module'
import quiz from './a1-04.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-04-q01.prompt',
      text: 'I get up ___ seven.',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-04-q01.completion',
      text: 'I get up at seven.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-04-q02.prompt',
      text: 'She ___ work at nine.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-04-q02.completion',
      text: 'She starts work at nine.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-04-q03.prompt',
      text: 'We play football ___ Fridays.',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-04-q03.completion',
      text: 'We play football on Fridays.',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-04-q04.prompt',
      text: 'He doesn’t ___ on Sundays.',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-04-q04.completion',
      text: 'He doesn’t work on Sundays.',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-04-q05.prompt',
      text: 'I study ___ the morning.',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-04-q05.completion',
      text: 'I study in the morning.',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-04-q06.prompt',
      text: 'My class starts ___ six on Mondays.',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-04-q06.completion',
      text: 'My class starts at six on Mondays.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
