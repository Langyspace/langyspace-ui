import grammarAudio1 from '../assets/quiz-audio/cbfc5fa0d29489e5afb07092f83b5c33e521a313bfbf1d40411c7674d12ae48a.mp3'
import grammarAudio2 from '../assets/quiz-audio/1ded8ff0ca9861b279d8223cda573d672125c6c1a5b3126a37759ccd7ddf9638.mp3'
import grammarAudio3 from '../assets/quiz-audio/9bf1b41a80cc66d54a012748208c696b2bbf8b9fdb92d001ae6e41112426b985.mp3'
import grammarAudio4 from '../assets/quiz-audio/9ffaee1312851700f3f3f0bd3519523e6f2108b5017a4fd0b1a0acc774682a37.mp3'
import grammarAudio5 from '../assets/quiz-audio/0ab2e9cefd9ec709bafa77d4ed39302f90c312f599a0f49983422be27374f1a4.mp3'
import grammarAudio6 from '../assets/quiz-audio/49b808bfaba77ea77332cfc40ae775cd7db63d7d27ab7228737992998cbc436f.mp3'
import grammarAudio7 from '../assets/quiz-audio/a6f358d6d419b0bebc6cea9f64c782e4cb59d7755919334db51a8d40bc5962ec.mp3'
import grammarAudio8 from '../assets/quiz-audio/8b49481696871661e83bb0ad09a7a0630df7e1350751d5e5d4ac15003b7a703c.mp3'
import grammarAudio9 from '../assets/quiz-audio/3fd83a82c4f208a7637a66f45ec6b9f6e9c7ba0a0ad78c98d0d227320b2f72bc.mp3'
import grammarAudio10 from '../assets/quiz-audio/c823e13b7c677f4e89765245ac1694565f46deec112f78c4235b36ce7ce9c5e3.mp3'
import grammarAudio11 from '../assets/quiz-audio/99cdeab9802470709d608a77de5a32ab882a6fc9baa3e5742b83388ba56b636c.mp3'
import grammarAudio12 from '../assets/quiz-audio/da29bdf273ada91420210cf93525936d92a3ab112b8280fb1351a216110fa820.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-06.module'
import quiz from './a1-06.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    { id: 'course-a1-06-q01.prompt', text: 'I ___ a cat.', src: grammarAudio1 },
    {
      id: 'course-a1-06-q01.completion',
      text: 'I have a cat.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-06-q02.prompt',
      text: 'My dog ___ a red bed.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-06-q02.completion',
      text: 'My dog has a red bed.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-06-q03.prompt',
      text: 'We ___ two bedrooms.',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-06-q03.completion',
      text: 'We have two bedrooms.',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-06-q04.prompt',
      text: 'Does your flat ___ a balcony?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-06-q04.completion',
      text: 'Does your flat have a balcony?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-06-q05.prompt',
      text: 'My cat doesn’t ___ a bed.',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-06-q05.completion',
      text: 'My cat doesn’t have a bed.',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-06-q06.prompt',
      text: 'The cats in my house ___ long tails.',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-06-q06.completion',
      text: 'The cats in my house have long tails.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
