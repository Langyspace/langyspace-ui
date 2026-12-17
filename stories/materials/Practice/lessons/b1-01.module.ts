import grammarAudio1 from '../assets/quiz-audio/f5da9b681c9ff1008a970432652bfca5a8a6287238ed5aec4aa08ae767ed0794.mp3'
import grammarAudio2 from '../assets/quiz-audio/5b2583d07ad5deefffffd9c6631c76addda33c7c8e68358b99606596fd3d245b.mp3'
import grammarAudio3 from '../assets/quiz-audio/692f5e4a4187b6b52835892b77ff13b52746587e93bfc00624a8fec4a2e9624a.mp3'
import grammarAudio4 from '../assets/quiz-audio/9250c0cfbe4e6a3a748d4792580bbae00d5145e4a802f61ebd50b7f19e70d6d6.mp3'
import grammarAudio5 from '../assets/quiz-audio/029c93d0b25499582799c23290b90b133e8359bc5689dd7f027bd3d4319137a2.mp3'
import grammarAudio6 from '../assets/quiz-audio/48f5722412d4c4fcecd0cc5b1e755a2b44431ed839aad86456820e2c3eb9229f.mp3'
import grammarAudio7 from '../assets/quiz-audio/c22a8d1d45188ad68bc30979a244b707341378bef3930b0f8844f433588de8b9.mp3'
import grammarAudio8 from '../assets/quiz-audio/1797c7bff1d0d2eadbcc2eeeeea5a05e998875d7e74b11668593e1f8f7a62cde.mp3'
import grammarAudio9 from '../assets/quiz-audio/07024f27d72d28f568e5e60937af3a7825329ca7315057e69f6b65f346c6305e.mp3'
import grammarAudio10 from '../assets/quiz-audio/bdc208707ae97f10d177bbfa69e81c6f7805c0913d2e00ed9c001da65b6cba04.mp3'
import grammarAudio11 from '../assets/quiz-audio/e76d7a1585ea11f684dcb9a1c9c32d453f4ff73c59e05b38abcd31a7fc012583.mp3'
import grammarAudio12 from '../assets/quiz-audio/ab791126f171d112596108769644db26e6a6d7cd450b5c699037d798f59db92b.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b1-01.json'
import asset0 from '../../Course/assets/audio/legacy-B101-D.1.mp3'
import asset1 from '../../Course/assets/audio/legacy-B101-D.2.mp3'
import asset2 from '../../Course/assets/audio/legacy-B101-D.3.mp3'
import asset3 from '../../Course/assets/audio/legacy-B101-D.4.mp3'
import asset4 from '../../Course/assets/audio/legacy-B101-D.5.mp3'
import asset5 from '../../Course/assets/audio/legacy-B101-D.6.mp3'
import asset6 from '../../Course/assets/audio/legacy-B101-D.7.mp3'
import asset7 from '../../Course/assets/audio/legacy-B101-D.8.mp3'
import asset8 from '../../Course/assets/audio/legacy-B101-D.9.mp3'
import asset9 from '../../Course/assets/audio/legacy-B101-D.10.mp3'
import asset10 from '../../Course/assets/audio/legacy-B101-D.11.mp3'
import asset11 from '../assets/characters/kim.webp'
import asset12 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b1-01-q01.prompt',
      text: 'I’ve been ___ all morning.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-01-q01.completion',
      text: 'I’ve been painting all morning.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-01-q02.prompt',
      text: 'She has been ___ to work lately.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-01-q02.completion',
      text: 'She has been cycling to work lately.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-01-q03.prompt',
      text: 'I’ve ___ all three emails.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-01-q03.completion',
      text: 'I’ve sent all three emails.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-01-q04.prompt',
      text: 'How long ___ been baking?',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-01-q04.completion',
      text: 'How long have you been baking?',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-01-q05.prompt',
      text: 'He’s been working here ___ a month.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-01-q05.completion',
      text: 'He’s been working here for a month.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-01-q06.prompt',
      text: 'How many rooms have you ___ so far?',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-01-q06.completion',
      text: 'How many rooms have you finished so far?',
      src: grammarAudio12,
    },
    {
      id: 'b1-01.shadowing.01',
      text: 'Hi, Ana! I’m back! Wow… your living room is blue!',
      src: asset0,
    },
    {
      id: 'b1-01.shadowing.02',
      text: 'Welcome back! Yeah, I’ve been painting all week.',
      src: asset1,
    },
    {
      id: 'b1-01.shadowing.03',
      text: 'It’s great! Have you finished?',
      src: asset2,
    },
    {
      id: 'b1-01.shadowing.04',
      text: 'Almost. I’ve painted both rooms, the living room and the kitchen. The bedroom is next.',
      src: asset3,
    },
    {
      id: 'b1-01.shadowing.05',
      text: 'And your shoes! Have you been running?',
      src: asset4,
    },
    {
      id: 'b1-01.shadowing.06',
      text: 'Yes! I’ve been running every morning for two weeks.',
      src: asset5,
    },
    {
      id: 'b1-01.shadowing.07',
      text: 'Every morning? Wow. And there’s a cake on the table. You’ve even been baking!',
      src: asset6,
    },
    {
      id: 'b1-01.shadowing.08',
      text: 'Ha! Yes. I’ve baked three cakes this week. Anyway, how was Korea?',
      src: asset7,
    },
    {
      id: 'b1-01.shadowing.09',
      text: 'Great! I visited my family and ate a lot. But I have jet lag. I’ve been sleeping all day!',
      src: asset8,
    },
    {
      id: 'b1-01.shadowing.10',
      text: 'Oh no! You seem tired. Here, have some cake.',
      src: asset9,
    },
    {
      id: 'b1-01.shadowing.11',
      text: 'Of course! I always say yes to cake.',
      src: asset10,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset11,
    '/flashcards/course-characters/ana/image.webp': asset12,
  },
}
export default prepared
