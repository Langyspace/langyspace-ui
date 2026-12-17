import grammarAudio1 from '../assets/quiz-audio/7515ce2a76c19193bf5d744966086b4c4e6097842ac75f36753f3c438549d3b2.mp3'
import grammarAudio2 from '../assets/quiz-audio/cb272de5c4ce5aef6f05a7d2693e2cf591da38cac7fa079325d06eee814b8543.mp3'
import grammarAudio3 from '../assets/quiz-audio/9af262c6929e9c7d730edf388c0611394b456842951e0b15b2f4b9984241205a.mp3'
import grammarAudio4 from '../assets/quiz-audio/865725050e7afc4e6963de0a2ecfe91b95c40e15b5a00254543ab56baf59ad40.mp3'
import grammarAudio5 from '../assets/quiz-audio/1e4c5d6d8540a0dcbf5740245df454b5169916176165958ea38e7ff202070605.mp3'
import grammarAudio6 from '../assets/quiz-audio/d00fef0a6697d122de964d5979a6592e476e3fa92e51a3fb556c3ca893b32708.mp3'
import grammarAudio7 from '../assets/quiz-audio/f087ed0cbf4a87a0d773ed4a0ffca7094c635d09079a1f5ebd1361adc67692f3.mp3'
import grammarAudio8 from '../assets/quiz-audio/f54a66642af1ed2100f71f73cfbd46094dd5da59fc8b80ea3025508a1a7b2bf9.mp3'
import grammarAudio9 from '../assets/quiz-audio/7e2f321174ebe5b7613aceb9ec982ae0168efa004c2111f7c6e90a8770968e7f.mp3'
import grammarAudio10 from '../assets/quiz-audio/de208f3dbdaaec6d9d1ba9cabd609aef4db6a4f2808e7112cd038ca3b3d830e5.mp3'
import grammarAudio11 from '../assets/quiz-audio/4fd6bec9fd1d499b9722826ad7579b9b75142c21ab893c2aac340db7d3609c70.mp3'
import grammarAudio12 from '../assets/quiz-audio/44668926688e0386a8771ee70a3ce5c4ffd5392a3aa0daec5fa18c5be9cc0294.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a2-07.json'
import asset0 from '../../Course/assets/audio/A207-D81.1.mp3'
import asset1 from '../../Course/assets/audio/A207-D81.2.mp3'
import asset2 from '../../Course/assets/audio/A207-D81.3.mp3'
import asset3 from '../../Course/assets/audio/A207-D81.4.mp3'
import asset4 from '../../Course/assets/audio/A207-D81.5.mp3'
import asset5 from '../../Course/assets/audio/A207-D81.6.mp3'
import asset6 from '../../Course/assets/audio/A207-D81.7.mp3'
import asset7 from '../../Course/assets/audio/A207-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a2-07-q01.prompt',
      text: 'She ___ to book the grill.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-07-q01.completion',
      text: 'She has to book the grill.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-07-q02.prompt',
      text: 'We don’t ___ to bring chairs.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-07-q02.completion',
      text: 'We don’t have to bring chairs.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-07-q03.prompt',
      text: 'You mustn’t ___ the pool at night.',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-07-q03.completion',
      text: 'You mustn’t use the pool at night.',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-07-q04.prompt',
      text: 'Does she ___ to book it?',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-07-q04.completion',
      text: 'Does she have to book it?',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-07-q05.prompt',
      text: 'They ___ leave by ten.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-07-q05.completion',
      text: 'They have to leave by ten.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-07-q06.prompt',
      text: 'Helping is optional, so Ben ___ help.',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-07-q06.completion',
      text: 'Helping is optional, so Ben doesn’t have to help.',
      src: grammarAudio12,
    },
    {
      id: 'a2-07.shadowing.01',
      text: 'I’m new here. Do I have to book the grill?',
      src: asset0,
    },
    {
      id: 'a2-07.shadowing.02',
      text: 'Yes, you have to book it at reception. It’s free.',
      src: asset1,
    },
    {
      id: 'a2-07.shadowing.03',
      text: 'Can we use the pool after dinner?',
      src: asset2,
    },
    {
      id: 'a2-07.shadowing.04',
      text: 'Until eight. You mustn’t use it after that.',
      src: asset3,
    },
    {
      id: 'a2-07.shadowing.05',
      text: 'All right. Do I have to bring my own chairs?',
      src: asset4,
    },
    {
      id: 'a2-07.shadowing.06',
      text: 'No, you don’t have to. There are six chairs by the grill.',
      src: asset5,
    },
    {
      id: 'a2-07.shadowing.07',
      text: 'Great. One more thing: can I take my bike in the lift?',
      src: asset6,
    },
    {
      id: 'a2-07.shadowing.08',
      text: 'Sorry, you can’t. Please leave it in the garage.',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
