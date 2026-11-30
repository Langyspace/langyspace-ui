import type { PreparedPractice } from '../Practice.types'
import base from '../lessons/a1-01.module'
import source from './a1-01-introductions.json'
import oldAudio0 from '../assets/content-review20261129/course-a1-01-brazil.mp3'
import oldImage0 from '../../A101/assets/flag-br.svg'
import oldAudio1 from '../assets/content-review20261129/course-a1-01-south-korea.mp3'
import oldImage1 from '../../A101/assets/flag-kr.svg'
import oldAudio2 from '../assets/content-review20261129/course-a1-01-united-states.mp3'
import oldImage2 from '../../A101/assets/flag-us.svg'
import oldAudio3 from '../assets/content-review20261129/course-a1-01-happy.mp3'
import oldImage3 from '../assets/content-review20261129/course-a1-01-happy.webp'
import oldAudio4 from '../assets/content-review20261129/course-a1-01-tired.mp3'
import oldImage4 from '../assets/content-review20261129/course-a1-01-tired.webp'
import oldAudio5 from '../assets/content-review20261129/course-a1-01-hungry.mp3'
import oldImage5 from '../assets/content-review20261129/course-a1-01-hungry.webp'
import newAudio0 from '../../A101/assets/audio/ph_sad.mp3'
import newImage0 from '../../A101/assets/scene-sad-josh.webp'
import newAudio1 from '../../A101/assets/audio/ph_cold.mp3'
import newImage1 from '../../A101/assets/scene-cold-julia.webp'
import newAudio2 from '../../A101/assets/audio/ph_angry.mp3'
import newImage2 from '../../A101/assets/scene-angry-leo.webp'
import newAudio3 from '../../A101/assets/audio/fl_japan.mp3'
import newImage3 from '../../A101/assets/flag-jp.svg'
import newAudio4 from '../../A101/assets/audio/fl_spain.mp3'
import newImage4 from '../../A101/assets/flag-es.svg'
import newAudio5 from '../../A101/assets/audio/fl_germany.mp3'
import newImage5 from '../../A101/assets/flag-de.svg'
import newAudio6 from '../../A101/assets/audio/fl_france.mp3'
import newImage6 from '../../A101/assets/flag-fr.svg'
import newAudio7 from '../../A101/assets/audio/G107.0.mp3'
import newImage7 from '../../A101/assets/greeting-hello107.webp'
import newAudio8 from '../../A101/assets/audio/G107.1.mp3'
import newImage8 from '../../A101/assets/greeting-morning107.webp'
import newAudio9 from '../../A101/assets/audio/G107.2.mp3'
import newImage9 from '../../A101/assets/greeting-afternoon107.webp'
import newAudio10 from '../../A101/assets/audio/G107.3.mp3'
import newImage10 from '../../A101/assets/greeting-evening107.webp'
import newAudio11 from '../../A101/assets/audio/G107.4.mp3'
import newImage11 from '../../A101/assets/greeting-night107.webp'
import newAudio12 from '../../A101/assets/audio/G107.5.mp3'
import newImage12 from '../../A101/assets/greeting-meeting107.webp'
import newAudio13 from '../../A101/assets/audio/R.T3.mp3'
const prepared: PreparedPractice = {
  ...base,
  data: {
    ...base.data,
    key: source.key,
    title: source.title,
    publishedEnvironments: [],
    first: {
      kind: 'flashcards',
      id: source.activityId,
      title: source.title,
      cards: source.cards,
    },
  },
  recordings: [
    {
      id: 'course-a1-01-brazil.front',
      text: 'Brazil. I’m from Brazil',
      src: oldAudio0,
    },
    {
      id: 'course-a1-01-south-korea.front',
      text: 'South Korea. I’m from South Korea',
      src: oldAudio1,
    },
    {
      id: 'course-a1-01-united-states.front',
      text: 'the United States. I’m from the United States',
      src: oldAudio2,
    },
    {
      id: 'course-a1-01-happy.front',
      text: 'happy. I’m happy',
      src: oldAudio3,
    },
    {
      id: 'course-a1-01-tired.front',
      text: 'tired. I’m tired',
      src: oldAudio4,
    },
    {
      id: 'course-a1-01-hungry.front',
      text: 'hungry. I’m hungry',
      src: oldAudio5,
    },
    { id: 'course-a1-01-sad.front', text: 'sad', src: newAudio0 },
    { id: 'course-a1-01-cold.front', text: 'cold', src: newAudio1 },
    { id: 'course-a1-01-angry.front', text: 'angry', src: newAudio2 },
    { id: 'course-a1-01-japan.front', text: 'Japan', src: newAudio3 },
    { id: 'course-a1-01-spain.front', text: 'Spain', src: newAudio4 },
    { id: 'course-a1-01-germany.front', text: 'Germany', src: newAudio5 },
    { id: 'course-a1-01-france.front', text: 'France', src: newAudio6 },
    { id: 'course-a1-01-hello.front', text: 'Hello!', src: newAudio7 },
    {
      id: 'course-a1-01-good-morning.front',
      text: 'Good morning!',
      src: newAudio8,
    },
    {
      id: 'course-a1-01-good-afternoon.front',
      text: 'Good afternoon!',
      src: newAudio9,
    },
    {
      id: 'course-a1-01-good-evening.front',
      text: 'Good evening!',
      src: newAudio10,
    },
    {
      id: 'course-a1-01-good-night.front',
      text: 'Good night!',
      src: newAudio11,
    },
    {
      id: 'course-a1-01-nice-to-meet-you.front',
      text: 'Nice to meet you!',
      src: newAudio12,
    },
    {
      id: 'course-a1-01-how-are-you.front',
      text: 'Nice to meet you too. How are you?',
      src: newAudio13,
    },
  ],
  images: {
    '/course-practice/flags/flag-br.svg': oldImage0,
    '/course-practice/flags/flag-kr.svg': oldImage1,
    '/course-practice/flags/flag-us.svg': oldImage2,
    '/flashcards-transparent/course-images/7ef12ef7b54dc40fa68f0b3d567e1b441f244a7186d1dd15d376791c184c12b9/image.webp':
      oldImage3,
    '/flashcards-transparent/course-images/65abc2f356592b9593cca24e0ffbd1ea7613e76bde300b9916b45143bd6126e6/image.webp':
      oldImage4,
    '/flashcards-transparent/course-images/3fac180160396ac067cf36e4adaa70bd5e5c2d674f0ff19a3def4f946d62bab9/image.webp':
      oldImage5,
    '/flashcards/course-content-review20261129/sad/image.webp': newImage0,
    '/flashcards/course-content-review20261129/cold/image.webp': newImage1,
    '/flashcards/course-content-review20261129/angry/image.webp': newImage2,
    '/flashcards/course-content-review20261129/japan/image.webp': newImage3,
    '/flashcards/course-content-review20261129/spain/image.webp': newImage4,
    '/flashcards/course-content-review20261129/germany/image.webp': newImage5,
    '/flashcards/course-content-review20261129/france/image.webp': newImage6,
    '/flashcards/course-content-review20261129/hello/image.webp': newImage7,
    '/flashcards/course-content-review20261129/good-morning/image.webp':
      newImage8,
    '/flashcards/course-content-review20261129/good-afternoon/image.webp':
      newImage9,
    '/flashcards/course-content-review20261129/good-evening/image.webp':
      newImage10,
    '/flashcards/course-content-review20261129/good-night/image.webp':
      newImage11,
    '/flashcards/course-content-review20261129/nice-to-meet-you/image.webp':
      newImage12,
  },
}
export default prepared
