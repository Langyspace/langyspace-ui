import grammarAudio1 from '../assets/quiz-audio/3db7a9e6f6a2905b7617b9b1712addb61d5ae3c37357a1bc7322a23030bb62af.mp3'
import grammarAudio2 from '../assets/quiz-audio/402db552e2cfccb81e19e23c8761d6a246d27d8be4cff907e701b5de417838d9.mp3'
import grammarAudio3 from '../assets/quiz-audio/270345c3214d24fc64ac1692e0d1198ad108f9223edfcf0fa7b3c6e1abe75715.mp3'
import grammarAudio4 from '../assets/quiz-audio/ed75b3e6dde792307db23f6b1f4a5495cca83a5b05c999ca38f65e90495eab23.mp3'
import grammarAudio5 from '../assets/quiz-audio/0da099c2050512879710a3430d9bde6ecc154f2b231e3b202717aa6846369d0b.mp3'
import grammarAudio6 from '../assets/quiz-audio/422cc3348d362c835b65b08a0dc082c4ce3a72b980e7ae58f36b0137a7dcc028.mp3'
import grammarAudio7 from '../assets/quiz-audio/b42e3b67732099863d4cfa1ef87eea71f2fcf6e4a7fd19308a82517803920d32.mp3'
import grammarAudio8 from '../assets/quiz-audio/1ca4a8e06ab23378ebe5b15650248182b8068efd4ce294031ebdcc94f77bc3e0.mp3'
import grammarAudio9 from '../assets/quiz-audio/54de44c738c32b210fd4f34b8643c96c41e913fd62e27412aebe7c69883802c9.mp3'
import grammarAudio10 from '../assets/quiz-audio/54a828bff8f086ee57f47e56fa51e90476783f045664d303f8e23f8c17f72f05.mp3'
import grammarAudio11 from '../assets/quiz-audio/e7f3fdad7ff9877174f2ed21a6b6158503771af4c8f406bda9d2a367fedc409b.mp3'
import grammarAudio12 from '../assets/quiz-audio/398426a84bfeb6b0b3c6b718a40fa341752df6c4f30115ff8c5ea17f51c82189.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a2-03.json'
import asset0 from '../../Course/assets/audio/A203-D81.1.mp3'
import asset1 from '../../Course/assets/audio/A203-D81.2.mp3'
import asset2 from '../../Course/assets/audio/A203-D81.3.mp3'
import asset3 from '../../Course/assets/audio/A203-D81.4.mp3'
import asset4 from '../../Course/assets/audio/A203-D81.5.mp3'
import asset5 from '../../Course/assets/audio/A203-D81.6.mp3'
import asset6 from '../../Course/assets/audio/A203-D81.7.mp3'
import asset7 from '../../Course/assets/audio/A203-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a2-03-q01.prompt',
      text: 'I ___ waiting for the bus.',
      src: grammarAudio1,
    },
    {
      id: 'course-a2-03-q01.completion',
      text: 'I was waiting for the bus.',
      src: grammarAudio2,
    },
    {
      id: 'course-a2-03-q02.prompt',
      text: 'They ___ waiting outside.',
      src: grammarAudio3,
    },
    {
      id: 'course-a2-03-q02.completion',
      text: 'They were waiting outside.',
      src: grammarAudio4,
    },
    {
      id: 'course-a2-03-q03.prompt',
      text: 'What ___ you doing then?',
      src: grammarAudio5,
    },
    {
      id: 'course-a2-03-q03.completion',
      text: 'What were you doing then?',
      src: grammarAudio6,
    },
    {
      id: 'course-a2-03-q04.prompt',
      text: 'I was ___ when the bus arrived.',
      src: grammarAudio7,
    },
    {
      id: 'course-a2-03-q04.completion',
      text: 'I was waiting when the bus arrived.',
      src: grammarAudio8,
    },
    {
      id: 'course-a2-03-q05.prompt',
      text: 'She wasn’t ___ when I called.',
      src: grammarAudio9,
    },
    {
      id: 'course-a2-03-q05.completion',
      text: 'She wasn’t driving when I called.',
      src: grammarAudio10,
    },
    {
      id: 'course-a2-03-q06.prompt',
      text: 'We were walking home when it ___ to rain.',
      src: grammarAudio11,
    },
    {
      id: 'course-a2-03-q06.completion',
      text: 'We were walking home when it started to rain.',
      src: grammarAudio12,
    },
    {
      id: 'a2-03.shadowing.01',
      text: 'You’re here! Are you all right?',
      src: asset0,
    },
    {
      id: 'a2-03.shadowing.02',
      text: 'Yes, sorry I’m late. I was waiting for the bus when it started raining.',
      src: asset1,
    },
    {
      id: 'a2-03.shadowing.03',
      text: 'Oh no! Did you have an umbrella?',
      src: asset2,
    },
    {
      id: 'a2-03.shadowing.04',
      text: 'No. I went into a shop, and then I missed the bus.',
      src: asset3,
    },
    {
      id: 'a2-03.shadowing.05',
      text: 'What did you do after that?',
      src: asset4,
    },
    {
      id: 'a2-03.shadowing.06',
      text: 'I took the next bus, but it was very slow.',
      src: asset5,
    },
    {
      id: 'a2-03.shadowing.07',
      text: 'Don’t worry. We can still have lunch.',
      src: asset6,
    },
    {
      id: 'a2-03.shadowing.08',
      text: 'Thanks for waiting. Next time I’ll leave earlier!',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
