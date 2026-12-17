import grammarAudio1 from '../assets/quiz-audio/6f7dcad735438dd02f6917a4de5f70bff8bd9266055416e6e769639b7a900511.mp3'
import grammarAudio2 from '../assets/quiz-audio/189d3d5e3275128593654ed5af63c0579ce39ae46a2ec677668677923cc47ea4.mp3'
import grammarAudio3 from '../assets/quiz-audio/69d0de1cd20f58577ccf02082d02a431af034c075d8075a605123a65c6e490f9.mp3'
import grammarAudio4 from '../assets/quiz-audio/9c1737ca096ec9364feb35d138c77ba4b53a59dd4f0ad65934b96828f8abcd70.mp3'
import grammarAudio5 from '../assets/quiz-audio/04a4875ea3885e60449d61b10fd47146105a87ac6379e933e02293d480bb3546.mp3'
import grammarAudio6 from '../assets/quiz-audio/4f27345346c2e0dfb1ca32446ee06878d10625ea093f12aa0c1c46f950eb68af.mp3'
import grammarAudio7 from '../assets/quiz-audio/ec83311df43716c750d6a4b9180b935e9d952b4d41c253e4cafb8f26c53f78a1.mp3'
import grammarAudio8 from '../assets/quiz-audio/ca98f3103d09bd19910585a9f3d8bbf3e8fcc72c65accb6e84becdeaa910ab5e.mp3'
import grammarAudio9 from '../assets/quiz-audio/85cb5b1eaf452099d4296f608241d97f755698b47235d14e0eff879d938b14b4.mp3'
import grammarAudio10 from '../assets/quiz-audio/3609213a367d5f2d7cc5971186c96218859099eba34bb8af209fef5dd85e17e0.mp3'
import grammarAudio11 from '../assets/quiz-audio/1ca2d48f54a7fca6cbf60456af6cbd0f766a09a177c2ae47afbe0361a0b3786a.mp3'
import grammarAudio12 from '../assets/quiz-audio/d61111e7e04ceb2f2c6b3ef3d53a801abdfe0c4fb24951d1adbc88b01ff58aa8.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a2-10.json'
import asset0 from '../../Course/assets/audio/A210-D81.1.mp3'
import asset1 from '../../Course/assets/audio/A210-D81.2.mp3'
import asset2 from '../../Course/assets/audio/A210-D81.3.mp3'
import asset3 from '../../Course/assets/audio/A210-D81.4.mp3'
import asset4 from '../../Course/assets/audio/A210-D81.5.mp3'
import asset5 from '../../Course/assets/audio/A210-D81.6.mp3'
import asset6 from '../../Course/assets/audio/A210-D81.7.mp3'
import asset7 from '../../Course/assets/audio/A210-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a2-10-q01.prompt',
      text: 'This hotel is cheaper ___ that one.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-10-q01.completion',
      text: 'This hotel is cheaper than that one.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-10-q02.prompt',
      text: 'The beds here are ___ than ours.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-10-q02.completion',
      text: 'The beds here are more comfortable than ours.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-10-q03.prompt',
      text: 'The hotel is ___ far away.',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-10-q03.completion',
      text: 'The hotel is too far away.',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-10-q04.prompt',
      text: 'Is this room ___ for you?',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-10-q04.completion',
      text: 'Is this room quiet enough for you?',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-10-q05.prompt',
      text: 'There ___ enough space for two beds.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-10-q05.completion',
      text: 'There is enough space for two beds.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-10-q06.prompt',
      text: 'This room is ___ than ours.',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-10-q06.completion',
      text: 'This room is smaller than ours.',
      src: grammarAudio12,
    },
    {
      id: 'a2-10.shadowing.01',
      text: 'Which apartment do you think is better for our trip?',
      src: asset0,
    },
    {
      id: 'a2-10.shadowing.02',
      text: 'A is more expensive, but it has two beds.',
      src: asset1,
    },
    {
      id: 'a2-10.shadowing.03',
      text: 'B is cheaper. Is one bed enough for two friends?',
      src: asset2,
    },
    {
      id: 'a2-10.shadowing.04',
      text: 'Not for me. I’d like my own bed, and A is closer to the centre.',
      src: asset3,
    },
    {
      id: 'a2-10.shadowing.05',
      text: 'That’s true. B is a twenty-minute walk away.',
      src: asset4,
    },
    {
      id: 'a2-10.shadowing.06',
      text: 'For this short trip, that’s too far for me. What matters most to you?',
      src: asset5,
    },
    {
      id: 'a2-10.shadowing.07',
      text: 'The price, but I can pay more if we both have a bed.',
      src: asset6,
    },
    {
      id: 'a2-10.shadowing.08',
      text: 'Then let’s choose A and check whether it’s quiet at night.',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
