import grammarAudio1 from '../assets/quiz-audio/366c99bb5d22e319774c59720816810ed1509989be23f2f8d5f1a2b7c04d11ea.mp3'
import grammarAudio2 from '../assets/quiz-audio/27e8c5ea6973effe802f08466457e00c73ae4675d448c30a156529f9e527cac9.mp3'
import grammarAudio3 from '../assets/quiz-audio/b45c81e0e967ad0a6d099182a4bc442101574e4986559bbd97988c6faac960a7.mp3'
import grammarAudio4 from '../assets/quiz-audio/0933c114aaf5453e8e1a54921f00c6102417cee9e553e507fa1430168ab71293.mp3'
import grammarAudio5 from '../assets/quiz-audio/2f42e570d4ef69ab05c683dd04bd26ed6d45bc7fc469efc58ad7357a99cb955a.mp3'
import grammarAudio6 from '../assets/quiz-audio/34cfa9d4fe05cf0aa5da5892ccf6be20301900d6145b8bcd954574ab7cecc2b3.mp3'
import grammarAudio7 from '../assets/quiz-audio/f5e226cf3a91119d4b5a2e2a6fdb476abdc867e203dfca1d1d66cecea1248ebd.mp3'
import grammarAudio8 from '../assets/quiz-audio/a1ec581013c050451a00b4bdd6cd6abf27163257fbeaf0b615871a7685886b09.mp3'
import grammarAudio9 from '../assets/quiz-audio/f7b7056d6bdadbcc0840c1c6674a5ca803d651efd0881c9e88aa2c5c0f5fb3b5.mp3'
import grammarAudio10 from '../assets/quiz-audio/547581f9338d36fdba606505baa4addd453e17c2bd904ce9c724068fbd52f113.mp3'
import grammarAudio11 from '../assets/quiz-audio/d69873be3d70d556a14991ead99a4222ce580bea7dfbaf077de39a078fb0b42b.mp3'
import grammarAudio12 from '../assets/quiz-audio/89b885142a67e6d4b6e0f8fb3023ac9e0c07c7a544ba8c700f961b7a4b47074d.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a2-09.json'
import asset0 from '../../Course/assets/audio/A209-D81.1.mp3'
import asset1 from '../../Course/assets/audio/A209-D81.2.mp3'
import asset2 from '../../Course/assets/audio/A209-D81.3.mp3'
import asset3 from '../../Course/assets/audio/A209-D81.4.mp3'
import asset4 from '../../Course/assets/audio/A209-D81.5.mp3'
import asset5 from '../../Course/assets/audio/A209-D81.6.mp3'
import asset6 from '../../Course/assets/audio/A209-D81.7.mp3'
import asset7 from '../../Course/assets/audio/A209-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a2-09-q01.prompt',
      text: 'I’ve lived here ___ 2022.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-09-q01.completion',
      text: 'I’ve lived here since 2022.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-09-q02.prompt',
      text: 'She’s worked here ___ three years.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-09-q02.completion',
      text: 'She’s worked here for three years.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-09-q03.prompt',
      text: 'How long ___ lived here?',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-09-q03.completion',
      text: 'How long have you lived here?',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-09-q04.prompt',
      text: 'When did you ___ here?',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-09-q04.completion',
      text: 'When did you move here?',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-09-q05.prompt',
      text: 'I ___ here in 2022.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-09-q05.completion',
      text: 'I moved here in 2022.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-09-q06.prompt',
      text: 'We’ve been neighbours ___ I moved here.',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-09-q06.completion',
      text: 'We’ve been neighbours since I moved here.',
      src: grammarAudio12,
    },
    {
      id: 'a2-09.shadowing.01',
      text: 'Long time no see! Are you still living in the same city?',
      src: asset0,
    },
    {
      id: 'a2-09.shadowing.02',
      text: 'No, I moved to Porto in 2023.',
      src: asset1,
    },
    {
      id: 'a2-09.shadowing.03',
      text: 'How long have you lived there?',
      src: asset2,
    },
    {
      id: 'a2-09.shadowing.04',
      text: 'Since 2023. I really like it, and I’ve made some good friends.',
      src: asset3,
    },
    {
      id: 'a2-09.shadowing.05',
      text: 'That’s great. Have you taken up any new hobbies?',
      src: asset4,
    },
    {
      id: 'a2-09.shadowing.06',
      text: 'Yes, I started a photography group in 2025.',
      src: asset5,
    },
    {
      id: 'a2-09.shadowing.07',
      text: 'Do you still go every week?',
      src: asset6,
    },
    {
      id: 'a2-09.shadowing.08',
      text: 'I do. We meet on Sundays. What’s changed in your life?',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
