import grammarAudio1 from '../assets/quiz-audio/34857c4277a11a0aea98845129a6674babd6761ca5dcd598b2447cbdfe70711e.mp3'
import grammarAudio2 from '../assets/quiz-audio/5de76dc0d84505f2d5a52948791ee306786475e39549b54ca1ed8f9d8bf779e3.mp3'
import grammarAudio3 from '../assets/quiz-audio/9c084fa38bc14f14d397e761b3707a4d2b7d624a6b7fb4243f1c07836659609d.mp3'
import grammarAudio4 from '../assets/quiz-audio/4bf60cf2f818bfb91db019950fdd10691c3407e34de48edc5b22b281ad9ac7ed.mp3'
import grammarAudio5 from '../assets/quiz-audio/d5173def29fe86521c27364e28723565d74892e06371d8749ce495d055f0453c.mp3'
import grammarAudio6 from '../assets/quiz-audio/a0ad3c32a400d307e45596cccf673c95d82de3d930e0ddee468c1e2f122bccb0.mp3'
import grammarAudio7 from '../assets/quiz-audio/9646222cd8cdd8ee351a8dbc1c597da98a7aa5b95c3d455458b1c430a1d18fcc.mp3'
import grammarAudio8 from '../assets/quiz-audio/9e2649b3247ba6b25e12c77e3096c7c69217ff8abf13103dbd7aecacf3d33ee8.mp3'
import grammarAudio9 from '../assets/quiz-audio/b414ea95678bfe072b3888e901b522b6a317e1bc45605265e2844fea00d70e0e.mp3'
import grammarAudio10 from '../assets/quiz-audio/90d4c8ecfa2fb4b1be347de1bddf49cd7692b2c54be95fdfc05df68571da865b.mp3'
import grammarAudio11 from '../assets/quiz-audio/a469fb15d42dc1e104f30aa600d9037e79ac82d9969a3108fac65142afb141e6.mp3'
import grammarAudio12 from '../assets/quiz-audio/b7cd89694413093b32b8cecb44fce9cdf1d1ce92c08a8125d71169ade21f5424.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b2-07.module'
import quiz from './b2-07.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b2-07-q01.prompt',
      text: 'She insisted ___ paying for dinner.',
      src: grammarAudio1,
    },
    {
      id: 'course-b2-07-q01.completion',
      text: 'She insisted on paying for dinner.',
      src: grammarAudio2,
    },
    {
      id: 'course-b2-07-q02.prompt',
      text: 'He suggested ___ the bill.',
      src: grammarAudio3,
    },
    {
      id: 'course-b2-07-q02.completion',
      text: 'He suggested splitting the bill.',
      src: grammarAudio4,
    },
    {
      id: 'course-b2-07-q03.prompt',
      text: 'They promised ___ us back on Friday.',
      src: grammarAudio5,
    },
    {
      id: 'course-b2-07-q03.completion',
      text: 'They promised to pay us back on Friday.',
      src: grammarAudio6,
    },
    {
      id: 'course-b2-07-q04.prompt',
      text: 'She refused ___ any money from us.',
      src: grammarAudio7,
    },
    {
      id: 'course-b2-07-q04.completion',
      text: 'She refused to take any money from us.',
      src: grammarAudio8,
    },
    {
      id: 'course-b2-07-q05.prompt',
      text: 'Why did he insist on ___ the whole bill?',
      src: grammarAudio9,
    },
    {
      id: 'course-b2-07-q05.completion',
      text: 'Why did he insist on covering the whole bill?',
      src: grammarAudio10,
    },
    {
      id: 'course-b2-07-q06.prompt',
      text: 'I suggested ___ a taxi after dinner.',
      src: grammarAudio11,
    },
    {
      id: 'course-b2-07-q06.completion',
      text: 'I suggested not taking a taxi after dinner.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
