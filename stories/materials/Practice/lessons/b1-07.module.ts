import grammarAudio1 from '../assets/quiz-audio/820318bc62e294771475fcf40c83999464c32f4ff25023689f2a2eeccde798b1.mp3'
import grammarAudio2 from '../assets/quiz-audio/f24cf08b5417771563933805bae31940d864cb5897da0121300b77a8e5206a0f.mp3'
import grammarAudio3 from '../assets/quiz-audio/ffea2861ed74d030011e90d40aeec6560e419ff7d5e1615492c119c67d64c64e.mp3'
import grammarAudio4 from '../assets/quiz-audio/e69aff5d6953aa320af7aef041de4fa8126dc1b5a96885765832838c1575349a.mp3'
import grammarAudio5 from '../assets/quiz-audio/d34b7a479c5288383b56b5afe03579e297d666348d6e2f422adf9f2baf4d1d5c.mp3'
import grammarAudio6 from '../assets/quiz-audio/f9ea231aa7f37991928c2a3ffbe5f49b2e65819f91e3965da3ed48aadb8fa2d7.mp3'
import grammarAudio7 from '../assets/quiz-audio/f81f89d93557816413ba1e2593e53761f6190772348bccb235a3afaef5daddf2.mp3'
import grammarAudio8 from '../assets/quiz-audio/def576aacc9fa020890b1b37749035e23a8f18b297c26a79a2e7d466236829bb.mp3'
import grammarAudio9 from '../assets/quiz-audio/4b2a51a0fce35d0b23ba82cdfd82a2871f9cc231f4f8cdcc4208edb049267268.mp3'
import grammarAudio10 from '../assets/quiz-audio/0c3dc66c980ff09e26746f86433e04a150fcf0eac94ff8f572bb10199d14bd40.mp3'
import grammarAudio11 from '../assets/quiz-audio/151aef217879407f55dbea9f71b80671c460d56e827cf6ab9538ff5aab3cf240.mp3'
import grammarAudio12 from '../assets/quiz-audio/b1b0841a4a1ed0cd782784add31a77e8ca69614ddb72d6559dbc927a972ec531.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b1-07.json'
import asset0 from '../../Course/assets/audio/B107-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B107-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B107-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B107-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B107-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B107-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B107-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B107-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b1-07-q01.prompt',
      text: 'I should have ___ earlier.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-07-q01.completion',
      text: 'I should have booked earlier.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-07-q02.prompt',
      text: 'We shouldn’t have ___ that flight.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-07-q02.completion',
      text: 'We shouldn’t have chosen that flight.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-07-q03.prompt',
      text: 'She should have ___ the direct flight.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-07-q03.completion',
      text: 'She should have taken the direct flight.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-07-q04.prompt',
      text: 'We could have ___ more time.',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-07-q04.completion',
      text: 'We could have allowed more time.',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-07-q05.prompt',
      text: 'What could we ___ done differently?',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-07-q05.completion',
      text: 'What could we have done differently?',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-07-q06.prompt',
      text: 'Booking two flights was a mistake I ___ made.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-07-q06.completion',
      text: 'Booking two flights was a mistake I shouldn’t have made.',
      src: grammarAudio12,
    },
    {
      id: 'b1-07.shadowing.01',
      text: 'Did you make the connection? You only had thirty-five minutes.',
      src: asset0,
    },
    {
      id: 'b1-07.shadowing.02',
      text: 'No. The first flight was fifty minutes late, so I missed it.',
      src: asset1,
    },
    {
      id: 'b1-07.shadowing.03',
      text: 'That’s frustrating. Was there a direct flight when you booked?',
      src: asset2,
    },
    {
      id: 'b1-07.shadowing.04',
      text: 'Yes, but it cost more. I should have allowed more time between flights.',
      src: asset3,
    },
    {
      id: 'b1-07.shadowing.05',
      text: 'You couldn’t have known about the delay, though. What can you do now?',
      src: asset4,
    },
    {
      id: 'b1-07.shadowing.06',
      text: 'I’m waiting for the desk to confirm another flight.',
      src: asset5,
    },
    {
      id: 'b1-07.shadowing.07',
      text: 'I’d also check what your travel insurance covers, without assuming it pays for everything.',
      src: asset6,
    },
    {
      id: 'b1-07.shadowing.08',
      text: 'I will. Next time I’d compare the arrival time as well as the price.',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
