import grammarAudio1 from '../assets/quiz-audio/6cf52052ec84ba8674717a1354cb5631bf71ac9e68ecad8e6c2d2cccdc8919f9.mp3'
import grammarAudio2 from '../assets/quiz-audio/88532a85ee6ddde9ac9b08803e82380c623d56fd83697135783cd8e01ce91993.mp3'
import grammarAudio3 from '../assets/quiz-audio/074137014b0f8ea6139e1968428cc1d7e47b9d0b856f21f0bc2dac0a8ae7334d.mp3'
import grammarAudio4 from '../assets/quiz-audio/ceb71c6e818fc279364742e0b0cf59b53e9aab88b31afbb8c764aa91067a0991.mp3'
import grammarAudio5 from '../assets/quiz-audio/110a665e62988ba338d477661f42b8f4d60fbc082c8d1b00a62a43c605134990.mp3'
import grammarAudio6 from '../assets/quiz-audio/ba41e38c6f4d29e4a0cab8019750009889ad27396121a4b49283c6d80ddf4bf1.mp3'
import grammarAudio7 from '../assets/quiz-audio/f09fb12daa80510681eef1380f81c18e022ef17f8f276d7e36d68e900f964c44.mp3'
import grammarAudio8 from '../assets/quiz-audio/60f1c62d395bca616e17df39d9cda5a6b2c19951f72f2abd16eac8176959b394.mp3'
import grammarAudio9 from '../assets/quiz-audio/3562b5c4ff3bf9106440ba6c18f6b79d8d2ef5e7175c64a36ed84e1a04007920.mp3'
import grammarAudio10 from '../assets/quiz-audio/d2294e07653f58a5216a9ed5821a47b0567886b42acdebe91cf90859ec596a8e.mp3'
import grammarAudio11 from '../assets/quiz-audio/e211298b928a914a1774f4295eb2fc9bf7d12bc2b768d8ada7554ee165f6cc10.mp3'
import grammarAudio12 from '../assets/quiz-audio/8762506e353e32be49aeee984b438ffcd9009e79e2148f2314db1d56c90fed69.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b2-04.json'
import asset0 from '../../Course/assets/audio/B204-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B204-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B204-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B204-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B204-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B204-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B204-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B204-D81.8.mp3'
import asset8 from '../../Course/assets/audio/B204-D81.9.mp3'
import asset9 from '../../Course/assets/audio/B204-D81.10.mp3'
import asset10 from '../../Course/assets/audio/B204-D81.11.mp3'
import asset11 from '../../Course/assets/audio/B204-D81.12.mp3'
import asset12 from '../assets/characters/kim.webp'
import asset13 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b2-04-q01.prompt',
      text: 'Someone must have ___ it.',
      src: grammarAudio1,
    },
    {
      id: 'course-b2-04-q01.completion',
      text: 'Someone must have moved it.',
      src: grammarAudio2,
    },
    {
      id: 'course-b2-04-q02.prompt',
      text: 'The receipt might have ___ left here.',
      src: grammarAudio3,
    },
    {
      id: 'course-b2-04-q02.completion',
      text: 'The receipt might have been left here.',
      src: grammarAudio4,
    },
    {
      id: 'course-b2-04-q03.prompt',
      text: 'She ___ used this key because it doesn’t fit.',
      src: grammarAudio5,
    },
    {
      id: 'course-b2-04-q03.completion',
      text: 'She can’t have used this key because it doesn’t fit.',
      src: grammarAudio6,
    },
    {
      id: 'course-b2-04-q04.prompt',
      text: 'They might have ___ the spare key.',
      src: grammarAudio7,
    },
    {
      id: 'course-b2-04-q04.completion',
      text: 'They might have taken the spare key.',
      src: grammarAudio8,
    },
    {
      id: 'course-b2-04-q05.prompt',
      text: 'Could someone ___ opened the window?',
      src: grammarAudio9,
    },
    {
      id: 'course-b2-04-q05.completion',
      text: 'Could someone have opened the window?',
      src: grammarAudio10,
    },
    {
      id: 'course-b2-04-q06.prompt',
      text: 'The door must have ___ open.',
      src: grammarAudio11,
    },
    {
      id: 'course-b2-04-q06.completion',
      text: 'The door must have been open.',
      src: grammarAudio12,
    },
    {
      id: 'b2-04.shadowing.01',
      text: 'Someone must have been here. The plant has been moved.',
      src: asset0,
    },
    {
      id: 'b2-04.shadowing.02',
      text: 'Maybe, but let’s check the record before deciding who it was.',
      src: asset1,
    },
    {
      id: 'b2-04.shadowing.03',
      text: 'A spare key was used at five. There’s also a receipt from five twenty.',
      src: asset2,
    },
    {
      id: 'b2-04.shadowing.04',
      text: 'That suggests a visit, but the receipt might have been left by someone else earlier.',
      src: asset3,
    },
    {
      id: 'b2-04.shadowing.05',
      text: 'Could someone have come through the window?',
      src: asset4,
    },
    {
      id: 'b2-04.shadowing.06',
      text: 'It’s closed now. That doesn’t prove it was closed the whole afternoon.',
      src: asset5,
    },
    {
      id: 'b2-04.shadowing.07',
      text: 'Good point. We shouldn’t treat a current state as a complete history.',
      src: asset6,
    },
    {
      id: 'b2-04.shadowing.08',
      text: 'Who had permission to use the key?',
      src: asset7,
    },
    {
      id: 'b2-04.shadowing.09',
      text: 'The neighbour was going to water the plants, but I don’t know whether she came.',
      src: asset8,
    },
    {
      id: 'b2-04.shadowing.10',
      text: 'Then I’d ask her first. The camera record could be another check if needed.',
      src: asset9,
    },
    {
      id: 'b2-04.shadowing.11',
      text: 'So our strongest explanation is a permitted visit, not a confirmed identity yet.',
      src: asset10,
    },
    {
      id: 'b2-04.shadowing.12',
      text: 'Exactly. We can update that conclusion when we have more than a clue.',
      src: asset11,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset12,
    '/flashcards/course-characters/ana/image.webp': asset13,
  },
}
export default prepared
