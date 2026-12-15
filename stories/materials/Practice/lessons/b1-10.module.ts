import grammarAudio1 from '../assets/quiz-audio/87042522242e5fafc731711bc3762477539a42b5be8431a37b6b745fc54662b0.mp3'
import grammarAudio2 from '../assets/quiz-audio/0781caccaf34db4104486c4e0b89b239f9e4616d2ec76de5bbc16a6a2a4362ab.mp3'
import grammarAudio3 from '../assets/quiz-audio/2ccf564faea7b27d9d8c1eb16c6a750da8419733806fc66a0a0aa607a98bf40d.mp3'
import grammarAudio4 from '../assets/quiz-audio/00dfc1a460cb8dff7ef6e03b0513d8f003984b017412098b05a3da825adc4cf4.mp3'
import grammarAudio5 from '../assets/quiz-audio/e7a3c87b491cb021b7e7edfdfc60187a27f3a0346e6ed52acac27a29c2eca24a.mp3'
import grammarAudio6 from '../assets/quiz-audio/95fac15ee1f455d6325ce13e9ac885708d705457a2c3d5794d475e7bf50d57d9.mp3'
import grammarAudio7 from '../assets/quiz-audio/b49afb174c014df5b6ac11750324269e3bde3e787557a4b9bdd6de3787e0f7b4.mp3'
import grammarAudio8 from '../assets/quiz-audio/1c86797270f2b4d28a946954d3cc2bec8ad72f085ef9313a4f29c49fb3f193b1.mp3'
import grammarAudio9 from '../assets/quiz-audio/dd2ed906ed1f356042d2a593b5332907c8b0e749a5707af1f0a5884c3b693e82.mp3'
import grammarAudio10 from '../assets/quiz-audio/365a3b92a21636da374779d894a9eac2e61fc6cccd01fa20cba1f657384958e4.mp3'
import grammarAudio11 from '../assets/quiz-audio/4a0b4ac486b2282138c12f54e6fd63569429a2689f5e577c2031de253f633837.mp3'
import grammarAudio12 from '../assets/quiz-audio/480a2fec817d00813e11ff91a65421a6a042b8b1033bc4ba0e174c3ca1b86c87.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b1-10.json'
import asset0 from '../../Course/assets/audio/B110-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B110-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B110-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B110-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B110-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B110-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B110-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B110-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b1-10-q01.prompt',
      text: 'Could you tell me where ___ on this map?',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-10-q01.completion',
      text: 'Could you tell me where the exit is on this map?',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-10-q02.prompt',
      text: 'Do you know if ___ included?',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-10-q02.completion',
      text: 'Do you know if the tour is included?',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-10-q03.prompt',
      text: 'Do you know when ___ today?',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-10-q03.completion',
      text: 'Do you know when it closes today?',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-10-q04.prompt',
      text: 'Where ___ on this map?',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-10-q04.completion',
      text: 'Where is the exit on this map?',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-10-q05.prompt',
      text: 'Could you tell me where ___ leave my bag?',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-10-q05.completion',
      text: 'Could you tell me where I can leave my bag?',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-10-q06.prompt',
      text: 'Do you know if ___ available?',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-10-q06.completion',
      text: 'Do you know if tickets are available?',
      src: grammarAudio12,
    },
    {
      id: 'b1-10.shadowing.01',
      text: 'Could you tell me where the guided tour starts?',
      src: asset0,
    },
    {
      id: 'b1-10.shadowing.02',
      text: 'At the reception desk at ten. The talk is later, at eleven thirty.',
      src: asset1,
    },
    {
      id: 'b1-10.shadowing.03',
      text: 'Do you know if the tour is included in the entrance fee?',
      src: asset2,
    },
    {
      id: 'b1-10.shadowing.04',
      text: 'The standard tour is included. The special workshop costs extra.',
      src: asset3,
    },
    {
      id: 'b1-10.shadowing.05',
      text: 'Thanks. Could you tell me where I can leave my bag?',
      src: asset4,
    },
    {
      id: 'b1-10.shadowing.06',
      text: 'There’s a cloakroom on the ground floor, beside the information point.',
      src: asset5,
    },
    {
      id: 'b1-10.shadowing.07',
      text: 'And is the talk still in room two?',
      src: asset6,
    },
    {
      id: 'b1-10.shadowing.08',
      text: 'That’s what the timetable says. Please check the board before you go.',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
