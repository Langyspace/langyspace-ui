import grammarAudio1 from '../assets/quiz-audio/4f92ab2087eae5927c54696fa5cf41dfba514eb1b1f18383822acb6cdc93f7c1.mp3'
import grammarAudio2 from '../assets/quiz-audio/6f95b1c0296802d529e308006dc98290916bb515fc59be79002ea5ef098328d0.mp3'
import grammarAudio3 from '../assets/quiz-audio/9d6f463d86e60ded3c18e420e89377a2feb6d03c0df6b082af1395fa71d680c7.mp3'
import grammarAudio4 from '../assets/quiz-audio/c5d14c29152f122374927bdcaa001ca2719307976551e8b7fc0b73b81bae65f8.mp3'
import grammarAudio5 from '../assets/quiz-audio/8e0a9bfecfc74126f28e87bee20b95e7fd9046ea3abb1385750dee92aed0c5c8.mp3'
import grammarAudio6 from '../assets/quiz-audio/0fe62ca3bb384d9c1017f05f21f95a6582734bb216725bda056ee9433fe918d8.mp3'
import grammarAudio7 from '../assets/quiz-audio/0423882be61c6d3c1a5ac924c8bb8b491cfccf3c1bf8f6627b29a78bf63f7107.mp3'
import grammarAudio8 from '../assets/quiz-audio/a89cada9a6f4a45ab19fdbdabb13d91ecc8545142ad386687f5d1c39b8423ac6.mp3'
import grammarAudio9 from '../assets/quiz-audio/8e3669b0be5961145b7b535ff56cc9f9c5b0c3a1b8f4f0b876ff9e70a5db1eec.mp3'
import grammarAudio10 from '../assets/quiz-audio/948036197237d701dfe45b9ed19187188c165eb091f12937c89aebe8c5d4af8c.mp3'
import grammarAudio11 from '../assets/quiz-audio/57aba475cb1d56cb7127b7927a8009cefbf4a7366b714cb1d527c706a95b7ce8.mp3'
import grammarAudio12 from '../assets/quiz-audio/7386150eaea674b4dc95a531bf6d37794f436c60ce8532cfba200f8fa497a37c.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a1-09.json'
import asset0 from '../../Course/assets/audio/A109-D81.1.mp3'
import asset1 from '../../Course/assets/audio/A109-D81.2.mp3'
import asset2 from '../../Course/assets/audio/A109-D81.3.mp3'
import asset3 from '../../Course/assets/audio/A109-D81.4.mp3'
import asset4 from '../../Course/assets/audio/A109-D81.5.mp3'
import asset5 from '../../Course/assets/audio/A109-D81.6.mp3'
import asset6 from '../assets/characters/kim.webp'
import asset7 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a1-09-q01.prompt',
      text: 'There ___ a café.',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-09-q01.completion',
      text: 'There is a café.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-09-q02.prompt',
      text: 'There ___ two banks here.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-09-q02.completion',
      text: 'There are two banks here.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-09-q03.prompt',
      text: 'Is there ___ pharmacy near here?',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-09-q03.completion',
      text: 'Is there a pharmacy near here?',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-09-q04.prompt',
      text: 'How many cafés ___ there on this street?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-09-q04.completion',
      text: 'How many cafés are there on this street?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-09-q05.prompt',
      text: 'Turn ___ at the bank.',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-09-q05.completion',
      text: 'Turn right at the bank.',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-09-q06.prompt',
      text: 'There ___ any parks near the hotel.',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-09-q06.completion',
      text: 'There aren’t any parks near the hotel.',
      src: grammarAudio12,
    },
    {
      id: 'a1-09.shadowing.01',
      text: 'Excuse me. Is there a café near the hotel?',
      src: asset0,
    },
    {
      id: 'a1-09.shadowing.02',
      text: 'Yes, there is. Go straight and turn right at the first street.',
      src: asset1,
    },
    {
      id: 'a1-09.shadowing.03',
      text: 'Is it next to the pharmacy?',
      src: asset2,
    },
    {
      id: 'a1-09.shadowing.04',
      text: 'Yes. The pharmacy is on the same street.',
      src: asset3,
    },
    {
      id: 'a1-09.shadowing.05',
      text: 'Great. And is there a park here?',
      src: asset4,
    },
    {
      id: 'a1-09.shadowing.06',
      text: 'Yes. Go straight and take the second right. The park is at the end.',
      src: asset5,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset6,
    '/flashcards/course-characters/ana/image.webp': asset7,
  },
}
export default prepared
