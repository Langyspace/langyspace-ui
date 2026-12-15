import grammarAudio1 from '../assets/quiz-audio/318eb9014545b71be50e4f2863f3e3bdb0881463afee2efd7efa891fd1c07229.mp3'
import grammarAudio2 from '../assets/quiz-audio/4b1d522a5b65fce9e9ba0e6faf9bd5916c806934aa86274b42129b97e0a5e0fc.mp3'
import grammarAudio3 from '../assets/quiz-audio/420295b43a823ee878842e248c2b84debab9b11eba82e86be846a2abbb27167e.mp3'
import grammarAudio4 from '../assets/quiz-audio/abd2f9e5eea5f03c3a4552468959f7a13865edd78069deefe4eab3b37b23233a.mp3'
import grammarAudio5 from '../assets/quiz-audio/9ad6775ee0c9087a6138ece3ffb799d55113d9973b777ceec0541d5ffd1186c0.mp3'
import grammarAudio6 from '../assets/quiz-audio/9e1e7205c4c9974e2562143ed8cc41e3fa1592580511346bd1e754c5b299f579.mp3'
import grammarAudio7 from '../assets/quiz-audio/fe212d151af3c067447f9f14091cfcaf005e78bcad8131522e584fd5fe84ca6e.mp3'
import grammarAudio8 from '../assets/quiz-audio/567d85b8ac7750794a3ffdbcef1e0d906ce8edaee16ad1f72e12f79be87de1ce.mp3'
import grammarAudio9 from '../assets/quiz-audio/a6cb2ecef6afc73f39ed1573452d13951def35849fdfee47048c7ab73e891d1d.mp3'
import grammarAudio10 from '../assets/quiz-audio/54d0ec4b27cd5d4bc012da0a694a1a794ac8949df8864078620537a03c288980.mp3'
import grammarAudio11 from '../assets/quiz-audio/2dba74f0303b8de6d223da0bb685e72d9521a79e066516007613d2052f8ff48d.mp3'
import grammarAudio12 from '../assets/quiz-audio/40b418f668b7e88818b92a530d4316bc1e84f6c539b5ebdf305c369d57ca03d9.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b2-03.module'
import quiz from './b2-03.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b2-03-q01.prompt',
      text: 'If I’d ___ in Toronto, I’d live there now.',
      src: grammarAudio1,
    },
    {
      id: 'course-b2-03-q01.completion',
      text: 'If I’d stayed in Toronto, I’d live there now.',
      src: grammarAudio2,
    },
    {
      id: 'course-b2-03-q02.prompt',
      text: 'I’d ___ fluent now if I’d moved abroad as a child.',
      src: grammarAudio3,
    },
    {
      id: 'course-b2-03-q02.completion',
      text: 'I’d be fluent now if I’d moved abroad as a child.',
      src: grammarAudio4,
    },
    {
      id: 'course-b2-03-q03.prompt',
      text: 'If I were more patient, I’d have ___ longer yesterday.',
      src: grammarAudio5,
    },
    {
      id: 'course-b2-03-q03.completion',
      text: 'If I were more patient, I’d have waited longer yesterday.',
      src: grammarAudio6,
    },
    {
      id: 'course-b2-03-q04.prompt',
      text: 'If we’d met earlier, we might ___ neighbours today.',
      src: grammarAudio7,
    },
    {
      id: 'course-b2-03-q04.completion',
      text: 'If we’d met earlier, we might be neighbours today.',
      src: grammarAudio8,
    },
    {
      id: 'course-b2-03-q05.prompt',
      text: 'If I spoke French, I could have ___ that job last year.',
      src: grammarAudio9,
    },
    {
      id: 'course-b2-03-q05.completion',
      text: 'If I spoke French, I could have taken that job last year.',
      src: grammarAudio10,
    },
    {
      id: 'course-b2-03-q06.prompt',
      text: 'I wouldn’t ___ here today if I hadn’t missed that flight.',
      src: grammarAudio11,
    },
    {
      id: 'course-b2-03-q06.completion',
      text: 'I wouldn’t be here today if I hadn’t missed that flight.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
