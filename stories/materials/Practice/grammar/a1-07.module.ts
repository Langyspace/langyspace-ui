import grammarAudio1 from '../assets/quiz-audio/0a9243d2ea3095917e9cc63f592de8c677027c58b17beb489212039c1ac96f45.mp3'
import grammarAudio2 from '../assets/quiz-audio/b7e9213e3ea2a7e7d7c202630b4bf090a915a0c4506fb786df23b24d439c18f6.mp3'
import grammarAudio3 from '../assets/quiz-audio/f3870f5d89dc4dc12f63ea01fc8e7a9754b441d4b49c1a29e0ee493f3783539f.mp3'
import grammarAudio4 from '../assets/quiz-audio/bf6bd214592cc81ca6a86a78be4f6fec940f27c7badfd08dd6ccfa591627e675.mp3'
import grammarAudio5 from '../assets/quiz-audio/db9d43f3b526850cd28bc6257c1c89a7b99119c259f153fc2611fe4fc69a8a31.mp3'
import grammarAudio6 from '../assets/quiz-audio/12017443c1e7d71849c27f4d2269db566b64b277c06f877494e9abae7206a8ca.mp3'
import grammarAudio7 from '../assets/quiz-audio/ba7e5cfe404a5d6ff279f56cd870afa31c1315f749a2e09aa28ba298543baac8.mp3'
import grammarAudio8 from '../assets/quiz-audio/f188d4954de0785b7810a07dcdde91c7f4854b0643e4b99599e2c0c4c6f121d1.mp3'
import grammarAudio9 from '../assets/quiz-audio/eef2b38a4eecb0b4d600b92aaff1b2e40516276fe7e754433af4d078cb93cd12.mp3'
import grammarAudio10 from '../assets/quiz-audio/692c148c5ce9118c8be917fb5f9168419b8a01740c26b39a76a0bc86e72c5435.mp3'
import grammarAudio11 from '../assets/quiz-audio/b488bab30ca5325aa4a0a5178389db835324f24e97c1c654d05453900a7aea3a.mp3'
import grammarAudio12 from '../assets/quiz-audio/39f013ef765a22cf9833ba37b22d2a5ac9e92b834975ee7c7840234754f118e5.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-07.module'
import quiz from './a1-07.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-07-q01.prompt',
      text: 'Where ___ my gate?',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-07-q01.completion',
      text: 'Where is my gate?',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-07-q02.prompt',
      text: 'How long ___ the flight?',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-07-q02.completion',
      text: 'How long is the flight?',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-07-q03.prompt',
      text: 'What ___ your flight number?',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-07-q03.completion',
      text: 'What is your flight number?',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-07-q04.prompt',
      text: 'Where ___ our passports?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-07-q04.completion',
      text: 'Where are our passports?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-07-q05.prompt',
      text: 'What time ___ the flight to Rome?',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-07-q05.completion',
      text: 'What time is the flight to Rome?',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-07-q06.prompt',
      text: 'Where ___ my bags now?',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-07-q06.completion',
      text: 'Where are my bags now?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
