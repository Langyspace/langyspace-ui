import grammarAudio1 from '../assets/quiz-audio/7a32ff1f6e79d6e04d1c095ee59588d8126464ebad2302482ddf2f9a31b536b4.mp3'
import grammarAudio2 from '../assets/quiz-audio/ab98e8db9441a03c2d8d128ac19ed266b9f80f331020b45cfe697dee2fa5eb79.mp3'
import grammarAudio3 from '../assets/quiz-audio/95aebb305c0bfb30fca47d6e2b749c5c6a5a5bde4b52600f5ce3d93024c59a53.mp3'
import grammarAudio4 from '../assets/quiz-audio/1bb4f23265d311c658b63a4913fb204ac26b8ac9c8e6c0bcb47511ed3ae59f52.mp3'
import grammarAudio5 from '../assets/quiz-audio/b9f698fc432212db1fb64454dafd500bf8b0a0ab42c0fc394292d94f2d161cfe.mp3'
import grammarAudio6 from '../assets/quiz-audio/2c89935eda62cc12402a7ae60952889ae5048f8d416a6834073a2cfcbd8ba340.mp3'
import grammarAudio7 from '../assets/quiz-audio/f1182c8e88d2ea1144c051fad8dd614448cda42f7c783fe4cc6ba1b776478ca4.mp3'
import grammarAudio8 from '../assets/quiz-audio/8efe1bce406949bf60e6a061de40351cd963c3390d63fe47904833dcc40a9475.mp3'
import grammarAudio9 from '../assets/quiz-audio/ee5a9a3fc40450bd770dc98eccb7544bfec022134dbce24ee2262f5643c2611e.mp3'
import grammarAudio10 from '../assets/quiz-audio/b881c5df1e3defaefb4d52ec4ca7b8b15ec083b96d0b2e268d0f19a3f3eab56e.mp3'
import grammarAudio11 from '../assets/quiz-audio/390836f8f2a9b04044c4c9ca1fef90ce53c008ede8ed0b77f01d0a013749f909.mp3'
import grammarAudio12 from '../assets/quiz-audio/075f288f68a25aaf6c1fcf830a79903dfc4a2810d8d64df682e3562379fc041a.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b1-04.json'
import asset0 from '../../Course/assets/audio/B104-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B104-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B104-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B104-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B104-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B104-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B104-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B104-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b1-04-q01.prompt',
      text: 'It ___ be Kim’s bag.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-04-q01.completion',
      text: 'It must be Kim’s bag.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-04-q02.prompt',
      text: 'This pass might ___ to Leo.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-04-q02.completion',
      text: 'This pass might belong to Leo.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-04-q03.prompt',
      text: 'It can’t ___ the right bag.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-04-q03.completion',
      text: 'It can’t be the right bag.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-04-q04.prompt',
      text: 'Could this ___ your charger?',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-04-q04.completion',
      text: 'Could this be your charger?',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-04-q05.prompt',
      text: 'The phone must ___ charging.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-04-q05.completion',
      text: 'The phone must need charging.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-04-q06.prompt',
      text: 'That ___ be my bag because I left mine at home.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-04-q06.completion',
      text: 'That can’t be my bag because I left mine at home.',
      src: grammarAudio12,
    },
    {
      id: 'b1-04.shadowing.01',
      text: 'Someone has left a backpack by our table. Should we take it to reception?',
      src: asset0,
    },
    {
      id: 'b1-04.shadowing.02',
      text: 'Yes. There’s a boarding pass visible in the open pocket. The owner might be travelling.',
      src: asset1,
    },
    {
      id: 'b1-04.shadowing.03',
      text: 'Maybe, but it could be an old pass. We don’t know the date.',
      src: asset2,
    },
    {
      id: 'b1-04.shadowing.04',
      text: 'True. There’s also a charger and a black notebook.',
      src: asset3,
    },
    {
      id: 'b1-04.shadowing.05',
      text: 'Those are common things. What detail could help reception identify it?',
      src: asset4,
    },
    {
      id: 'b1-04.shadowing.06',
      text: 'The notebook has a silver star, and the key ring is a red fish.',
      src: asset5,
    },
    {
      id: 'b1-04.shadowing.07',
      text: 'That’s more useful. Let’s let the caller describe those before we suggest them.',
      src: asset6,
    },
    {
      id: 'b1-04.shadowing.08',
      text: 'Agreed. We can make a guess, but we shouldn’t hand it over without checking.',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
