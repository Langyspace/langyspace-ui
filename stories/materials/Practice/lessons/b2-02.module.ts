import grammarAudio1 from '../assets/quiz-audio/49ed147f53df3aece6e95017cd5168862dcdaf4c3ebf29b673b84a6e0f862d2a.mp3'
import grammarAudio2 from '../assets/quiz-audio/28a62d711a0d1a64e1b568c48d10d95ada652a0fc524923e6971c2c34cf8ffba.mp3'
import grammarAudio3 from '../assets/quiz-audio/f52375ed987da0adb267ef5ec0511208a3a50f91f67c0fb2f9d1167a6379e627.mp3'
import grammarAudio4 from '../assets/quiz-audio/a155ed9cb5b8f004d5bb2030198b9809db71be17d802e2ecb080a03e33f1dbe7.mp3'
import grammarAudio5 from '../assets/quiz-audio/565ac204ae8efcdb87251463ed52f490bf3bcd6a1ed182cf3aba2423e6e3dcd3.mp3'
import grammarAudio6 from '../assets/quiz-audio/82a9b5ec853a57fadf66c468788e8f40ccbc9471aec40bd2ff87ddce271690d1.mp3'
import grammarAudio7 from '../assets/quiz-audio/cc22b45b4b8aebc428c653634a4ebc298c3ba8599dd3130c5553dacd52b8aa33.mp3'
import grammarAudio8 from '../assets/quiz-audio/528ce0319fe052803d25b075838ff008a03fee381116580dbc6598b6a2e8c37d.mp3'
import grammarAudio9 from '../assets/quiz-audio/d77bc069de97946aa453940edf36c06f4801adc3c5d991fd4c4fd7f1776e8616.mp3'
import grammarAudio10 from '../assets/quiz-audio/b9b41948270f95e00e7c1846678c09912dbfd45d83add34ed76526478350c778.mp3'
import grammarAudio11 from '../assets/quiz-audio/8ae2b500d962adb1d3aca60aed7d5b23365ded82f39c8c9c0bb189a82d49d4df.mp3'
import grammarAudio12 from '../assets/quiz-audio/f7fb64564951bf72c7beab3b627899d9cd820b7e35a2814a802a8cab1110cc2b.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b2-02.json'
import asset0 from '../../Course/assets/audio/B202-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B202-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B202-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B202-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B202-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B202-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B202-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B202-D81.8.mp3'
import asset8 from '../../Course/assets/audio/B202-D81.9.mp3'
import asset9 from '../../Course/assets/audio/B202-D81.10.mp3'
import asset10 from '../../Course/assets/audio/B202-D81.11.mp3'
import asset11 from '../../Course/assets/audio/B202-D81.12.mp3'
import asset12 from '../assets/characters/kim.webp'
import asset13 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b2-02-q01.prompt',
      text: 'I’ll have ___ by Friday.',
      src: grammarAudio1,
    },
    {
      id: 'course-b2-02-q01.completion',
      text: 'I’ll have finished by Friday.',
      src: grammarAudio2,
    },
    {
      id: 'course-b2-02-q02.prompt',
      text: 'At ten I’ll be ___ over the packs.',
      src: grammarAudio3,
    },
    {
      id: 'course-b2-02-q02.completion',
      text: 'At ten I’ll be handing over the packs.',
      src: grammarAudio4,
    },
    {
      id: 'course-b2-02-q03.prompt',
      text: 'At noon we’ll still ___ printing the packs.',
      src: grammarAudio5,
    },
    {
      id: 'course-b2-02-q03.completion',
      text: 'At noon we’ll still be printing the packs.',
      src: grammarAudio6,
    },
    {
      id: 'course-b2-02-q04.prompt',
      text: 'Will ___ checked everything by then?',
      src: grammarAudio7,
    },
    {
      id: 'course-b2-02-q04.completion',
      text: 'Will you have checked everything by then?',
      src: grammarAudio8,
    },
    {
      id: 'course-b2-02-q05.prompt',
      text: 'We’ll finish on time provided the brief ___ unchanged.',
      src: grammarAudio9,
    },
    {
      id: 'course-b2-02-q05.completion',
      text: 'We’ll finish on time provided the brief remains unchanged.',
      src: grammarAudio10,
    },
    {
      id: 'course-b2-02-q06.prompt',
      text: 'We’ll be ready as long as the client ___ it.',
      src: grammarAudio11,
    },
    {
      id: 'course-b2-02-q06.completion',
      text: 'We’ll be ready as long as the client approves it.',
      src: grammarAudio12,
    },
    {
      id: 'b2-02.shadowing.01',
      text: 'Can we promise the event pack will be ready by Friday morning?',
      src: asset0,
    },
    {
      id: 'b2-02.shadowing.02',
      text: 'The draft will be ready on Tuesday, but we need the review before making that promise.',
      src: asset1,
    },
    {
      id: 'b2-02.shadowing.03',
      text: 'The review is booked for Wednesday. How long will the final changes take?',
      src: asset2,
    },
    {
      id: 'b2-02.shadowing.04',
      text: 'About one working day after the comments arrive, provided the brief doesn’t change.',
      src: asset3,
    },
    {
      id: 'b2-02.shadowing.05',
      text: 'So by Thursday evening you’ll have finished the main version?',
      src: asset4,
    },
    {
      id: 'b2-02.shadowing.06',
      text: 'That’s the plan. On Friday morning I’ll be checking the printed copies.',
      src: asset5,
    },
    {
      id: 'b2-02.shadowing.07',
      text: 'What will you be doing when the volunteers arrive at ten?',
      src: asset6,
    },
    {
      id: 'b2-02.shadowing.08',
      text: 'I’ll be handing over the packs. Someone else needs to welcome the guests.',
      src: asset7,
    },
    {
      id: 'b2-02.shadowing.09',
      text: 'I can do that. What would put the handover at risk?',
      src: asset8,
    },
    {
      id: 'b2-02.shadowing.10',
      text: 'A late review or a new section. We should flag either as soon as it happens.',
      src: asset9,
    },
    {
      id: 'b2-02.shadowing.11',
      text: 'Agreed. Let’s confirm the review, then communicate the deadline with that condition.',
      src: asset10,
    },
    {
      id: 'b2-02.shadowing.12',
      text: 'And keep a short progress update, so nobody assumes a draft is the final version.',
      src: asset11,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset12,
    '/flashcards/course-characters/ana/image.webp': asset13,
  },
}
export default prepared
