import grammarAudio1 from '../assets/quiz-audio/3e76ea3a78cdf3bfdc1f70cfd3c2f1d883831e7450c83c35532ae73d6de30b4f.mp3'
import grammarAudio2 from '../assets/quiz-audio/792311fa8638372f92d9ba737bf48f6c97bc1514cb8542ed4f89e3352adacb23.mp3'
import grammarAudio3 from '../assets/quiz-audio/d0b3171ffbeb62336c213a3180e9ee016a9b91605468ad1bcf05b2c5ba3b2d3d.mp3'
import grammarAudio4 from '../assets/quiz-audio/342ba9199757855de05d3aff1f70f0766a6781c080403162f6d0e699079b3de3.mp3'
import grammarAudio5 from '../assets/quiz-audio/4cbb454e3652876174194aa5bbcc1e8ffcdf334a6a5d489581b483570c0c514e.mp3'
import grammarAudio6 from '../assets/quiz-audio/b55cff2d7c40bc522550f35741609d0d76c7a4ca248b57dbc4272273317c01ef.mp3'
import grammarAudio7 from '../assets/quiz-audio/660922f69296c8913c223f6b42fef4fbe455478803df1785c42972bd64ac1868.mp3'
import grammarAudio8 from '../assets/quiz-audio/f6f950a1a34795d11c4faae4b8b12ad16651e4116c14c54a848c70dd90589818.mp3'
import grammarAudio9 from '../assets/quiz-audio/595a2c25cbffb5d6284e4198a5930cf6cee8f0c6f66ab5417244d1c5804ad288.mp3'
import grammarAudio10 from '../assets/quiz-audio/ac43951bb6175a37d5edc06211b696e5068b3e3f9536834b1cda989f501a0db6.mp3'
import grammarAudio11 from '../assets/quiz-audio/2fb36d0b36f077b1007ffc53ae321a3f4913a6dc42dfe164da753d359ca450e2.mp3'
import grammarAudio12 from '../assets/quiz-audio/5693826d7d634866e2f3d2d99608e3fc6f231f567a3f796729e1c61ca0d31115.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b2-08.json'
import asset0 from '../../Course/assets/audio/B208-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B208-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B208-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B208-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B208-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B208-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B208-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B208-D81.8.mp3'
import asset8 from '../../Course/assets/audio/B208-D81.9.mp3'
import asset9 from '../../Course/assets/audio/B208-D81.10.mp3'
import asset10 from '../../Course/assets/audio/B208-D81.11.mp3'
import asset11 from '../../Course/assets/audio/B208-D81.12.mp3'
import asset12 from '../assets/characters/kim.webp'
import asset13 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b2-08-q01.prompt',
      text: 'The person ___ lives here works from home.',
      src: grammarAudio1,
    },
    {
      id: 'course-b2-08-q01.completion',
      text: 'The person who lives here works from home.',
      src: grammarAudio2,
    },
    {
      id: 'course-b2-08-q02.prompt',
      text: 'The flat that ___ a balcony is available.',
      src: grammarAudio3,
    },
    {
      id: 'course-b2-08-q02.completion',
      text: 'The flat that has a balcony is available.',
      src: grammarAudio4,
    },
    {
      id: 'course-b2-08-q03.prompt',
      text: 'Flat C, ___ has a balcony, is available.',
      src: grammarAudio5,
    },
    {
      id: 'course-b2-08-q03.completion',
      text: 'Flat C, which has a balcony, is available.',
      src: grammarAudio6,
    },
    {
      id: 'course-b2-08-q04.prompt',
      text: 'The flats that ___ a study cost more.',
      src: grammarAudio7,
    },
    {
      id: 'course-b2-08-q04.completion',
      text: 'The flats that have a study cost more.',
      src: grammarAudio8,
    },
    {
      id: 'course-b2-08-q05.prompt',
      text: 'There’s a study, ___ makes work easier.',
      src: grammarAudio9,
    },
    {
      id: 'course-b2-08-q05.completion',
      text: 'There’s a study, which makes work easier.',
      src: grammarAudio10,
    },
    {
      id: 'course-b2-08-q06.prompt',
      text: 'My sister, ___ works from home, needs a study.',
      src: grammarAudio11,
    },
    {
      id: 'course-b2-08-q06.completion',
      text: 'My sister, who works from home, needs a study.',
      src: grammarAudio12,
    },
    {
      id: 'b2-08.shadowing.01',
      text: 'Which apartment would you recommend for this brief?',
      src: asset0,
    },
    {
      id: 'b2-08.shadowing.02',
      text: 'The person who works from home needs a usable work area, but location matters too.',
      src: asset1,
    },
    {
      id: 'b2-08.shadowing.03',
      text: 'A is near the metro. B has more space, although it’s further away.',
      src: asset2,
    },
    {
      id: 'b2-08.shadowing.04',
      text: 'And C, which has a balcony, is between them in terms of distance.',
      src: asset3,
    },
    {
      id: 'b2-08.shadowing.05',
      text: 'Is the balcony essential or just attractive?',
      src: asset4,
    },
    {
      id: 'b2-08.shadowing.06',
      text: 'Attractive. The fixed requirements are a work area and a total budget under a thousand.',
      src: asset5,
    },
    {
      id: 'b2-08.shadowing.07',
      text: 'Do all the listings include the maintenance fee?',
      src: asset6,
    },
    {
      id: 'b2-08.shadowing.08',
      text: 'A and B state a total. C’s listing doesn’t confirm the fee.',
      src: asset7,
    },
    {
      id: 'b2-08.shadowing.09',
      text: 'Then we shouldn’t compare the advertised rents as if they were the full costs.',
      src: asset8,
    },
    {
      id: 'b2-08.shadowing.10',
      text: 'Agreed. I’d arrange a viewing of A and ask C’s landlord about the missing fee.',
      src: asset9,
    },
    {
      id: 'b2-08.shadowing.11',
      text: 'Would B still be an alternative if the commute were manageable?',
      src: asset10,
    },
    {
      id: 'b2-08.shadowing.12',
      text: 'Yes. It offers more space, which could matter more than being right by the metro.',
      src: asset11,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset12,
    '/flashcards/course-characters/ana/image.webp': asset13,
  },
}
export default prepared
